import * as store from './store.js';
import { analyze, decodeFile, barTime, barLen } from './analyzer.js';
import { Engine } from './engine.js';
import { Taste, FEATURES } from './taste.js';
import { planTransition, TRANSITIONS } from './planner.js';
import { readTags } from './id3.js';
import { drawDeck, drawOverview } from './wave.js';
import * as online from './online.js';

{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => { if (!isFinite(s)) return '—'; s = Math.max(0, s); return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; };
const hash = str => { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return 't' + (h >>> 0).toString(36); };

const engine = new Engine();
const S = { tracks: [], blobs: new Map(), taste: new Taste(), settings: { intensity: 1, returnTempo: true, volume: 0.9, discover: true }, forced: null, nextInfo: null, skipFlag: false, lastTrans: null, log: [], queue: [], busy: false, exclude: [] };
window.__dj = { S, engine };

const ok = t => t.status === 'ok' && t.analysis;
const ready = () => S.tracks.filter(ok);
const saveTaste = () => store.setKV('taste', S.taste.toJSON());
const saveSettings = () => store.setKV('settings', S.settings);

let toastT;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600); }
function log(msg) {
  const d = new Date();
  S.log.unshift(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} · ${msg}`);
  S.log = S.log.slice(0, 5);
  $('#log').innerHTML = S.log.map(l => `<li>${esc(l)}</li>`).join('');
}

// ---------- biblioteca ----------
async function addFiles(list) {
  const files = [...list].filter(f => /^audio\//.test(f.type) || /\.(mp3|wav|flac|ogg|oga|m4a|aac|opus|webm)$/i.test(f.name));
  if (!files.length) { toast('Nenhum arquivo de áudio encontrado'); return; }
  let added = 0;
  for (const f of files) {
    const id = hash(`${f.name}|${f.size}|${f.lastModified}`);
    if (S.tracks.some(t => t.id === id)) continue;
    const tags = await readTags(f);
    const t = { id, ...tags, fileName: f.name, size: f.size, added: Date.now(), status: 'queued' };
    S.blobs.set(id, f);
    await store.putFile(id, f);
    await store.putTrack(t);
    S.tracks.push(t); S.queue.push(t); added++;
  }
  toast(added ? `${added} música(s) na fila de análise` : 'Essas músicas já estão na biblioteca');
  renderLib(); runQueue();
}

async function getBlob(t) { return S.blobs.get(t.id) || await store.getFile(t.id); }

// ---------- música online ----------
async function addOnline(list, label) {
  let added = 0;
  for (const o of list) {
    if (S.tracks.some(t => t.id === o.id)) continue;
    const t = { ...o, added: Date.now(), status: 'queued' };
    await store.putTrack(t);
    S.tracks.push(t); S.queue.push(t); added++;
  }
  if (label) toast(added ? `${added} música(s) de "${label}" na fila` : 'Essas músicas já estão na biblioteca');
  renderLib(); setStatus(); runQueue();
  return added;
}

function showImport(html) { $('#impOut').innerHTML = html; }

async function importLink() {
  const v = $('#impUrl').value.trim(); if (!v) return;
  const b = $('#impGo'); b.disabled = true; b.textContent = 'Buscando…';
  try {
    const res = await online.importInput(v, (i, n, w) => showImport(`<p class="note">Procurando online ${i + 1} de ${n}: ${esc(w.artist)} - ${esc(w.title)}</p>`));
    if (!res.tracks.length) { showImport(`<p class="note">Nenhuma música disponível encontrada${res.missing ? ` (${res.missing.length} não estão disponíveis online)` : ''}.</p>`); return; }
    if (/^https?:/i.test(v)) {
      const n = await addOnline(res.tracks, res.name);
      showImport(`<p class="note">${n} música(s) importada(s) de <b>${esc(res.name)}</b>.${res.missing?.length ? ` ${res.missing.length} não estão disponíveis online: ${esc(res.missing.slice(0, 6).map(m => m.title).join(', '))}${res.missing.length > 6 ? '…' : ''}` : ''}</p>`);
    } else {
      S.results = res.tracks;
      showImport(`<div class="lh"><b>${res.tracks.length} resultado(s)</b><button class="btn ghost" data-all>Adicionar todas</button></div><ul class="res">${res.tracks.map((t, i) => `<li><span><b>${esc(t.title)}</b> <span class="ta">${esc(t.artist)}${t.source.bpm ? ` · ${Math.round(t.source.bpm)} BPM` : ''}</span></span><button class="btn ghost" data-i="${i}">Adicionar</button></li>`).join('')}</ul>`);
    }
  } catch (e) {
    showImport(`<p class="note">${esc(e.message)}</p>`);
    if (e.needsList) $('#impList').focus();
  } finally { b.disabled = false; b.textContent = 'Importar'; }
}

async function importList() {
  const text = $('#impList').value.trim(); if (!text) return;
  const b = $('#impListGo'); b.disabled = true;
  try {
    const urls = online.importPlaylistText(text);
    if (urls.length) { const n = await addOnline(urls, 'lista colada'); showImport(`<p class="note">${n} link(s) de áudio na fila.</p>`); return; }
    const wanted = online.parseSongList(text);
    const { found, missing } = await online.matchSongs(wanted, (i, n, w) => showImport(`<p class="note">Procurando online ${i + 1} de ${n}: ${esc(w.artist)} - ${esc(w.title)}</p>`));
    // tudo o que você colou também vira referência de gosto
    const refs = new Set((S.taste.s.refs || '').split('\n').filter(Boolean));
    wanted.forEach(w => w.artist && refs.add(`${w.artist} - ${w.title}`));
    S.taste.s.refs = [...refs].join('\n'); $('#refs').value = S.taste.s.refs; saveTaste();
    const n = await addOnline(found);
    showImport(`<p class="note">${found.length} de ${wanted.length} encontrada(s) online${found.length ? ` (${n} nova(s) na fila, ${found.length - n} já estava(m) na biblioteca)` : ''}.${missing.length ? ` Não disponíveis (ficam como referência de gosto): ${esc(missing.slice(0, 8).map(m => m.title).join(', '))}${missing.length > 8 ? '…' : ''}` : ''}</p>`);
  } finally { b.disabled = false; }
}

let discovering = false;
const ytSeed = t => t?.source?.type === 'local' && /youtube/.test(t.source.site || t.source.url) && t.source.vid;
async function discoverMore(seed) {
  if (discovering || !S.settings.discover) return; discovering = true;
  try {
    const prof = S.taste.profile(ready()), cur = engine.A?.track;
    const liked = S.tracks.filter(t => S.taste.s.likes[t.id]);
    const artists = [...Object.entries(S.taste.s.artists).filter(([, v]) => v > 0.2).sort((a, b) => b[1] - a[1]).map(([a]) => a), ...S.taste.refArtists()];
    const genres = [...new Set([...liked, cur].filter(Boolean).map(t => t.genre).filter(Boolean))];
    const bpm = prof.pos ? prof.pos[0] * 120 + 60 : cur?.analysis?.bpm;
    const seeds = [seed, ...liked.slice(-3).reverse(), cur].map(ytSeed).filter(Boolean);
    const pick = await online.discover({ artists, genres, bpm, seeds: [...new Set(seeds)], exclude: new Set(S.tracks.map(t => t.id)), want: 4 });
    if (pick.length) { await addOnline(pick); log(`Descobri ${pick.length} música(s) online para o seu gosto`); }
  } catch (e) { console.warn('descoberta', e); }
  finally { discovering = false; }
}

async function runQueue() {
  if (S.busy) return; S.busy = true;
  while (S.queue.length) {
    const t = S.queue.shift();
    try {
      t.status = 'analyzing'; t.progress = 0; t.msg = 'decodificando'; renderLib();
      let blob = await getBlob(t);
      if (!blob && t.source) {
        let lastDraw = 0;
        t.msg = 'baixando';
        blob = await online.fetchAudio(t, f => { t.progress = f * 0.5; t.msg = `baixando ${Math.round(f * 100)}%`; if (performance.now() - lastDraw > 200) { lastDraw = performance.now(); renderLib(); } });
        await store.putFile(t.id, blob); S.blobs.set(t.id, blob);
      }
      if (!blob) throw new Error('arquivo não encontrado');
      const buf = await decodeFile(blob);
      let lastDraw = 0;
      t.analysis = await analyze(buf, (p, m) => { t.progress = p; t.msg = m; if (performance.now() - lastDraw > 150) { lastDraw = performance.now(); renderLib(); } });
      t.status = 'ok'; delete t.msg; delete t.progress;
      await store.putTrack(t);
    } catch (e) {
      console.error(e); t.status = 'error'; t.msg = t.source ? `online: ${e.message}` : 'não foi possível ler este arquivo';
      await store.putTrack({ ...t, analysis: undefined });
    }
    renderLib(); renderTaste(); setStatus();
    if (engine.A?.src && !engine.next && !engine.trans) prepareNext();
  }
  S.busy = false; setStatus();
}

function setStatus() {
  const n = ready().length, q = S.tracks.filter(t => t.status === 'queued' || t.status === 'analyzing').length;
  $('#status').textContent = q ? `Analisando… ${n} pronta(s), ${q} na fila` : n ? `${n} música(s) analisada(s) e prontas para mixar` : 'Carregue suas músicas para começar';
}

function renderLib() {
  const q = $('#search').value.trim().toLowerCase();
  const cur = engine.A?.track?.id, nx = S.nextInfo?.pick?.t?.id;
  const rows = S.tracks.filter(t => !q || `${t.title} ${t.artist} ${t.analysis?.camelot || ''} ${t.analysis?.keyName || ''}`.toLowerCase().includes(q))
    .sort((a, b) => (b.id === cur) - (a.id === cur) || (b.id === nx) - (a.id === nx) || a.title.localeCompare(b.title));
  $('#rows').innerHTML = rows.length ? rows.map(t => {
    const a = t.analysis, liked = S.taste.s.likes[t.id];
    const state = t.status === 'ok' ? '' : t.status === 'error' ? `<span class="prog">${esc(t.msg)}</span>` : `<span class="prog">${t.status === 'queued' ? 'na fila' : `${Math.round((t.progress || 0) * 100)}% · ${esc(t.msg || '')}`}</span>`;
    return `<tr class="${t.id === cur ? 'cur' : t.id === nx ? 'nx' : ''}" data-id="${esc(t.id)}">
      <td data-l="Música"><span class="tn">${esc(t.title)}</span><span class="ta">${esc(t.artist)}${t.source?.link ? ` · <a href="${esc(t.source.link)}" target="_blank" rel="noopener">${t.source.type === 'audius' ? 'Audius' : /youtube/.test(t.source.link) ? 'YouTube Music' : 'link'}</a>` : ''}</span> ${state}</td>
      <td class="n" data-l="BPM">${a ? a.bpm.toFixed(1) : ''}</td>
      <td class="n" data-l="Tom">${a ? `${esc(a.camelot)} <span class="ta">${esc(a.keyName)}</span>` : ''}</td>
      <td data-l="Energia">${a ? `<div class="bar" title="${Math.round(a.energy * 100)}%"><i style="width:${Math.round(a.energy * 100)}%"></i></div>` : ''}</td>
      <td class="n" data-l="Duração">${a ? fmt(a.duration) : ''}</td>
      <td data-l=""><div class="ra">
        ${a ? `<button data-act="queue" title="Tocar em seguida" aria-label="Tocar em seguida">Em seguida</button>` : ''}
        <button data-act="like" class="${liked ? 'on' : ''}" aria-label="Curtir" title="Curtir">${liked ? '♥' : '♡'}</button>
        <button data-act="del" aria-label="Remover" title="Remover">✕</button></div></td></tr>`;
  }).join('') : `<tr><td class="empty" colspan="6">Nenhuma música ainda. Adicione arquivos ou gere as faixas demo para testar.</td></tr>`;
}

$('#rows').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  const id = b.closest('tr').dataset.id, t = S.tracks.find(x => x.id === id); if (!t) return;
  if (b.dataset.act === 'queue') {
    S.forced = t; toast(`"${t.title}" vai tocar em seguida`);
    if (engine.A?.src) { if (engine.trans && engine.now < engine.trans.T) engine.cancelCommitted(); prepareNext(); }
  } else if (b.dataset.act === 'like') {
    if (S.taste.s.likes[id]) delete S.taste.s.likes[id]; else S.taste.like(t);
    saveTaste(); renderLib(); renderTaste(); maybeRepick();
  } else if (b.dataset.act === 'del') {
    if (engine.A?.track?.id === id || engine.B?.track?.id === id) { toast('Essa música está nos decks agora'); return; }
    S.tracks = S.tracks.filter(x => x.id !== id); S.blobs.delete(id); await store.delTrack(id);
    if (S.nextInfo?.pick?.t?.id === id) prepareNext();
    renderLib(); setStatus();
  }
});

// ---------- reprodução ----------
let prepTok = 0;
async function prepareNext() {
  const tok = ++prepTok, cur = engine.A?.track;
  if (!cur || engine.trans) return;
  let pick;
  if (S.forced && S.forced.id !== cur.id && ok(S.forced)) pick = { t: S.forced, why: ['você escolheu tocar em seguida'] };
  else pick = S.taste.pickNext(cur, ready(), { exclude: S.exclude });
  const recent = new Set(S.taste.s.history.slice(-10));
  if (ready().filter(t => t.id !== cur.id && !recent.has(t.id)).length < 4) discoverMore();
  if (!pick) { S.nextInfo = null; engine.clearNext(); renderPlan(); return; }
  const plan = planTransition(cur, pick.t, { intensity: S.settings.intensity, pref: S.taste.s.trans });
  S.nextInfo = { pick, plan, loading: true }; renderPlan(); renderLib();
  const buf = await engine.decode(await getBlob(pick.t));
  if (tok !== prepTok || engine.trans) return;
  engine.setNext(pick.t, buf, plan);
  S.nextInfo.loading = false; renderPlan();
  log(`Preparado: ${plan.label} → ${pick.t.title}`);
}
function maybeRepick() { if (engine.A?.src && !engine.trans && !S.forced) prepareNext(); }

async function onPlay() {
  await engine.init(); engine.setVolume(S.settings.volume);
  engine.intensity = S.settings.intensity; engine.returnTempo = S.settings.returnTempo;
  if (engine.A.src) {
    if (engine.ctx.state === 'running') await engine.pause(); else await engine.play();
    renderPlay(); return;
  }
  const list = ready();
  if (!list.length) { toast(S.tracks.length ? 'Aguarde a análise terminar' : 'Adicione músicas ou gere as faixas demo'); return; }
  const first = (S.forced && ok(S.forced) ? S.forced : null) || S.taste.pickNext(null, list)?.t;
  S.forced = null;
  $('#playLbl').textContent = 'Carregando…';
  const buf = await engine.decode(await getBlob(first));
  await engine.play();
  engine.playFirst(first, buf, 0);
  renderPlay(); renderLib(); prepareNext();
}

async function onNext() {
  if (!engine.A?.src) { onPlay(); return; }
  if (engine.ctx.state !== 'running') await engine.play();
  S.skipFlag = true;
  if (S.lastTrans && Date.now() - S.lastTrans.at < 25000) { S.taste.transitionFeedback(S.lastTrans.type, false); saveTaste(); }
  if (engine.canAccelerate()) { engine.accelerate(); log('Transição acelerada'); return; }
  engine.cancelCommitted();
  if (!engine.next) await prepareNext();
  if (!engine.next) { toast('Não há outra música pronta'); S.skipFlag = false; return; }
  const plan = planTransition(engine.A.track, engine.next.track, { intensity: S.settings.intensity, quick: true, pref: S.taste.s.trans });
  engine.next.plan = plan; if (S.nextInfo) S.nextInfo.plan = plan;
  engine.commit();
  renderPlan();
}

function onLike() {
  const t = engine.A?.track; if (!t) return;
  S.taste.like(t); saveTaste(); toast(`Curtiu "${t.title}" — ajustando as próximas`);
  log(`Curtida: ${t.title}`);
  renderLib(); renderTaste(); renderPlay(); maybeRepick();
  if (ytSeed(t)) discoverMore(t); // curtiu algo do YouTube Music: puxa a rádio dela
}
function onDislike() {
  const t = engine.A?.track; if (!t) return;
  S.taste.dislike(t); saveTaste(); toast('Anotado. Pulando e evitando músicas parecidas');
  renderTaste(); onNext();
}

engine.on('trackstart', ({ track }) => log(`No ar: ${track.title}`));
engine.on('committed', tr => { renderPlan(); log(`${TRANSITIONS[tr.type] || tr.type} agendado no tempo 1`); });
engine.on('transitionstart', tr => log(`Mixando: ${TRANSITIONS[tr.type] || tr.type}`));
engine.on('fx', f => log(`Efeito: ${f.label}`));
engine.on('trackchange', ({ prev, prevPos, track, type }) => {
  if (prev) S.taste.recordPlay(prev, prevPos / prev.analysis.duration, S.skipFlag);
  if (!S.skipFlag && S.lastTrans) S.taste.transitionFeedback(S.lastTrans.type, true);
  S.skipFlag = false; S.lastTrans = { type, at: Date.now() };
  if (S.forced && S.forced.id === track.id) S.forced = null;
  S.exclude = []; S.nextInfo = null;
  saveTaste(); renderLib(); renderTaste(); renderPlay(); prepareNext();
});
engine.on('ended', () => { S.nextInfo = null; renderPlan(); renderPlay(); toast('Fim do set. Adicione mais músicas para continuar'); });

// ---------- render ----------
function renderPlay() {
  const playing = engine.playing;
  $('#playIcon').setAttribute('d', playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4l13 8-13 8z');
  $('#playLbl').textContent = playing ? 'Pausar' : engine.A?.src ? 'Continuar' : 'Play';
  $('#play').setAttribute('aria-label', playing ? 'Pausar' : 'Tocar');
  const t = engine.A?.track;
  $('#like').classList.toggle('on', !!(t && S.taste.s.likes[t.id]));
}

function renderPlan() {
  const el = $('#plan'), ni = S.nextInfo;
  if (!engine.A?.src) { el.innerHTML = `<div class="row"><span class="nm">Pronto para começar</span></div><p class="note">Aperte Play. O DJ escolhe a primeira música, analisa as próximas e prepara cada transição e efeito sozinho. Você só passa para a próxima quando quiser.</p>`; return; }
  if (!ni) { el.innerHTML = `<div class="row"><span class="nm">Sem próxima música</span></div><p class="note">Adicione mais músicas à biblioteca para o DJ continuar o set.</p>`; return; }
  const { pick, plan } = ni, t = pick.t, a = t.analysis;
  const locked = !!engine.trans;
  el.innerHTML = `
    <div class="row"><span class="note" style="margin:0">A seguir</span><span class="nm">${esc(t.title)}</span><span class="ta">${esc(t.artist)}</span>
      <span class="cd" id="cd">${ni.loading ? 'preparando…' : ''}</span></div>
    <div class="chips"><span class="chip tr">${esc(plan.label)}${plan.bars ? ` · ${plan.bars} compassos` : ''}${plan.quick ? ' · rápida' : ''}</span>
      <span class="chip">${a.bpm.toFixed(1)} BPM</span><span class="chip">${esc(a.camelot)} · ${esc(a.keyName)}</span>
      ${pick.why.map(w => `<span class="chip">${esc(w)}</span>`).join('')}${pick.explored ? '<span class="chip">explorando algo novo</span>' : ''}</div>
    <ol class="steps">${plan.steps.map(([b, s]) => `<li><b>${b < 0 ? `${-b * 4 === 2 ? '2 tempos' : -b < 1 ? 'último tempo' : -b + ' compassos'} antes` : b === 0 ? 'Tempo 1' : `+${b} comp.`}</b> ${esc(s)}</li>`).join('')}</ol>
    ${locked ? '' : '<div class="row"><button class="mini" id="reroll">Escolher outra</button></div>'}`;
  const rr = $('#reroll');
  if (rr) rr.onclick = () => { S.exclude.push(t.id); if (S.forced?.id === t.id) S.forced = null; prepareNext(); };
}

function renderTaste() {
  const tk = S.taste, prof = tk.profile(ready()), likes = tk.likeCount();
  const stage = likes === 0 ? 'Explorando' : likes < 5 ? 'Aprendendo' : likes < 15 ? 'Afinando' : 'Afinado';
  let html = `<p><span class="pill">${stage}</span> <span class="note">${likes} curtida(s) · ${Object.keys(tk.s.dislikes).length} rejeitada(s) · ${tk.s.history.length} tocada(s)</span></p>`;
  if (prof.pos) {
    const p = prof.pos;
    const rows = [['BPM preferido', p[0], `${Math.round(p[0] * 120 + 60)}`], ['Energia', p[1], `${Math.round(p[1] * 100)}%`], ['Peso do grave', p[3], `${Math.round(p[3] * 100)}%`], ['Brilho/agudos', p[2], `${Math.round(p[2] * 100)}%`], ['Groove marcado', p[4], `${Math.round(p[4] * 100)}%`]];
    html += `<div class="kv">${rows.map(([k, v, s]) => `<span>${k}</span><div class="bar"><i style="width:${Math.round(v * 100)}%"></i></div><span class="v">${s}</span>`).join('')}</div>`;
    const w = FEATURES.map(([k, l], i) => ({ l, w: prof.weights[i] })).filter((x, i) => i !== 8);
    const top = w.sort((a, b) => b.w - a.w).slice(0, 3).map(x => x.l.replace(' (roda)', ''));
    if (prof.nPos >= 3) html += `<p class="note" style="margin-top:10px">O que mais define seu gosto até agora: <b>${esc(top.join(', '))}</b>.</p>`;
  } else html += `<p class="note">Curta músicas enquanto tocam. Cada curtida, rejeição, música pulada ou ouvida até o fim ajusta o perfil.</p>`;
  const arts = Object.entries(tk.s.artists).filter(([, v]) => v > 0.2).sort((a, b) => b[1] - a[1]).slice(0, 5);
  if (arts.length) html += `<p class="note">Artistas em alta para você: ${arts.map(([a]) => esc(a)).join(', ')}</p>`;
  $('#taste').innerHTML = html;
  renderYtm(prof);
}

function genre(bpm, e) {
  if (bpm >= 165) return 'drum and bass';
  if (bpm >= 145) return 'hard techno';
  if (bpm >= 133) return e > 0.6 ? 'techno' : 'trance';
  if (bpm >= 124) return e > 0.6 ? 'tech house' : 'melodic techno';
  if (bpm >= 115) return 'deep house';
  if (bpm >= 96) return 'reggaeton';
  return 'hip hop';
}
function renderYtm(prof) {
  const y = q => `https://music.youtube.com/search?q=${encodeURIComponent(q)}`;
  const liked = S.tracks.filter(t => S.taste.s.likes[t.id]).slice(-4).reverse();
  const items = [];
  for (const t of liked) {
    const who = t.artist && t.artist !== 'Artista desconhecido' ? t.artist + ' ' : '';
    items.push(`<li><a href="${esc(y(who + t.title))}" target="_blank" rel="noopener">${esc(t.title)}</a> · <a href="${esc(y(who + t.title + ' radio'))}" target="_blank" rel="noopener">rádio parecida</a></li>`);
  }
  const arts = Object.entries(S.taste.s.artists).filter(([, v]) => v > 0.2).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([a]) => a);
  for (const a of arts) items.push(`<li><a href="${esc(y(a + ' mix'))}" target="_blank" rel="noopener">Mixes de ${esc(a)}</a></li>`);
  if (prof.pos) {
    const bpm = Math.round(prof.pos[0] * 120 + 60), g = genre(bpm, prof.pos[1]);
    items.push(`<li><a href="${esc(y(`${g} ${bpm} bpm`))}" target="_blank" rel="noopener">Descobrir: ${esc(g)} perto de ${bpm} BPM</a></li>`);
  }
  $('#ytm').innerHTML = items.length ? `<ul class="links">${items.join('')}</ul>` : '<p class="note">Os links aparecem aqui assim que você curtir as primeiras músicas.</p>';
}

// ---------- loop visual ----------
const deckEls = [0, 1].map(i => {
  const r = $('#deck' + i);
  return { r, wave: r.querySelector('.wave'), ovw: r.querySelector('.ovw'), title: r.querySelector('.title'), artist: r.querySelector('.artist'), bpm: r.querySelector('.bpm'), key: r.querySelector('.key'), time: r.querySelector('.time') };
});
const setText = (el, v) => { if (el.textContent !== v) el.textContent = v; };
function frame() {
  if (engine.ctx) {
    const snap = engine.snapshot();
    snap.decks.forEach((d, i) => {
      const E = deckEls[i], info = {};
      // próxima música já preparada: mostra no deck livre, parada no ponto de entrada (cue)
      if (!d.track && i !== snap.active && snap.next && !snap.trans) {
        const nt = snap.next.track;
        d = { ...d, track: nt, pos: barTime(nt.analysis, snap.next.plan.inBar), rate: snap.next.plan.rateB || 1, live: false, fx: [] };
      }
      const isA = i === snap.active, tr = snap.trans;
      if (d.track) {
        const a = d.track.analysis;
        if (isA && snap.next && !tr) {
          const p = snap.next.plan;
          if (!p.quick && p.outBar != null) info.region = [barTime(a, p.outBar), barTime(a, p.outBar) + Math.max(p.bars, 0.5) * barLen(a)];
        }
        if (tr && i === tr.from) { const s = engine.decks[i].pos(tr.T); info.region = [s, s + (engine.decks[i].pos(tr.end) - s) || 0.5]; }
        setText(E.title, d.track.title); setText(E.artist, d.track.artist);
        setText(E.bpm, (a.bpm * d.rate).toFixed(1)); setText(E.key, a.camelot);
        setText(E.time, d.pos != null ? (d.live ? '−' + fmt(a.duration - d.pos) : 'cue') : '—');
      } else { setText(E.title, `Deck ${d.name}`); setText(E.artist, isA ? '' : 'a próxima música entra aqui'); setText(E.bpm, '—'); setText(E.key, '—'); setText(E.time, '—'); }
      E.r.classList.toggle('live', d.live);
      drawDeck(E.wave, d, { ...info, empty: isA ? 'Aperte Play' : 'Aguardando a próxima' });
      drawOverview(E.ovw, d, info);
    });
    const cd = $('#cd');
    if (cd && S.nextInfo && !S.nextInfo.loading) {
      const tr = snap.trans;
      setText(cd, tr && snap.now >= tr.T ? 'mixando agora' : `em ${fmt(engine.timeToMix())}`);
    }
  } else {
    deckEls.forEach((E, i) => { drawDeck(E.wave, { name: i ? 'B' : 'A' }, { empty: i ? 'Aguardando a próxima' : 'Aperte Play' }); drawOverview(E.ovw, { name: 'A' }, {}); });
  }
  requestAnimationFrame(frame);
}

// ---------- eventos de UI ----------
$('#play').onclick = onPlay;
$('#next').onclick = onNext;
$('#like').onclick = onLike;
$('#dislike').onclick = onDislike;
$('#files').onchange = e => { addFiles(e.target.files); e.target.value = ''; };
$('#search').oninput = renderLib;
$('#demo').onclick = async () => {
  const b = $('#demo'); b.disabled = true; b.textContent = 'Gerando…';
  try { const { makeDemos } = await import('./demo.js'); await addFiles(await makeDemos()); }
  finally { b.disabled = false; b.textContent = 'Gerar faixas demo'; }
};
const drop = $('#drop');
['dragenter', 'dragover'].forEach(ev => document.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach(ev => document.addEventListener(ev, e => { e.preventDefault(); if (ev === 'drop' || e.target === drop) drop.classList.remove('over'); }));
document.addEventListener('drop', e => { if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files); });
$('#vol').oninput = e => { S.settings.volume = +e.target.value; engine.setVolume(S.settings.volume); saveSettings(); };
$('#impGo').onclick = importLink;
$('#impUrl').onkeydown = e => { if (e.key === 'Enter') importLink(); };
$('#impListGo').onclick = importList;
$('#impOut').onclick = e => {
  const b = e.target.closest('button'); if (!b || !S.results) return;
  if (b.hasAttribute('data-all')) addOnline(S.results, 'busca');
  else { addOnline([S.results[+b.dataset.i]]); b.disabled = true; b.textContent = 'Na fila'; }
};
$('#refsFind').onclick = () => { $('#impList').value = $('#refs').value; importList(); $('#impList').scrollIntoView({ block: 'center' }); };
$('#disc').onchange = e => { S.settings.discover = e.target.checked; saveSettings(); };
$('#retTempo').onchange = e => { S.settings.returnTempo = e.target.checked; engine.returnTempo = e.target.checked; saveSettings(); };
document.querySelectorAll('.seg button').forEach(b => b.onclick = () => {
  S.settings.intensity = +b.dataset.int; engine.intensity = S.settings.intensity; saveSettings(); renderSeg();
  if (engine.A?.src && !engine.trans) prepareNext();
});
function renderSeg() { document.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-checked', String(+b.dataset.int === S.settings.intensity))); }
let refT;
$('#refs').oninput = e => { clearTimeout(refT); refT = setTimeout(() => { S.taste.s.refs = e.target.value; saveTaste(); maybeRepick(); }, 600); };
document.addEventListener('keydown', e => {
  if (e.target.closest('input,textarea,button')) return;
  if (e.code === 'Space') { e.preventDefault(); onPlay(); }
  else if (e.key === 'n' || e.key === 'N') onNext();
  else if (e.key === 'l' || e.key === 'L') onLike();
});

// ---------- início ----------
(async () => {
  await store.init();
  if (await online.detectLocal()) {
    document.body.classList.add('local');
    $('#impLbl').textContent = 'Importar online: link do YouTube Music, YouTube, Spotify, SoundCloud, Bandcamp, Audius, Deezer, M3U/PLS/XSPF, MP3 ou uma busca';
    $('#impUrl').placeholder = 'https://music.youtube.com/playlist?list=…  ou  nome da música';
    $('#modeNote').textContent = 'Modo local ativo: YouTube Music, Spotify e SoundCloud liberados. Curtir uma música do YouTube Music puxa a rádio dela como próximas candidatas.';
  }
  const [tracks, taste, settings] = await Promise.all([store.getTracks(), store.getKV('taste'), store.getKV('settings')]);
  S.tracks = (tracks || []).map(t => (t.status === 'ok' && t.analysis?.v === 2) ? t : { ...t, status: 'queued', analysis: undefined });
  S.taste = new Taste(taste);
  Object.assign(S.settings, settings || {});
  $('#vol').value = S.settings.volume; $('#retTempo').checked = S.settings.returnTempo; $('#disc').checked = S.settings.discover; $('#refs').value = S.taste.s.refs || '';
  renderSeg(); renderLib(); renderTaste(); renderPlan(); setStatus();
  S.queue.push(...S.tracks.filter(t => t.status === 'queued'));
  runQueue();
  requestAnimationFrame(frame);
})();
Object.assign(window.__dj, { prepareNext, onNext, onPlay, onLike, addOnline });
}
