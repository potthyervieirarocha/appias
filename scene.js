/* PresenterPro · cenas proféticas geradas em código, contextualizadas pela pregação */
"use strict";
const Scene = (()=>{
/* ---------- ruído ---------- */
function hash(x, y, s){ let h = (x*374761393 + y*668265263 + s*1442695041) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function vnoise(x, y, s){ const xi = Math.floor(x), yi = Math.floor(y), xf = x-xi, yf = y-yi; const u = xf*xf*(3-2*xf), v = yf*yf*(3-2*yf);
  const a = hash(xi,yi,s), b = hash(xi+1,yi,s), c = hash(xi,yi+1,s), d = hash(xi+1,yi+1,s); return a + (b-a)*u + (c-a)*v + (a-b-c+d)*u*v; }
function fbm(x, y, s, oct=6){ let v = 0, amp = .5, f = 1; for(let i=0;i<oct;i++){ v += amp*vnoise(x*f, y*f, s+i*17); f *= 2.03; amp *= .5; } return v; }
const hex = h => { h = String(h||"#000").replace("#",""); if(h.length===3) h = h.split("").map(c=>c+c).join(""); return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)||0); };
const mix = (a, b, t) => a.map((v,i)=>v+(b[i]-v)*t);
const rgba = (c, a=1) => `rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const clamp = (v, a=0, b=1) => Math.max(a, Math.min(b, v));

/* ---------- parâmetros ---------- */
const BRAND = { navy:"#061837", blue:"#3B85F7", light:"#7BDCFB", orange:"#E9552A", graphite:"#222327" };
const PRESET = {
  gloria:{skyTop:"#030C1E", skyMid:"#0B2A5C", horizon:"#C77A2E", glow:"#FFE2A8", shadow:"#061837"},
  fogo:{skyTop:"#05091A", skyMid:"#2A0F14", horizon:"#E9552A", glow:"#FFC27A", shadow:"#100810"},
  esperanca:{skyTop:"#061837", skyMid:"#1E4E9A", horizon:"#7BDCFB", glow:"#FFF1D6", shadow:"#061837"},
  tempestade:{skyTop:"#020611", skyMid:"#0D1E36", horizon:"#3B5F8F", glow:"#CFE6FF", shadow:"#020611"},
  aurora:{skyTop:"#061837", skyMid:"#3B2A6B", horizon:"#E9906A", glow:"#FFE7C2", shadow:"#0A1430"}
};
function heuristic(m){
  const t = Bible.norm2([m.title, m.baseText, plainText(m.proposition), ...m.topics.map(x=>x.title)].join(" "));
  const has = (...w) => w.some(x=>new RegExp("(^|[^a-z])"+x+"([^a-z]|$)").test(t));
  if(has("tabernaculo","tenda","deserto","exodo","moises","arca","sacerdote","sacerdocio")) return {terrain:"deserto", focal:"coluna", structure:"tenda", particles:"poeira", clouds:.75, palette:PRESET.gloria, titleTone:"ouro"};
  if(has("cruz","sangue","calvario","redencao","cordeiro","pascoa","golgota")) return {terrain:"montanhas", focal:"raios", structure:"cruz_madeira", particles:"poeira", clouds:.7, palette:PRESET.aurora, titleTone:"ouro"};
  if(has("fogo","avivamento","pentecostes","espirito","chama","chamas","brasa","brasas","altar")) return {terrain:"montanhas", focal:"fogo", structure:"altar", particles:"brasas", clouds:.6, palette:PRESET.fogo, titleTone:"ouro"};
  if(has("mar","tempestade","jonas","barco","pedro","aguas","agua","vento")) return {terrain:"mar", focal:"raios", structure:"nenhuma", particles:"chuva", clouds:.85, palette:PRESET.tempestade, titleTone:"prata"};
  if(has("muralha","muralhas","muro","muros","neemias","jerico","cidade","jerusalem")) return {terrain:"cidade", focal:"raios", structure:"muralha", particles:"poeira", clouds:.6, palette:PRESET.gloria, titleTone:"ouro"};
  if(has("chamado","trono","isaias","visao","gloria","santo")) return {terrain:"montanhas", focal:"porta", structure:"nenhuma", particles:"estrelas", clouds:.7, palette:PRESET.esperanca, titleTone:"prata"};
  return {terrain:"montanhas", focal:"raios", structure:"nenhuma", particles:"poeira", clouds:.65, palette:PRESET.esperanca, titleTone:"prata"};
}
async function contextualize(m){
  const base = {title:m.title, coverTitle: coverTitle(m.title)};
  if(!Caps.ai) return Object.assign(heuristic(m), base, {prompt:""});
  try{
    const d = await ask(`Você é diretor de arte de cenas bíblicas cinematográficas para o telão de uma igreja. Analise a pregação e escolha os parâmetros de um fundo PROFÉTICO e CONTEXTUALIZADO ao tema, título e texto-base. O fundo é desenhado por um renderizador procedural com estas opções:
- terrain: deserto | montanhas | mar | cidade | campo
- focal (manifestação de luz): coluna (coluna de nuvem luminosa) | raios (feixes do céu) | cruz (cruz de luz no horizonte) | fogo (coluna de fogo/brasas) | porta (abertura luminosa no céu) | aurora (faixa de luz no horizonte)
- structure (silhueta no ponto focal): tenda (Tabernáculo) | cruz_madeira | altar | muralha | nenhuma
- particles: poeira | brasas | chuva | estrelas | nenhuma
- clouds: 0 a 1 (densidade)
- palette: skyTop, skyMid, horizon, glow, shadow (hex). Combine a luz da cena com a identidade visual do pregador: sombras em azul-marinho (#061837), azuis (#3B85F7, #7BDCFB) e laranja (#E9552A) só como brilho pontual. Luz quente (ouro/âmbar) é bem-vinda quando o tema pede glória ou presença.
- titleTone: ouro | prata
- coverTitle: título da capa em MAIÚSCULAS, fiel ao título da mensagem; pode encurtar só se passar de 6 palavras, sem perder o sentido.
Regras: coerência bíblica e histórica; nada de símbolos alheios ao relato, anjos decorativos ou representação humana de Deus; atmosfera de reverência, presença e esperança, nunca terror.
Escreva também "prompt": um prompt cinematográfico completo em português (8 a 14 parágrafos) para um gerador de imagens produzir a versão fotorrealista desta cena no formato 16:9 e ultra-wide 3480×1080 (29:9), com: conceito, ponto focal, cenário, composição em três níveis de leitura, iluminação volumétrica, tipografia do título com acabamento ${"{titleTone}"} e a assinatura exata "Pr. Potthyer Vieira | @potthyervieira", atmosfera profética e requisitos finais de verificação.
Responda SOMENTE com JSON: {"terrain":"","focal":"","structure":"","particles":"","clouds":0.7,"palette":{"skyTop":"","skyMid":"","horizon":"","glow":"","shadow":""},"titleTone":"","coverTitle":"","prompt":""}
PREGAÇÃO:
Título: ${m.title}
Texto-base: ${m.baseText} ${m.baseTextBody ? "— " + m.baseTextBody.slice(0,500) : ""}
Ideia central: ${plainText(m.proposition)}
Tópicos: ${m.topics.map(t=>t.title).join("; ")}`, {json:true, tier:"default"});
    const h = heuristic(m);
    const pick = (v, list, def) => list.includes(v) ? v : def;
    return {
      terrain: pick(d.terrain, ["deserto","montanhas","mar","cidade","campo"], h.terrain),
      focal: pick(d.focal, ["coluna","raios","cruz","fogo","porta","aurora"], h.focal),
      structure: pick(d.structure, ["tenda","cruz_madeira","altar","muralha","nenhuma"], h.structure),
      particles: pick(d.particles, ["poeira","brasas","chuva","estrelas","nenhuma"], h.particles),
      clouds: clamp(+d.clouds || h.clouds, .2, 1),
      palette: Object.assign({}, h.palette, Object.fromEntries(Object.entries(d.palette||{}).filter(([k,v])=>/^#?[0-9a-f]{6}$/i.test(String(v))))),
      titleTone: d.titleTone==="prata" ? "prata" : "ouro",
      coverTitle: (d.coverTitle || base.coverTitle).toUpperCase().slice(0,40),
      title: m.title, prompt: String(d.prompt||"")
    };
  }catch(e){ return Object.assign(heuristic(m), base, {prompt:""}); }
}
function coverTitle(t){ const w = String(t||"").toUpperCase().replace(/[.!]+$/,"").split(/\s+/); return w.length <= 7 ? w.join(" ") : w.slice(0,6).join(" "); }

/* ---------- renderização ---------- */
function render(p, W=1920, H=1080, seed=7){
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  const P = Object.assign({}, PRESET.gloria, p.palette||{});
  const sk = [hex(P.skyTop), hex(P.skyMid), hex(P.horizon)], glow = hex(P.glow), shadow = hex(P.shadow);
  const hy = H * (p.terrain==="mar" ? .62 : .66);           // linha do horizonte
  const fx = W * .5, fy = hy - H*.02;                         // ponto focal
  const unit = Math.min(W, H*16/9) / 1920;                    // escala relativa
  /* céu */
  let g = ctx.createLinearGradient(0,0,0,hy);
  g.addColorStop(0, rgba(sk[0])); g.addColorStop(.55, rgba(sk[1])); g.addColorStop(1, rgba(mix(sk[2], glow, .25)));
  ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  /* brilho principal */
  const glowR = H * (p.focal==="aurora" ? .9 : .75);
  g = ctx.createRadialGradient(fx, fy, 0, fx, fy, glowR);
  g.addColorStop(0, rgba(glow,.85)); g.addColorStop(.16, rgba(mix(glow, sk[2], .3),.42)); g.addColorStop(.5, rgba(sk[2],.18)); g.addColorStop(1, rgba(sk[2],0));
  ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = g; ctx.fillRect(0,0,W,H); ctx.globalCompositeOperation = "source-over";
  /* estrelas */
  if(p.particles==="estrelas"){ for(let i=0;i<260;i++){ const x = hash(i,1,seed)*W, y = hash(i,2,seed)*hy*.7, r = (hash(i,3,seed)**3)*1.8*unit+.3; ctx.fillStyle = rgba([255,255,255], .25+hash(i,4,seed)*.6); ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); } }
  /* nuvens volumétricas (buffer reduzido) */
  const cw = Math.round(W/4), ch = Math.round(hy/4) + 2, buf = document.createElement("canvas"); buf.width = cw; buf.height = ch;
  const bctx = buf.getContext("2d"), img = bctx.createImageData(cw, ch), dd = img.data;
  const dens = p.clouds ?? .7, scx = 3.2/cw, scy = 5.5/ch, ffx = fx/4, ffy = fy/4;
  for(let y=0;y<ch;y++) for(let x=0;x<cw;x++){
    let n = fbm(x*scx*1.6, y*scy, seed, 6);
    const yy = y/ch;
    let col = 0;
    if(p.focal==="coluna"){ const spread = .05 + (1-yy)*.35, dx = (x/cw - .5)/spread; col = Math.exp(-dx*dx) * (yy>.08 ? 1 : yy/.08); n += col*.45*(.7+.3*fbm(x*scx*4, y*scy*3, seed+5, 3)); }
    const t = clamp((n - (1-dens)*.5 - .2) * 3.4) * (0.45 + .55*(1-Math.abs(yy-.5)));
    if(t <= 0.002){ dd[(y*cw+x)*4+3] = 0; continue; }
    const ddx = (x-ffx)/cw, ddy = (y-ffy)/ch, dist = Math.sqrt(ddx*ddx*1.2 + ddy*ddy*2.2);
    const lit = Math.exp(-dist*dist*7) + col*.9;
    const nTo = fbm((x - ddx*6)*scx*1.6, (y - ddy*6)*scy, seed, 4);
    const rim = clamp((n - nTo) * 6) * Math.exp(-dist*2.2);
    let cc = mix(mix(shadow, sk[1], .35 + yy*.3), mix(glow, sk[2], .25), clamp(lit*.95));
    cc = mix(cc, [255,250,235], clamp(rim*.8 + col*lit*.5));
    const i = (y*cw+x)*4; dd[i] = cc[0]; dd[i+1] = cc[1]; dd[i+2] = cc[2]; dd[i+3] = Math.round(clamp(t*1.05 + col*.25)*245);
  }
  bctx.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
  ctx.drawImage(buf, 0, 0, cw, ch, 0, 0, W, hy + 8);
  /* feixes volumétricos */
  const rays = p.focal==="raios" || p.focal==="porta" || p.focal==="coluna" || p.focal==="cruz";
  if(rays){
    const q = 6, rc = document.createElement("canvas"); rc.width = Math.ceil(W/q); rc.height = Math.ceil(H/q); const r2 = rc.getContext("2d");
    const ox = fx/q, oy = (p.focal==="raios" ? -H*.12 : p.focal==="porta" ? hy*.38 : fy)/q;
    r2.globalCompositeOperation = "lighter";
    for(let i=0;i<22;i++){
      const a = (p.focal==="raios" ? Math.PI/2 : -Math.PI/2) + (hash(i,9,seed)-.5)*(p.focal==="raios" ? 1.5 : 2.4);
      const len = H/q * (1.1 + hash(i,10,seed)), w = (2 + hash(i,11,seed)*7);
      const ex = ox + Math.cos(a)*len, ey = oy + Math.sin(a)*len, nx = -Math.sin(a), ny = Math.cos(a);
      const gr = r2.createLinearGradient(ox, oy, ex, ey); const ka = p.focal==="raios" ? .4 : 1; gr.addColorStop(0, rgba(glow, (.08 + hash(i,12,seed)*.09)*ka)); gr.addColorStop(.6, rgba(glow, .035*ka)); gr.addColorStop(1, rgba(glow, 0));
      r2.fillStyle = gr; r2.beginPath(); r2.moveTo(ox - nx*1.5, oy - ny*1.5); r2.lineTo(ex + nx*w*5, ey + ny*w*5); r2.lineTo(ex - nx*w*5, ey - ny*w*5); r2.lineTo(ox + nx*1.5, oy + ny*1.5); r2.closePath(); r2.fill();
    }
    ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.imageSmoothingQuality = "high"; ctx.drawImage(rc, 0, 0, W, H); ctx.restore();
  }
  /* manifestações específicas */
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  if(p.focal==="porta"){ const pw = 90*unit, ph = 260*unit, px = fx, py = hy*.38; const gr = ctx.createRadialGradient(px, py, 0, px, py, ph*1.4); gr.addColorStop(0, rgba([255,255,255], .9)); gr.addColorStop(.3, rgba(glow,.5)); gr.addColorStop(1, rgba(glow,0)); ctx.fillStyle = gr; ctx.fillRect(px-ph*1.5, py-ph*1.5, ph*3, ph*3); ctx.fillStyle = rgba([255,252,240], .85); ctx.beginPath(); ctx.moveTo(px-pw/2, py+ph/2); ctx.lineTo(px-pw/2, py-ph/2+pw/2); ctx.arc(px, py-ph/2+pw/2, pw/2, Math.PI, 0); ctx.lineTo(px+pw/2, py+ph/2); ctx.closePath(); ctx.shadowColor = rgba(glow,1); ctx.shadowBlur = 60*unit; ctx.fill(); }
  if(p.focal==="cruz"){ const cx = fx, cy = hy - 150*unit, s = 1*unit; ctx.shadowColor = rgba(glow,1); ctx.shadowBlur = 80*unit; ctx.fillStyle = rgba([255,250,235], .95); ctx.fillRect(cx-9*s, cy-150*s, 18*s, 300*s); ctx.fillRect(cx-70*s, cy-90*s, 140*s, 18*s); }
  if(p.focal==="aurora"){ const gr = ctx.createLinearGradient(0, hy-H*.12, 0, hy+10); gr.addColorStop(0, rgba(glow,0)); gr.addColorStop(.8, rgba(glow,.55)); gr.addColorStop(1, rgba([255,255,255],.7)); ctx.fillStyle = gr; ctx.fillRect(0, hy-H*.12, W, H*.12+10); }
  if(p.focal==="fogo"){ for(let i=0;i<5;i++){ const r = (200 - i*30)*unit, gr = ctx.createRadialGradient(fx, hy - r*.3, 0, fx, hy - r*.3, r*1.6); gr.addColorStop(0, rgba([255,240,200], .5)); gr.addColorStop(.4, rgba(hex(BRAND.orange), .35)); gr.addColorStop(1, rgba([120,20,0], 0)); ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(fx, hy - r*.6, r*.55, r*1.5, 0, 0, 7); ctx.fill(); } }
  ctx.restore();
  /* montanhas ao fundo (perspectiva atmosférica) */
  const ridge = (layer, base, amp, freq, color) => { ctx.beginPath(); ctx.moveTo(0, H); for(let x=0;x<=W;x+=4){ const n = fbm(x/W*freq, layer*3.1, seed+layer, 5); const valley = 1 - Math.exp(-Math.pow((x-fx)/(W*.16),2))*.8; ctx.lineTo(x, base - n*amp*valley); } ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = color; ctx.fill(); };
  const haze = mix(sk[2], sk[1], .45);
  ridge(1, hy + 4, H*.16, 3.2, rgba(mix(haze, shadow, .35), .85));
  ridge(2, hy + 8, H*.11, 5.5, rgba(mix(haze, shadow, .6), .95));
  if(p.terrain==="montanhas") ridge(3, hy + 14, H*.2, 2.4, rgba(mix(shadow, [0,0,0], .2), 1));
  /* luz que contorna o horizonte */
  ctx.save(); ctx.globalCompositeOperation = "lighter"; g = ctx.createRadialGradient(fx, hy, 0, fx, hy, W*.35); g.addColorStop(0, rgba(glow,.45)); g.addColorStop(1, rgba(glow,0)); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(fx, hy, W*.36, H*.08, 0, 0, 7); ctx.fill(); ctx.restore();
  /* terreno */
  const groundTop = hy + 10;
  if(p.terrain==="mar"){
    g = ctx.createLinearGradient(0, hy, 0, H); g.addColorStop(0, rgba(mix(sk[2], shadow, .5))); g.addColorStop(1, rgba(shadow)); ctx.fillStyle = g; ctx.fillRect(0, hy, W, H-hy);
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    for(let i=0;i<180;i++){ const yy = hy + (H-hy)*Math.pow(hash(i,21,seed), 1.6), wdt = (40 + 400*hash(i,22,seed))*(1+(yy-hy)/(H-hy)) * unit, xx = fx + (hash(i,23,seed)-.5)*W*.5*((yy-hy)/(H-hy)+.15); ctx.fillStyle = rgba(glow, .05 + .2*(1-(yy-hy)/(H-hy))); ctx.fillRect(xx - wdt/2, yy, wdt, 2*unit + (yy-hy)/(H-hy)*4*unit); }
    ctx.restore();
  } else {
    const gc = p.terrain==="deserto" ? [120,72,38] : p.terrain==="campo" ? [28,46,40] : [24,30,44];
    g = ctx.createLinearGradient(0, groundTop, 0, H); g.addColorStop(0, rgba(mix(gc, glow, .25))); g.addColorStop(.35, rgba(mix(gc, shadow, .3))); g.addColorStop(1, rgba(mix(gc, shadow, .8)));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, H); for(let x=0;x<=W;x+=6) ctx.lineTo(x, groundTop + Math.sin(x/W*6+seed)*4*unit + fbm(x/W*4, 9, seed, 3)*14*unit); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    if(p.terrain==="deserto"){ // dunas com luz rasante
      for(let k=0;k<4;k++){ const by = groundTop + (H-groundTop)*(.18 + k*.22); ctx.beginPath(); ctx.moveTo(0, H); for(let x=0;x<=W;x+=6) ctx.lineTo(x, by + Math.sin(x/W*(3+k)+k*1.7+seed)*22*unit*(1+k*.5) + fbm(x/W*6, k, seed, 3)*20*unit); ctx.lineTo(W, H); ctx.closePath();
        const dg = ctx.createLinearGradient(0, by-30*unit, 0, H); dg.addColorStop(0, rgba(mix([186,120,62], glow, .35), .9)); dg.addColorStop(.12, rgba(mix([120,70,36], shadow, .25+k*.12), .95)); dg.addColorStop(1, rgba(mix([60,34,20], shadow, .7), 1)); ctx.fillStyle = dg; ctx.fill(); }
    }
    if(p.terrain==="cidade"){ ctx.fillStyle = rgba(mix(shadow,[0,0,0],.3)); let x = W*.12; while(x < W*.88){ const bw = (26 + 60*hash(x|0,31,seed))*unit, bh = (24 + 90*hash(x|0,32,seed)*(1 - Math.abs(x-fx)/W))*unit; ctx.fillRect(x, hy - bh + 12*unit, bw, bh); if(hash(x|0,33,seed) > .78){ ctx.beginPath(); ctx.arc(x + bw/2, hy - bh + 12*unit, bw*.38, Math.PI, 0); ctx.fill(); } for(let w=0; w<3; w++) if(hash(x|0,40+w,seed) > .6){ ctx.fillStyle = rgba(glow,.7); ctx.fillRect(x + bw*(.2+w*.25), hy - bh*.6 + w*8*unit, 4*unit, 6*unit); ctx.fillStyle = rgba(mix(shadow,[0,0,0],.3)); } x += bw + 4*unit; } }
  }
  /* caminho de luz no chão até o observador */
  if(p.terrain!=="mar"){ ctx.save(); ctx.globalCompositeOperation = "lighter"; const lg = ctx.createRadialGradient(fx, groundTop, 0, fx, groundTop, (H-groundTop)*1.3); lg.addColorStop(0, rgba(glow,.38)); lg.addColorStop(.35, rgba(glow,.14)); lg.addColorStop(1, rgba(glow,0)); ctx.fillStyle = lg; ctx.beginPath(); ctx.ellipse(fx, groundTop, W*.42, (H-groundTop)*1.05, 0, 0, Math.PI); ctx.fill();
    for(let i=0;i<160;i++){ const yy = groundTop + (H-groundTop)*Math.pow(hash(i,81,seed),1.3), k = (yy-groundTop)/(H-groundTop), xx = fx + (hash(i,82,seed)-.5)*W*(.15+k*.9), wd = (30+hash(i,83,seed)*180)*unit*(1+k*2); ctx.fillStyle = rgba(glow, .025 + .05*(1-k)); ctx.fillRect(xx-wd/2, yy, wd, (1+k*3)*unit); }
    ctx.restore(); }
  /* estrutura no ponto focal */
  const S = unit, gy = groundTop + 30*S;
  ctx.save();
  const sil = rgba(mix(shadow, [0,0,0], .35));
  const rim = (fn) => { ctx.save(); ctx.shadowColor = rgba(glow, .9); ctx.shadowBlur = 18*S; fn(); ctx.restore(); };
  if(p.structure==="tenda"){
    // pátio de linho, colunas e a tenda retangular
    const T = 1.7, cw2 = 520*S*T, cd = 90*S*T, x0 = fx - cw2/2, y0 = gy + 30*S;
    const U = S*T;
    rim(()=>{ ctx.fillStyle = rgba(mix([92,62,46], shadow, .2)); ctx.fillRect(fx + 20*U, y0 - 96*U, 150*U, 70*U); ctx.fillStyle = rgba(mix([60,40,32], shadow, .3)); ctx.beginPath(); ctx.moveTo(fx + 14*U, y0 - 96*U); ctx.lineTo(fx + 176*U, y0 - 96*U); ctx.lineTo(fx + 166*U, y0 - 110*U); ctx.lineTo(fx + 24*U, y0 - 110*U); ctx.closePath(); ctx.fill(); });
    ctx.fillStyle = rgba(mix([235,225,205], glow, .35), .97); ctx.fillRect(x0, y0 - 26*U, cw2, 26*U);
    ctx.fillStyle = rgba(mix([235,225,205], shadow, .3), .9); ctx.fillRect(x0, y0 - 27*U, cw2, 2*U);
    for(let i=0;i<=24;i++){ ctx.fillStyle = rgba(mix([110,74,46], shadow, .35)); ctx.fillRect(x0 + i*cw2/24 - 1.5*U, y0 - 30*U, 3*U, 30*U); }
    const gx = fx - 120*U; [["#2E3C8F",0],["#5E2A72",22],["#8F1F2B",44],["#E8E0CC",66]].forEach(([c,o])=>{ ctx.fillStyle = c; ctx.fillRect(gx+o*U, y0 - 26*U, 22*U, 26*U); });
    ctx.save(); ctx.globalCompositeOperation = "lighter"; const ag = ctx.createRadialGradient(fx - 50*U, y0 - 34*U, 0, fx - 50*U, y0 - 34*U, 30*U); ag.addColorStop(0, rgba([255,170,90], .95)); ag.addColorStop(1, rgba([255,80,20], 0)); ctx.fillStyle = ag; ctx.fillRect(fx-90*U, y0-70*U, 80*U, 80*U); ctx.restore();
    ctx.fillStyle = rgba(mix([110,74,46], shadow, .2)); ctx.fillRect(fx - 62*U, y0 - 40*U, 24*U, 14*U);
  }
  if(p.structure==="cruz_madeira"){ const cx = fx, cy = gy - 10*S; ctx.fillStyle = sil; ctx.beginPath(); ctx.ellipse(cx, cy + 40*S, 260*S, 60*S, 0, Math.PI, 0); ctx.fill(); rim(()=>{ ctx.fillStyle = sil; ctx.fillRect(cx - 10*S, cy - 260*S, 20*S, 270*S); ctx.fillRect(cx - 80*S, cy - 200*S, 160*S, 18*S); }); }
  if(p.structure==="altar"){ const ax = fx, ay = gy; rim(()=>{ ctx.fillStyle = sil; for(let r=0;r<4;r++) for(let k=0;k<5-r;k++) ctx.fillRect(ax - (5-r)*22*S + k*44*S + r*0, ay - (r+1)*22*S, 42*S, 21*S); }); ctx.globalCompositeOperation = "lighter"; for(let i=0;i<4;i++){ const fg = ctx.createRadialGradient(ax, ay - 110*S, 0, ax, ay - 110*S, (110 - i*20)*S); fg.addColorStop(0, rgba([255,235,190], .6)); fg.addColorStop(.5, rgba(hex(BRAND.orange), .4)); fg.addColorStop(1, rgba([90,10,0], 0)); ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(ax, ay - 120*S, 50*S, 110*S, 0, 0, 7); ctx.fill(); } }
  if(p.structure==="muralha"){ rim(()=>{ ctx.fillStyle = sil; ctx.fillRect(fx - 420*S, gy - 70*S, 840*S, 70*S); for(let i=0;i<21;i++) ctx.fillRect(fx - 420*S + i*40*S, gy - 86*S, 22*S, 16*S); ctx.fillRect(fx - 60*S, gy - 140*S, 120*S, 140*S); }); ctx.fillStyle = rgba(glow,.9); ctx.beginPath(); ctx.moveTo(fx-26*S, gy); ctx.lineTo(fx-26*S, gy-60*S); ctx.arc(fx, gy-60*S, 26*S, Math.PI, 0); ctx.lineTo(fx+26*S, gy); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  /* partículas */
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  if(p.particles==="poeira") for(let i=0;i<700;i++){ const x = hash(i,51,seed)*W, y = hy*.5 + hash(i,52,seed)*(H-hy*.5), d = Math.hypot((x-fx)/W, (y-fy)/H); ctx.fillStyle = rgba(glow, clamp(.55 - d*1.2)*hash(i,53,seed)); ctx.fillRect(x, y, 1.6*unit, 1.6*unit); }
  if(p.particles==="brasas") for(let i=0;i<260;i++){ const x = fx + (hash(i,61,seed)-.5)*W*.5, y = hy - hash(i,62,seed)*H*.6, r = (1+hash(i,63,seed)*2.4)*unit; ctx.fillStyle = rgba(mix(hex(BRAND.orange),[255,220,150],hash(i,64,seed)), .5 + .5*hash(i,65,seed)); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  if(p.particles==="chuva"){ ctx.strokeStyle = rgba([200,220,255], .12); ctx.lineWidth = 1.2*unit; for(let i=0;i<600;i++){ const x = hash(i,71,seed)*W*1.2, y = hash(i,72,seed)*H; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14*unit, y + 40*unit); ctx.stroke(); } }
  ctx.restore();
  /* gradação final: vinheta, contraste e grão */
  g = ctx.createRadialGradient(W/2, H*.55, Math.min(W,H)*.35, W/2, H*.55, Math.max(W,H)*.75); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, rgba(mix(shadow,[0,0,0],.4), .75)); ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  const top = ctx.createLinearGradient(0,0,0,H*.35); top.addColorStop(0, rgba(shadow,.55)); top.addColorStop(1, rgba(shadow,0)); ctx.fillStyle = top; ctx.fillRect(0,0,W,H*.35);
  const gi = ctx.getImageData(0,0,W,H), gd = gi.data;
  for(let i=0;i<gd.length;i+=4){ const n = (hash(i>>2, 99, seed)-.5)*9; gd[i] = clamp(gd[i]+n,0,255); gd[i+1] = clamp(gd[i+1]+n,0,255); gd[i+2] = clamp(gd[i+2]+n,0,255); }
  ctx.putImageData(gi, 0, 0);
  return c;
}

/* gera, guarda e aplica a cena a uma mensagem */
async function build(m, opts={}){
  const p = opts.reuse && m.scene && m.scene.params ? m.scene.params : await contextualize(m);
  const seed = opts.seed || (m.scene && m.scene.seed && opts.reuse ? m.scene.seed : 1 + Math.floor(Math.random()*9999));
  await new Promise(r=>setTimeout(r, 20));
  const c169 = render(p, 1600, 900, seed);
  const id = uid("img"); S.imgs[id] = c169.toDataURL("image/jpeg", .8); try{ localStorage.setItem("pp.img."+id, S.imgs[id]); }catch(e){} save("img", id);
  let idU = "";
  if(m.format==="29:9"){ const cu = render(p, 2320, 720, seed); idU = uid("img"); S.imgs[idU] = cu.toDataURL("image/jpeg", .78); try{ localStorage.setItem("pp.img."+idU, S.imgs[idU]); }catch(e){} save("img", idU); }
  m.scene = {params:{terrain:p.terrain, focal:p.focal, structure:p.structure, particles:p.particles, clouds:p.clouds, palette:p.palette, titleTone:p.titleTone, coverTitle:p.coverTitle}, prompt:p.prompt||"", seed, img:id, imgU:idU, at:Date.now()};
  return m.scene;
}
return {render, build, contextualize, heuristic, coverTitle, BRAND};
})();
