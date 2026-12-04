// Escolhe o tipo de transição e prepara os efeitos automáticos de cada faixa.
export const TRANSITIONS = {
  blend: 'Blend com troca de graves',
  filter: 'Varredura de filtro',
  echo: 'Echo out',
  wash: 'Reverb wash',
  brake: 'Freio de vinil',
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

export function planTransition(curr, next, opts = {}) {
  const A = curr.analysis, B = next.analysis;
  const intensity = opts.intensity ?? 1, quick = !!opts.quick, pref = opts.pref || {};
  const diff = tempoDiff(A, B), key = camelotScore(A, B);
  const syncable = diff <= 0.065;
  const opts2 = [];
  if (syncable) {
    const longOk = A.outBars >= 32 && B.introBeatBars >= 16;
    let bars = quick ? 4 : key < 0.5 ? 8 : (longOk && intensity < 2 ? 32 : 16);
    if (!quick) bars = Math.min(bars, Math.max(8, A.outBars - (A.outBars % 4)));
    if (A.outroMixable && B.introHasBeat) opts2.push({ type: 'blend', bars, score: 0.6 + 0.4 * key });
    opts2.push({ type: 'filter', bars: quick ? 4 : 8, score: (A.outroMixable && B.introHasBeat ? 0.42 : 0.62) + 0.15 * key });
  }
  opts2.push({ type: 'echo', bars: 0, score: syncable ? 0.3 : 0.7 });
  opts2.push({ type: 'wash', bars: 0, score: (B.energy < A.energy - 0.08 ? 0.66 : 0.25) + (syncable ? 0 : 0.1) });
  if (intensity >= 2) opts2.push({ type: 'brake', bars: 0, score: syncable ? 0.15 : 0.55 });
  for (const o of opts2) o.score += pref[o.type] || 0;
  opts2.sort((a, b) => b.score - a.score);
  const pick = opts2[0];
  const cut = pick.bars === 0;
  const outBar = quick ? null : (cut ? Math.min(A.mixOutBar + (A.outBars >= 16 ? 8 : 0), Math.max(A.mixOutBar, A.endBeatBar)) : A.mixOutBar);
  const inBar = quick ? Math.max(B.mixInBar, B.introEndBar) : B.mixInBar;
  return {
    type: pick.type, label: TRANSITIONS[pick.type], bars: pick.bars, outBar, inBar, quick,
    diff, key, syncable, rateB: syncable && !cut ? A.bpm / B.bpm : 1,
    steps: describe(pick.type, pick.bars, intensity),
  };
}

function describe(type, n, intensity) {
  const h = n / 2;
  switch (type) {
    case 'blend': return [
      [0, 'Entra com graves cortados e agudos baixos'],
      [Math.max(1, n / 4), 'Sobe o volume da próxima'],
      [h, 'Troca de graves no tempo 1'],
      [Math.max(h + 1, n - 4), 'Filtro passa-alta na que sai' + (intensity >= 2 ? ' + echo final' : '')],
      [n, 'Sai a anterior'],
    ];
    case 'filter': return [[0, 'Entra filtrada (passa-baixa)'], [n - 2, 'Abre o filtro da que entra'], [n, 'Filtro fecha a que sai']];
    case 'echo': return [[-0.5, 'Eco sincronizado (3/4 de tempo)'], [0, 'Corta no tempo 1, eco continua']];
    case 'wash': return [[-2, 'Reverb + passa-alta crescendo'], [0, 'Corte seco, entra a próxima']];
    case 'brake': return [[-0.5, 'Freio de vinil'], [0, 'Entra a próxima no tempo 1']];
  }
  return [];
}

// Efeitos automáticos durante a faixa (risers antes de drops, echo throws, reverb em breakdowns).
export function planAutoFx(track, intensity) {
  const A = track.analysis, ev = [];
  if (!intensity) return ev;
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
