// Cérebro do piloto automático: escolhe a transição como um DJ profissional e prepara os efeitos de cada faixa.
import { barTime, barLen } from './analyzer.js';

export const TRANSITIONS = {
  blend: 'Blend com troca de graves',
  filter: 'Varredura de filtro',
  echo: 'Echo out',
  wash: 'Reverb wash',
  brake: 'Freio de vinil',
  fade: 'Crossfade suave',
  cut: 'Corte seco no tempo 1',
};

export function camelotScore(a, b) {
  const na = a.camelotNum, nb = b.camelotNum, la = a.minor, lb = b.minor;
  const d = Math.min((na - nb + 12) % 12, (nb - na + 12) % 12);
  let s;
  if (d === 0 && la === lb) s = 1;
  else if (d === 0) s = 0.85;          // relativa maior/menor
  else if (d === 1 && la === lb) s = 0.9;
  else if (d === 2 && la === lb) s = 0.55; // energy boost
  else if (d === 1) s = 0.5;
  else s = 0.15;
  const conf = Math.min(1, ((a.keyConf ?? 0.5) + (b.keyConf ?? 0.5)) / 2 + 0.3);
  return s * conf + 0.5 * (1 - conf);
}

export const tempoDiff = (a, b) => Math.abs(a.bpm / b.bpm - 1);
const snap8 = (a, j) => j - ((j - a.phraseOffset) % 8 + 8) % 8;

// Ponto de saída quando o DJ não toca a música inteira: fim de uma frase onde a energia cai (fim de refrão/drop).
function earlyOut(A, startBar, maxPlay) {
  const target = startBar + Math.round(maxPlay / barLen(A));
  if (target >= A.mixOutBar - 8) return null;
  let best = null, bs = -1;
  for (let b = snap8(A, target) ; b <= Math.min(target + 24, A.mixOutBar - 8); b += 8) {
    if (b < target - 4 || b < 1) continue;
    const fall = (A.E[b - 1] || 0) - (A.E[b] || 0), near = 1 - Math.abs(b - target) / 32;
    const sc = fall * 1.5 + near;
    if (sc > bs) { bs = sc; best = b; }
  }
  return best;
}

// opts: intensity, quick, pref (aprendido), force (tipo pedido), recent (últimos tipos), startBar, maxPlay (s)
export function planTransition(curr, next, opts = {}) {
  const A = curr.analysis, B = next.analysis;
  const intensity = opts.intensity ?? 1, quick = !!opts.quick, pref = opts.pref || {};
  const diff = tempoDiff(A, B), key = camelotScore(A, B);
  const steady = A.steady !== false && B.steady !== false;
  const syncable = steady && diff <= 0.065;
  const calm = A.energy < 0.42 && B.energy < 0.42;
  const c = [];
  if (syncable) {
    const longOk = A.outBars >= 32 && B.introBeatBars >= 16;
    let bars = quick ? 4 : key < 0.5 ? 8 : (longOk && intensity < 2 ? 32 : 16);
    if (!quick) bars = Math.min(bars, Math.max(8, A.outBars - (A.outBars % 4)));
    if (A.outroMixable && B.introHasBeat) c.push({ type: 'blend', bars, score: 0.6 + 0.4 * key });
    c.push({ type: 'filter', bars: quick ? 4 : 8, score: (A.outroMixable && B.introHasBeat ? 0.42 : 0.62) + 0.15 * key });
  }
  c.push({ type: 'echo', bars: 0, score: !steady ? 0.4 : syncable ? 0.3 : 0.7 });
  c.push({ type: 'wash', bars: 0, score: (B.energy < A.energy - 0.08 ? 0.66 : 0.25) + (syncable ? 0 : 0.1) + (!steady ? 0.15 : 0) });
  c.push({ type: 'fade', bars: 0, score: !steady ? 0.85 : calm ? 0.72 : 0.2 });
  if (intensity >= 2 && steady) c.push({ type: 'brake', bars: 0, score: syncable ? 0.15 : 0.55 });
  const recent = opts.recent || [];
  for (const o of c) {
    o.score += pref[o.type] || 0;
    // variedade: DJ bom não repete o mesmo truque três vezes seguidas
    if (recent.length >= 2 && recent.slice(-2).every(t => t === o.type) && o.type !== 'blend') o.score -= 0.25;
    if (recent.slice(-1)[0] === o.type && o.bars === 0) o.score -= 0.1;
  }
  c.sort((a, b) => b.score - a.score);
  let pick = c[0];
  if (opts.force) {
    pick = c.find(o => o.type === opts.force) || (['cut', 'brake', 'echo', 'wash', 'fade'].includes(opts.force) ? { type: opts.force, bars: 0 } : null)
      || { type: steady ? 'echo' : 'fade', bars: 0, fallback: true };
  }
  const isFade = pick.type === 'fade', cutType = pick.bars === 0;
  const fadeSec = isFade ? (quick ? 4 : calm ? 11 : 8) : 0;

  // saída: outro da música, ou antes se o DJ estiver girando rápido
  let outBar = cutType ? Math.min(A.mixOutBar + (A.outBars >= 16 ? 8 : 0), Math.max(A.mixOutBar, A.endBeatBar)) : A.mixOutBar;
  let early = false;
  if (!quick && opts.maxPlay && steady) {
    const eb = earlyOut(A, opts.startBar || 0, opts.maxPlay);
    if (eb != null) { outBar = eb; early = true; }
  }
  // entrada casada por frase: o ponto forte da próxima (drop/refrão) cai exatamente no fim da transição
  let inBar = B.mixInBar, phraseMatched = false;
  if (quick) inBar = Math.max(B.mixInBar, B.introEndBar);
  else if (!cutType) {
    const main = B.drops.length ? B.drops[0].bar : B.introEndBar;
    if (main - pick.bars >= B.mixInBar && main - pick.bars <= B.mixInBar + 32) { inBar = main - pick.bars; phraseMatched = main > 0; }
  }
  const endT = A.endTime ?? A.duration;
  return {
    type: pick.type, label: TRANSITIONS[pick.type], bars: pick.bars, outBar: quick ? null : outBar, inBar, quick,
    outTime: isFade && !quick ? (early ? barTime(A, outBar) : Math.max(0, endT - fadeSec - 0.4)) : null,
    inTime: isFade ? (B.startTime || 0) : null, fadeSec,
    diff, key, syncable, steady, early, phraseMatched, fallback: !!pick.fallback,
    rateB: syncable && !cutType ? A.bpm / B.bpm : 1,
    steps: describe(pick.type, pick.bars, intensity, fadeSec, phraseMatched),
  };
}

function describe(type, n, intensity, fadeSec, pm) {
  const h = n / 2;
  switch (type) {
    case 'blend': return [
      [0, 'Entra com graves cortados e agudos baixos'],
      [Math.max(1, n / 4), 'Sobe o volume da próxima'],
      [h, 'Troca de graves no tempo 1'],
      [Math.max(h + 1, n - 4), 'Filtro passa-alta na que sai' + (intensity >= 2 ? ' + echo final' : '')],
      [n, 'Sai a anterior' + (pm ? ' e o ponto forte da próxima entra junto' : '')],
    ];
    case 'filter': return [[0, 'Entra filtrada (passa-baixa)'], [n - 2, 'Abre o filtro da que entra'], [n, 'Filtro fecha a que sai']];
    case 'echo': return [[-0.5, 'Eco sincronizado (3/4 de tempo)'], [0, 'Corta no tempo 1, eco continua']];
    case 'wash': return [[-2, 'Reverb + passa-alta crescendo'], [0, 'Corte seco, entra a próxima']];
    case 'brake': return [[-0.5, 'Freio de vinil'], [0, 'Entra a próxima no tempo 1']];
    case 'fade': return [[0, `Crossfade de ${fadeSec} s sem forçar a batida (andamento livre)`], [0, 'Grave da que sai é reduzido para não embolar']];
    case 'cut': return [[0, 'Corte seco: sai uma, entra a outra no tempo 1']];
  }
  return [];
}

// Efeitos automáticos durante a faixa (risers antes de drops, echo throws, reverb em breakdowns).
export function planAutoFx(track, intensity) {
  const A = track.analysis, ev = [];
  if (!intensity || A.steady === false) return ev;
  const lo = A.mixInBar + 4, hi = A.mixOutBar - 2;
  const drops = A.drops.filter(d => d.bar - 4 >= lo && d.bar < hi);
  const chosen = intensity >= 2 ? drops : [...drops].sort((a, b) => b.strength - a.strength).slice(0, 2).sort((a, b) => a.bar - b.bar);
  for (const d of chosen) ev.push({ type: 'riser', bar: d.bar, len: 4, label: 'Riser + eco antes do drop' + (intensity >= 2 ? ' + corte de graves' : '') });
  if (intensity >= 2) {
    for (const b of A.breakdowns) {
      if (b.start - 1 < lo || b.start >= hi) continue;
      if (drops.some(d => b.start >= d.bar - 5 && b.start <= d.bar)) continue; // é um build, não breakdown
      ev.push({ type: 'throw', bar: b.start, len: 1, label: 'Echo throw na entrada do breakdown' });
      if (b.end - b.start >= 4) ev.push({ type: 'verb', bar: b.start, len: 0, end: Math.min(b.end, hi), label: 'Reverb no breakdown' });
    }
  }
  return ev.sort((a, b) => (a.bar - a.len) - (b.bar - b.len));
}
