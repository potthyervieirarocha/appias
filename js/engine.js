// Motor de áudio: 2 decks (EQ, filtros, eco sincronizado, reverb), beatmatch com precisão de amostra,
// transições automáticas agendadas no relógio do AudioContext e efeitos automáticos por faixa.
import { barTime, barLen } from './analyzer.js';
import { planAutoFx } from './planner.js';

const KILL = -26;
const dbToGain = db => Math.pow(10, db / 20);

function hold(p, t) {
  if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t);
  else { const v = p.value; p.cancelScheduledValues(t); p.setValueAtTime(v, t); }
}

function makeImpulse(c, sec) {
  const n = Math.floor(c.sampleRate * sec), b = c.createBuffer(2, n, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6);
  }
  return b;
}

class Deck {
  constructor(c, out, revIn, name) {
    this.c = c; this.name = name;
    const biq = (type, f, q = 0.7) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
    this.trim = c.createGain();
    this.low = biq('lowshelf', 180); this.mid = biq('peaking', 1000, 0.8); this.high = biq('highshelf', 5500);
    this.hp = biq('highpass', 20, 0.9); this.lp = biq('lowpass', 20000, 0.9);
    this.fader = c.createGain();
    this.echoSend = c.createGain(); this.echoSend.gain.value = 0;
    this.delay = c.createDelay(4); this.fb = c.createGain(); this.fb.gain.value = 0.5;
    this.echoTone = biq('highpass', 350); this.echoOut = c.createGain(); this.echoOut.gain.value = 0.75;
    this.revSend = c.createGain(); this.revSend.gain.value = 0;
    this.meter = c.createAnalyser(); this.meter.fftSize = 256;
    this.trim.connect(this.low).connect(this.mid).connect(this.high).connect(this.hp).connect(this.lp).connect(this.fader).connect(out);
    this.fader.connect(this.meter);
    this.lp.connect(this.echoSend).connect(this.delay).connect(this.fb).connect(this.delay);
    this.delay.connect(this.echoTone).connect(this.echoOut).connect(out);
    this.lp.connect(this.revSend).connect(revIn);
    this.src = null; this.track = null; this.segs = []; this.offset = 0; this.fx = []; this.stopAt = Infinity;
  }
  params() {
    return [[this.low.gain, 0], [this.mid.gain, 0], [this.high.gain, 0], [this.hp.frequency, 20], [this.lp.frequency, 20000],
      [this.fader.gain, 1], [this.echoSend.gain, 0], [this.revSend.gain, 0], [this.delay.delayTime, 0.3], [this.fb.gain, 0.5]];
  }
  reset(t) { for (const [p, v] of this.params()) { p.cancelScheduledValues(0); p.setValueAtTime(v, t); } }
  holdAll(t) { for (const [p] of this.params()) hold(p, t); }
  settle(t) { for (const [p, v] of this.params()) { hold(p, t); p.linearRampToValueAtTime(v, t + 0.06); } }
  load(track, buffer) {
    this.unload();
    this.track = track; this.buffer = buffer;
    this.trim.gain.value = dbToGain(track.analysis.gainDb || 0);
  }
  unload() {
    if (this.src) { try { this.src.onended = null; this.src.stop(); } catch { } this.src.disconnect(); }
    this.src = null; this.track = null; this.buffer = null; this.segs = []; this.fx = []; this.stopAt = Infinity;
  }
  start(when, offset, rate, intensity) {
    const s = this.c.createBufferSource();
    s.buffer = this.buffer;
    s.playbackRate.value = rate;
    s.connect(this.trim);
    s.start(when, Math.max(0, offset));
    this.src = s; this.offset = offset; this.segs = [{ t: when, r: rate }]; this.stopAt = Infinity;
    this.fx = planAutoFx(this.track, intensity).map(e => ({ ...e }));
    return s;
  }
  rateAt(t) {
    const g = this.segs; if (!g.length) return 1;
    if (t <= g[0].t) return g[0].r;
    for (let i = 0; i < g.length - 1; i++) if (t < g[i + 1].t) return g[i].r + (g[i + 1].r - g[i].r) * (t - g[i].t) / (g[i + 1].t - g[i].t);
    return g[g.length - 1].r;
  }
  rampRate(t0, t1, r1) {
    if (!this.src) return;
    const r0 = this.rateAt(t0), pr = this.src.playbackRate;
    this.segs = this.segs.filter(s => s.t < t0);
    this.segs.push({ t: t0, r: r0 }, { t: t1, r: r1 });
    hold(pr, t0); pr.setValueAtTime(r0, t0); pr.linearRampToValueAtTime(r1, t1);
  }
  cutRateFuture(t) {
    if (!this.src) return;
    const r = this.rateAt(t);
    this.segs = this.segs.filter(s => s.t < t); this.segs.push({ t, r });
    hold(this.src.playbackRate, t);
  }
  // posição (segundos da faixa) no instante t do AudioContext
  pos(t) {
    const g = this.segs; if (!g.length) return this.offset;
    if (t <= g[0].t) return this.offset - (g[0].t - t) * g[0].r;
    let acc = this.offset;
    for (let i = 0; i < g.length; i++) {
      const a = g[i], b = g[i + 1];
      if (!b || t <= b.t) { const rt = this.rateAt(t); return acc + (a.r + rt) / 2 * (t - a.t); }
      acc += (a.r + b.r) / 2 * (b.t - a.t);
    }
    return acc;
  }
  // instante do AudioContext em que a faixa chega à posição p
  timeAt(p) {
    const g = this.segs; if (!g.length) return NaN;
    if (p <= this.offset) return g[0].t - (this.offset - p) / g[0].r;
    let acc = this.offset;
    for (let i = 0; i < g.length; i++) {
      const a = g[i], b = g[i + 1];
      const r1 = b ? b.r : a.r, T = b ? b.t - a.t : Infinity;
      const segLen = b ? (a.r + r1) / 2 * T : Infinity;
      if (p <= acc + segLen) {
        const need = p - acc, k = b ? (r1 - a.r) / T : 0;
        if (Math.abs(k) < 1e-9) return a.t + need / a.r;
        return a.t + (-a.r + Math.sqrt(Math.max(0, a.r * a.r + 2 * k * need))) / k;
      }
      acc += segLen;
    }
    return NaN;
  }
  stop(t) { if (this.src) { try { this.src.stop(t); } catch { } this.stopAt = t; } }
  level() {
    const a = new Uint8Array(this.meter.fftSize); this.meter.getByteTimeDomainData(a);
    let m = 0; for (const v of a) m = Math.max(m, Math.abs(v - 128)); return m / 128;
  }
}

export class Engine {
  constructor() {
    this.ctx = null; this.decks = []; this.active = 0; this.next = null; this.trans = null;
    this.intensity = 1; this.returnTempo = true; this.handlers = {}; this.lastTrans = null;
  }
  on(ev, fn) { (this.handlers[ev] ||= []).push(fn); }
  emit(ev, d) { (this.handlers[ev] || []).forEach(f => f(d)); }

  async init() {
    if (this.ctx) return;
    const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'playback' });
    this.master = c.createGain();
    this.comp = c.createDynamicsCompressor();
    Object.assign(this.comp, {});
    this.comp.threshold.value = -9; this.comp.knee.value = 6; this.comp.ratio.value = 10;
    this.comp.attack.value = 0.003; this.comp.release.value = 0.2;
    this.vol = c.createGain(); this.vol.gain.value = 0.9;
    this.analyser = c.createAnalyser(); this.analyser.fftSize = 2048;
    this.master.connect(this.comp).connect(this.vol).connect(this.analyser).connect(c.destination);
    this.reverb = c.createConvolver(); this.reverb.buffer = makeImpulse(c, 3.4);
    const rr = c.createGain(); rr.gain.value = 0.7; this.reverb.connect(rr).connect(this.master);
    this.decks = [new Deck(c, this.master, this.reverb, 'A'), new Deck(c, this.master, this.reverb, 'B')];
    this.timer = setInterval(() => this.update(), 100);
  }
  get now() { return this.ctx ? this.ctx.currentTime : 0; }
  get A() { return this.decks[this.active]; }
  get B() { return this.decks[1 - this.active]; }
  get playing() { return !!(this.ctx && this.ctx.state === 'running' && this.A && this.A.src); }
  async decode(blob) { return await this.ctx.decodeAudioData(await blob.arrayBuffer()); }
  setVolume(v) { if (this.vol) this.vol.gain.setTargetAtTime(v, this.now, 0.05); }

  async play() { if (this.ctx && this.ctx.state === 'suspended') await this.ctx.resume(); }
  async pause() { if (this.ctx && this.ctx.state === 'running') await this.ctx.suspend(); }

  playFirst(track, buffer, offset = 0) {
    const d = this.A, t = this.now + 0.08;
    this.decks.forEach(x => { x.unload(); x.reset(t); });
    this.next = null; this.trans = null;
    d.load(track, buffer);
    d.fader.gain.setValueAtTime(0, t); d.fader.gain.linearRampToValueAtTime(1, t + 0.3);
    d.start(t, offset, 1, this.intensity);
    this.bindEnd(d);
    this.emit('trackstart', { track, deck: d.name });
  }
  bindEnd(d) {
    const src = d.src;
    src.onended = () => {
      if (d.src !== src) return;
      if (this.decks[this.active] === d && !this.trans) { d.unload(); this.emit('ended', {}); }
    };
  }

  // define a próxima faixa e o plano; o compromisso no relógio de áudio acontece ~14 s antes
  setNext(track, buffer, plan) {
    if (this.trans) return false;
    this.next = { track, buffer, plan };
    return true;
  }
  clearNext() { if (!this.trans) this.next = null; }

  mixTime(plan) {
    const A = this.A, a = A.track.analysis;
    if (plan.quick) {
      const beat = 60 / (a.bpm * A.rateAt(this.now));
      const lead = plan.bars ? 1.0 : 2.3 * beat + 0.15;
      const p = A.pos(this.now + lead);
      let j = Math.ceil((p - a.firstDownbeat) / barLen(a) - 1e-6);
      return { T: A.timeAt(barTime(a, Math.max(0, j))), bar: j };
    }
    return { T: A.timeAt(barTime(a, plan.outBar)), bar: plan.outBar };
  }
  timeToMix() {
    if (!this.next || !this.A.src) return Infinity;
    if (this.trans) return this.trans.T - this.now;
    return this.mixTime(this.next.plan).T - this.now;
  }

  commit() {
    const nx = this.next, A = this.A, B = this.B, c = this.ctx;
    if (!nx || !A.src || this.trans) return;
    const a = A.track.analysis, b = nx.track.analysis, p = nx.plan;
    let { T } = this.mixTime(p);
    if (!isFinite(T) || T < this.now + 0.4) { p.quick = true; p.bars = p.syncable ? Math.min(p.bars || 4, 4) : 0; T = this.mixTime(p).T; }
    const rA = A.rateAt(T), bpmA = a.bpm * rA, bar = 240 / bpmA, beat = bar / 4;
    const cut = !p.bars || !p.syncable;
    const rateB = cut ? 1 : bpmA / b.bpm;
    B.reset(this.now); B.load(nx.track, nx.buffer);
    const offB = barTime(b, p.inBar);
    const N = cut ? 0 : p.bars, e = T + N * bar, h = T + (N / 2) * bar;
    const lowA = A.low.gain, lowB = B.low.gain;
    if (p.quick) { A.settle(this.now + 0.01); A.fx.forEach(f => { f.done = true; }); }

    switch (cut ? p.type === 'blend' || p.type === 'filter' ? 'echo' : p.type : p.type) {
      case 'blend': {
        B.fader.gain.setValueAtTime(0, T); B.fader.gain.linearRampToValueAtTime(0.85, T + (N / 4) * bar); B.fader.gain.linearRampToValueAtTime(1, h);
        lowB.setValueAtTime(KILL, T); lowB.setValueAtTime(KILL, h - 0.02); lowB.linearRampToValueAtTime(0, h + 0.02);
        lowA.setValueAtTime(0, h - 0.02); lowA.linearRampToValueAtTime(KILL, h + 0.02);
        B.high.gain.setValueAtTime(-12, T); B.high.gain.linearRampToValueAtTime(0, h);
        A.high.gain.setValueAtTime(0, h); A.high.gain.linearRampToValueAtTime(-12, Math.max(h, e - 2 * bar));
        A.hp.frequency.setValueAtTime(20, Math.max(h, e - Math.min(4, N / 2) * bar)); A.hp.frequency.exponentialRampToValueAtTime(450, e);
        A.fader.gain.setValueAtTime(1, e - (N / 4) * bar); A.fader.gain.linearRampToValueAtTime(0, e);
        if (this.intensity >= 2) this.echoTail(A, e - beat, e, beat * 0.75, 0.5);
        break;
      }
      case 'filter': {
        A.hp.frequency.setValueAtTime(20, T); A.hp.frequency.exponentialRampToValueAtTime(2200, e);
        A.fader.gain.setValueAtTime(1, e - 2 * bar); A.fader.gain.linearRampToValueAtTime(0, e);
        if (this.intensity >= 1) this.echoTail(A, e - beat, e, beat * 0.75, 0.45);
        B.lp.frequency.setValueAtTime(260, T); B.lp.frequency.setValueAtTime(260, e - 2 * bar); B.lp.frequency.exponentialRampToValueAtTime(20000, e);
        B.fader.gain.setValueAtTime(0, T); B.fader.gain.linearRampToValueAtTime(1, T + Math.min(2, N / 2) * bar);
        lowB.setValueAtTime(-10, T); lowB.setValueAtTime(-10, e - 0.02); lowB.linearRampToValueAtTime(0, e + 0.02);
        break;
      }
      case 'echo': {
        A.hp.frequency.setValueAtTime(20, T - bar); A.hp.frequency.exponentialRampToValueAtTime(500, T);
        this.echoTail(A, T - 2 * beat, T, beat * 0.75, 0.58);
        A.fader.gain.setValueAtTime(1, T - 0.012); A.fader.gain.linearRampToValueAtTime(0, T);
        break;
      }
      case 'wash': {
        A.revSend.gain.setValueAtTime(0, T - 2 * bar); A.revSend.gain.linearRampToValueAtTime(0.9, T); A.revSend.gain.setValueAtTime(0, T + 0.005);
        A.hp.frequency.setValueAtTime(20, T - 2 * bar); A.hp.frequency.exponentialRampToValueAtTime(900, T);
        A.fader.gain.setValueAtTime(1, T - 0.15); A.fader.gain.linearRampToValueAtTime(0, T);
        B.lp.frequency.setValueAtTime(500, T); B.lp.frequency.exponentialRampToValueAtTime(20000, T + 2 * bar);
        break;
      }
      case 'brake': {
        A.rampRate(T - 2 * beat, T, 0.03);
        A.fader.gain.setValueAtTime(1, T - 0.1); A.fader.gain.linearRampToValueAtTime(0, T);
        break;
      }
    }
    B.start(T, offB, rateB, this.intensity);
    B.fx.forEach(f => { if (barTime(b, f.bar - f.len) < offB + N * 240 / b.bpm + 0.5) f.done = true; });
    if (!cut && this.returnTempo && Math.abs(rateB - 1) > 0.001) B.rampRate(e, e + 16 * bar, 1);
    const end = cut ? T + 0.02 : e;
    this.bindEnd(B);
    this.trans = { plan: p, T, end, from: this.active, to: 1 - this.active, started: false, type: cut && (p.type === 'blend' || p.type === 'filter') ? 'echo' : p.type, rateB, bpmA };
    this.emit('committed', this.trans);
  }

  echoTail(D, t0, t1, delay, fb) {
    D.delay.delayTime.setValueAtTime(delay, t0 - 0.01);
    D.fb.gain.setValueAtTime(fb, t0 - 0.01);
    D.echoSend.gain.setValueAtTime(0, t0); D.echoSend.gain.linearRampToValueAtTime(1, t0 + 0.03);
    D.echoSend.gain.setValueAtTime(1, t1 - 0.005); D.echoSend.gain.linearRampToValueAtTime(0, t1);
  }

  // "Próxima": se a transição já começou, acelera; senão refaz como transição rápida
  canAccelerate() { return this.trans && this.now >= this.trans.T; }
  accelerate() {
    const tr = this.trans; if (!tr) return;
    const A = this.decks[tr.from], B = this.decks[tr.to], t = this.now + 0.02;
    const beat = 60 / tr.bpmA, fin = t + beat;
    A.holdAll(t); A.fader.gain.linearRampToValueAtTime(0, fin); A.stop(fin + 0.05);
    B.holdAll(t);
    for (const [p, v] of B.params()) if (p !== B.delay.delayTime && p !== B.fb.gain) p.linearRampToValueAtTime(v, fin);
    tr.end = fin;
  }
  cancelCommitted() {
    const tr = this.trans; if (!tr || this.now >= tr.T) return false;
    const A = this.decks[tr.from], B = this.decks[tr.to], t = this.now + 0.01;
    B.unload(); B.reset(t);
    A.holdAll(t);
    for (const [p, v] of A.params()) { p.cancelScheduledValues(t); p.setValueAtTime(v, t); }
    A.cutRateFuture(t);
    A.fx.forEach(f => { f.done = true; });
    this.trans = null;
    return true;
  }

  scheduleFx(D, until = Infinity) {
    if (!D.src || !D.track) return;
    const a = D.track.analysis, now = this.now;
    for (const f of D.fx) {
      if (f.done) continue;
      const t0 = D.timeAt(barTime(a, f.bar - f.len));
      if (!isFinite(t0) || t0 - now > 8) continue;
      f.done = true;
      const tEndFx = D.timeAt(barTime(a, f.type === 'verb' ? f.end : f.bar));
      if (t0 < now + 0.05 || tEndFx > until - 0.05) continue;
      const tDrop = D.timeAt(barTime(a, f.bar)), beat = (D.timeAt(barTime(a, f.bar + 1)) - tDrop) / 4;
      f.at = t0;
      if (f.type === 'riser') {
        D.hp.frequency.setValueAtTime(20, t0); D.hp.frequency.exponentialRampToValueAtTime(this.intensity >= 2 ? 900 : 550, tDrop - 0.01); D.hp.frequency.setValueAtTime(20, tDrop);
        D.delay.delayTime.setValueAtTime(beat / 2, t0); D.fb.gain.setValueAtTime(0.45, t0);
        D.echoSend.gain.setValueAtTime(0, tDrop - 4 * beat); D.echoSend.gain.linearRampToValueAtTime(0.45, tDrop - 0.02); D.echoSend.gain.setValueAtTime(0, tDrop);
        if (this.intensity >= 2) { D.low.gain.setValueAtTime(0, tDrop - beat - 0.01); D.low.gain.linearRampToValueAtTime(KILL, tDrop - beat); D.low.gain.setValueAtTime(KILL, tDrop - 0.01); D.low.gain.linearRampToValueAtTime(0, tDrop); }
      } else if (f.type === 'throw') {
        this.echoTail(D, tDrop - beat, tDrop, beat * 0.75, 0.55);
      } else if (f.type === 'verb') {
        const tEnd = D.timeAt(barTime(a, f.end));
        D.revSend.gain.setValueAtTime(0, tDrop); D.revSend.gain.linearRampToValueAtTime(0.28, tDrop + 4 * beat);
        D.revSend.gain.setValueAtTime(0.28, tEnd - 4 * beat); D.revSend.gain.linearRampToValueAtTime(0, tEnd);
      }
      this.emit('fx', { deck: D.name, ...f });
    }
  }

  update() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.now;
    const tr = this.trans;
    this.scheduleFx(this.A, tr ? tr.T : Infinity);
    if (tr) this.scheduleFx(this.decks[tr.to]);
    if (!tr) {
      if (this.next && this.A.src) {
        const tt = this.timeToMix();
        if (tt < 14) this.commit();
      }
    } else {
      if (!tr.started && now >= tr.T) { tr.started = true; this.emit('transitionstart', tr); }
      if (now >= tr.end) {
        const prev = this.decks[tr.from];
        const prevTrack = prev.track, prevPos = prev.pos(tr.T);
        prev.stop(now + 0.1);
        this.active = tr.to;
        this.trans = null; this.next = null;
        this.lastTrans = { type: tr.type, at: now };
        setTimeout(() => { if (this.decks[1 - this.active] === prev && !this.trans) prev.unload(); }, 6000);
        this.emit('trackchange', { prev: prevTrack, prevPos, track: this.A.track, type: tr.type });
      }
    }
  }

  snapshot() {
    const now = this.now;
    return {
      now, active: this.active, trans: this.trans, next: this.next,
      decks: this.decks.map(d => ({
        name: d.name, track: d.track, pos: d.src || d.track ? (d.segs.length ? d.pos(now) : null) : null,
        rate: d.rateAt(now), live: !!d.src && (!d.segs.length || now >= d.segs[0].t) && now < d.stopAt, level: d.src ? d.level() : 0,
        fx: d.fx, startT: d.segs.length ? d.segs[0].t : null,
      })),
    };
  }
}
