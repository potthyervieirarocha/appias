/* PresenterPro · slides, Palco, Telão, retorno, faixa e exportações */
"use strict";
const ARTIFACT_URL = window.PP_SITE ? location.origin + location.pathname : "https://claude.ai/artifact/Ffmqj17D4g8hwTGPNUJ447";
const Present = (()=>{
const THEMES = {
  navy:{name:"Azul-marinho Potthyer", stops:["#0B2A5C","#061837","#030C1E"], angle:160, ink:"#FFFFFF", accent:"#7BDCFB", rule:"#E9552A", font:"Sora"},
  aurora:{name:"Brilho azul", stops:["#030C1E","#0B2A5C","#1F5FC8"], angle:135, ink:"#FFFFFF", accent:"#7BDCFB", rule:"#E9552A", font:"Sora"},
  branco:{name:"Branco institucional", stops:["#FFFFFF","#F3F6FB"], angle:180, ink:"#061837", accent:"#3B85F7", rule:"#E9552A", font:"Sora"},
  grafite:{name:"Grafite", stops:["#2C2D33","#222327","#17181B"], angle:160, ink:"#FFFFFF", accent:"#7BDCFB", rule:"#E9552A", font:"Sora"},
  preto:{name:"Preto total", stops:["#000000","#000000"], angle:180, ink:"#FFFFFF", accent:"#3B85F7", rule:"#E9552A", font:"Sora"},
  marfim:{name:"Marfim clássico", stops:["#FAF7F1","#F4F0E8","#E8E0CF"], angle:160, ink:"#061837", accent:"#2F6FD6", rule:"#E9552A", font:"Sora"}
};
const PRESETS = {
  amanhecer:{name:"Amanhecer", stops:["#2B1E3F","#A35A48","#F0BC86"], angle:170, ink:"#FFFFFF"},
  noite:{name:"Noite", stops:["#020611","#0E1E3A","#1D3557"], angle:180, ink:"#F4F0E8"},
  ouro:{name:"Ouro", stops:["#2E210E","#7A5C2B","#D1A35C"], angle:135, ink:"#FFFFFF"},
  bruma:{name:"Bruma", stops:["#C9D3DD","#E8EDF2","#F7F9FB"], angle:180, ink:"#061837"},
  oceano:{name:"Oceano", stops:["#04293A","#064663","#0E7490"], angle:160, ink:"#FFFFFF"},
  floresta:{name:"Floresta", stops:["#0F2A1D","#1E4D35","#3C6E47"], angle:160, ink:"#FFFFFF"},
  pedra:{name:"Pedra", stops:["#2A2A2A","#4A4A4A","#6B6B6B"], angle:150, ink:"#FFFFFF"},
  brasa:{name:"Brasa", stops:["#1A0505","#5C1A10","#B5451B"], angle:160, ink:"#FFFFFF"}
};
const FORMATS = [["16:9","16:9 · telão e TV"],["29:9","Telão projetado 3480×1080 (29:9)"],["4:3","4:3 · projetor antigo"],["9:16","9:16 · vertical e celular"],["Auto","Automático · ajusta sozinho à tela, como página web"]];
const RCLS = {"16:9":"r169","4:3":"r43","9:16":"r916","29:9":"rultra"};
const FONTS = {Sora:'"Sora",sans-serif', Serif:'"Source Serif 4",Georgia,serif', Sans:'"Source Sans 3",sans-serif', Playfair:'"Playfair Display",serif', Montserrat:'"Montserrat",sans-serif'};
const TYPES = [["cover","Capa profética"],["opener","Abertura de tópico"],["sub","Subtópico"],["title","Título"],["text","Tópico e texto"],["verse","Versículo"],["key","Frase-chave"],["question","Pergunta"],["image","Imagem"]];

/* ---------- modelos de slide: os 21 estilos de apostila (00 Atlas Vivo … 20 Pixel Gótico) ----------
   Cada modelo tem duas páginas: A = "respiro" (capa, abertura de tópico, subtópico, frase, pergunta) e B = "miolo" (versículo, texto, imagem).
   As cores daqui valem para a exportação e para escolher o logo; o desenho na tela vem das classes .ap.eNN do CSS. */
const apT = (ap, name, desc, A, B, o) => Object.assign({name, desc, ap, A, B, stops: A.stops || [A.bg, A.bg], angle: A.angle ?? 180, ink: A.ink, accent: A.acc, rule: A.acc, font: "Sora"}, o);
const P_ = (bg, ink, acc, x) => Object.assign({bg, ink, acc}, x);
Object.assign(THEMES, {
  e00: apT("e00", "00 · Atlas Vivo", "Papel branco, selo preto, marca-texto amarelo e cores Stabilo", P_("#FFFFFF","#111111","#7A00E6"), P_("#FFFFFF","#111111","#111111"), {ft:'"Poppins","Avenir Next",sans-serif', fb:'"Inter","Helvetica Neue",sans-serif', tw:700, gf:["Poppins:wght@600;700;800","Inter:ital,wght@0,400;0,500;0,600;0,700;1,400"]}),
  e01: apT("e01", "01 · Verde Esmeralda", "Verde esmeralda chapado, títulos finos em caixa alta, barra vertical", P_("#00AE91","#FFFFFF","#D5F906"), P_("#FFFFFF","#1D1D1B","#00917A"), {ft:'"Fraunces",Georgia,serif', fb:'"Inter","Helvetica Neue",sans-serif', fd:'"Inter","Helvetica Neue",sans-serif', tw:300, up:1, al:"left", gf:["Fraunces:wght@300;600","Inter:wght@300;400;600"]}),
  e02: apT("e02", "02 · Caderno Amarelo", "Folha de bloco pautada, caneta vermelha e Garamond", P_("#FFFABA","#12110A","#FF334D"), P_("#FFFFFF","#3C3C3B","#D98A0B"), {ft:'"EB Garamond",Garamond,Georgia,serif', fb:'"Montserrat","Avenir Next",sans-serif', fd:'"Montserrat","Avenir Next",sans-serif', tw:500, al:"left", gf:["EB+Garamond:ital,wght@0,500;1,500","Montserrat:wght@300;400;600"]}),
  e03: apT("e03", "03 · Grafite Carmim", "Fundo grafite, pincelada carmim e palavra manuscrita", P_("#232323","#FFFFFF","#D8737C"), P_("#232323","#F3F3F3","#D8737C"), {ft:'"Libre Baskerville",Baskerville,Georgia,serif', fb:'"Libre Baskerville",Baskerville,Georgia,serif', tw:400, vi:1, gf:["Libre+Baskerville:ital,wght@0,400;0,700;1,400","Playfair+Display:wght@600;800","Allison","Oswald:wght@500"]}),
  e04: apT("e04", "04 · Vermelho Editorial", "Vermelho de revista, serifa pesada e letra gigante ao fundo", P_("#D84239","#FFFFFF","#FFFFFF"), P_("#FFFFFF","#0A050C","#D84239"), {ft:'"Abril Fatface","Fraunces",Georgia,serif', fb:'"Montserrat","Avenir Next",sans-serif', fd:'"Montserrat","Avenir Next",sans-serif', tw:400, al:"left", gf:["Abril+Fatface","Montserrat:wght@300;400;600"]}),
  e05: apT("e05", "05 · Verde-Limão", "Verde-limão, título em Impact e número gigante", P_("#9BD053","#FFFFFF","#434343"), P_("#FFFFFF","#434343","#6F9E2F"), {ft:'"Anton",Impact,sans-serif', fb:'"Raleway","Avenir Next",sans-serif', fd:'"Bebas Neue","Anton",Impact,sans-serif', tw:400, up:1, al:"left", gf:["Anton","Raleway:wght@300;400;600","Bebas+Neue"]}),
  e06: apT("e06", "06 · Papel Rasgado", "Papel amassado cinza, vermelho-sangue e letreiro estêncil", P_("#D3D4D9","#353535","#991113"), P_("#D3D4D9","#4C4C4C","#991113"), {ft:'"Big Shoulders Stencil Display","Big Shoulders Stencil","Big Shoulders Display",Impact,sans-serif', fb:'"Sarabun","Avenir Next",sans-serif', fd:'"Barlow Semi Condensed","Arial Narrow",sans-serif', tw:800, up:1, gf:["Big+Shoulders+Stencil+Display:wght@800","Big+Shoulders+Stencil:wght@800","Sarabun:wght@300;400;600","Barlow+Semi+Condensed:ital,wght@0,600;1,600"]}),
  e07: apT("e07", "07 · Vermelho Pop", "Vermelho pop, amarelo e letra de computador antigo", P_("#E63430","#FFFFFF","#FFCB00"), P_("#FFFFFF","#333333","#D53231"), {ft:'"Antonio","Arial Narrow",Impact,sans-serif', fb:'"Raleway","Avenir Next",sans-serif', fd:'"VT323","Courier New",monospace', tw:400, up:1, al:"left", gf:["Antonio:wght@400;700","Anton","Raleway:wght@400;600","VT323"]}),
  e08: apT("e08", "08 · Madeira Bodoni", "Madeira, Bodoni elegante, barras e chaves", P_("#817061","#FFFFFF","#E3D9CE"), P_("#FFFFFF","#817061","#817061"), {ft:'"Bodoni Moda","Bodoni 72",Didot,serif', fb:'"Lato","Avenir Next",sans-serif', fd:'"Fraunces","Bodoni Moda",serif', tw:700, al:"left", vi:1, gf:["Bodoni+Moda:wght@400;700","Fraunces:wght@300","Lato:ital,wght@0,400;1,400;1,700"]}),
  e09: apT("e09", "09 · Ardósia Condensada", "Ardósia escura, letras altas condensadas e filetes duplos", P_("#4B453C","#FFFFFF","#ECEAE6"), P_("#4B453C","#F4F2EE","#DDD8CF"), {ft:'"Big Shoulders Display","Big Shoulders","Barlow Condensed","Arial Narrow",sans-serif', fb:'"Barlow Condensed","Arial Narrow",sans-serif', fd:'"Barlow Condensed","Arial Narrow",sans-serif', tw:800, up:1, gf:["Big+Shoulders+Display:wght@800","Big+Shoulders:wght@800","Barlow+Condensed:wght@400;500;700"]}),
  e10: apT("e10", "10 · Bem Casados", "Vermelho com corações, laranja e títulos em letra de máquina", P_("#BE1E3E","#FFFFFF","#FFC27A"), P_("#FFFFFF","#404041","#BE1E3E"), {ft:'"Source Code Pro",Menlo,monospace', fb:'"Nunito Sans",Avenir,sans-serif', fd:'"Source Code Pro",Menlo,monospace', tw:700, al:"left", gf:["Source+Code+Pro:wght@500;700","Nunito+Sans:wght@400;700","Anton"]}),
  e11: apT("e11", "11 · Gradiente Roxo", "Degradê magenta e roxo com linhas de onda", P_("#8C2F88","#FFFFFF","#FFFFFF",{stops:["#C93193","#B2308E","#8C2F88","#66307F","#4A2F7D","#362F7A"], angle:155}), P_("#FFFFFF","#000000","#673082"), {ft:'"Montserrat","Avenir Next",sans-serif', fb:'"Montserrat","Avenir Next",sans-serif', tw:700, up:1, gf:["Montserrat:ital,wght@0,400;0,500;0,700;0,800;1,600"]}),
  e12: apT("e12", "12 · Círculo Azul", "Azul com círculo preto gigante e barra amarela", P_("#52A2D5","#FFFFFF","#EAAE40"), P_("#FFFFFF","#383838","#2F86BE"), {ft:'"Lato","Avenir Next",sans-serif', fb:'"Lato","Avenir Next",sans-serif', tw:900, al:"left", gf:["Lato:wght@300;400;900"]}),
  e13: apT("e13", "13 · Roxo e Ouro", "Ameixa escuro com palavra-chave em ouro", P_("#3B1530","#FFFFFF","#D9B518"), P_("#3B1530","#F6EEF3","#D9B518"), {ft:'"Barlow Condensed","Arial Narrow",sans-serif', fb:'"Barlow Semi Condensed","Arial Narrow",sans-serif', tw:700, up:1, gf:["Barlow+Condensed:wght@600;700","Barlow+Semi+Condensed:wght@300;400","Kurale"]}),
  e14: apT("e14", "14 · Coral Pincel", "Coral com título a pincel e traço branco", P_("#FF3A52","#FFFFFF","#FFFFFF"), P_("#FFFFFF","#1D1D1D","#E0263D"), {ft:'"Sedgwick Ave Display","Marker Felt",cursive', fb:'"Libre Franklin","Helvetica Neue",sans-serif', tw:400, up:1, al:"left", gf:["Sedgwick+Ave+Display","Libre+Franklin:wght@300;500"]}),
  e15: apT("e15", "15 · Colagem Urbana", "Colagem de cartazes rasgados com etiquetas coloridas", P_("#F1F2F4","#322A23","#ED4453"), P_("#FFFFFF","#000000","#2B8FBB"), {ft:'"Staatliches","Bebas Neue",Impact,sans-serif', fb:'"Barlow Condensed","Arial Narrow",sans-serif', tw:400, up:1, al:"left", gf:["Staatliches","Barlow+Condensed:wght@400;500","Amatic+SC:wght@700"]}),
  e16: apT("e16", "16 · Lousa Aventura", "Lousa azul-petróleo com giz e papel kraft", P_("#2A4250","#FFFFFF","#E9DFCF",{stops:["#3C5867","#2A4250","#132129"], angle:160, css:"radial-gradient(ellipse at 50% 45%,#3C5867 0%,#2A4250 45%,#132129 100%)"}), P_("#2A4250","#FFFFFF","#E9DFCF",{stops:["#3C5867","#2A4250","#132129"], angle:160, css:"radial-gradient(ellipse at 50% 45%,#3C5867 0%,#2A4250 45%,#132129 100%)"}), {ft:'"Patrick Hand SC","Chalkboard SE",cursive', fb:'"Sarabun","Avenir Next",sans-serif', tw:400, up:1, gf:["Patrick+Hand+SC","Sarabun:wght@300;600"]}),
  e17: apT("e17", "17 · Verde Menta", "Off-white com círculo menta e palavra em pincel", P_("#ECEBE9","#0E1216","#3F7D67"), P_("#FFFFFF","#0E1216","#3F7D67"), {ft:'"Barlow Condensed","Arial Narrow",sans-serif', fb:'"Nunito Sans",Avenir,sans-serif', tw:500, al:"left", gf:["Barlow+Condensed:wght@500;600","Nunito+Sans:ital,wght@0,400;1,700","Kaushan+Script"]}),
  e18: apT("e18", "18 · Quadro Negro Roxo", "Quadro-negro com giz e pincelada roxa", P_("#03050A","#FFFFFF","#D48FD3"), P_("#03050A","#FFFFFF","#D48FD3"), {ft:'"Amatic SC","Chalkboard SE",cursive', fb:'"Nunito Sans",Avenir,sans-serif', fd:'"Barlow Condensed","Arial Narrow",sans-serif', tw:700, up:1, gf:["Amatic+SC:wght@700","Nunito+Sans:wght@400","Barlow+Condensed:wght@500"]}),
  e19: apT("e19", "19 · Neon Justiça", "Areia com manchas neon e título em Anton", P_("#D8D8CB","#3A3A3A","#8E13A6"), P_("#FFFFFF","#000000","#058F13"), {ft:'"Anton",Impact,sans-serif', fb:'"Montserrat","Avenir Next",sans-serif', tw:400, up:1, al:"left", gf:["Anton","Montserrat:wght@300;500"]}),
  e20: apT("e20", "20 · Pixel Gótico", "Degradê laranja, amarelo e rosa com letra gótica e pixel", P_("#F1C546","#1D1D1F","#1D1D1F",{stops:["#F95029","#F1C546","#FFABF1"], angle:90}), P_("#FFFFFF","#383838","#2F8A70"), {ft:'"UnifrakturMaguntia","Old English Text MT",serif', fb:'"Roboto","Helvetica Neue",sans-serif', fd:'"VT323","Courier New",monospace', tw:400, gf:["UnifrakturMaguntia","VT323","Roboto:wght@400;700"]})
});
const AP_B = new Set(["verse","text","image"]);
const isAp = k => !!(THEMES[k] && THEMES[k].ap);
/* as fontes de cada modelo só são baixadas quando ele aparece na tela (um pedido por família: se uma falhar, as outras vêm) */
const apGot = new Set();
function apFonts(T){
  if(!T || !T.gf) return;
  T.gf.forEach(f=>{ if(apGot.has(f)) return; apGot.add(f); const l = document.createElement("link"); l.rel = "stylesheet"; l.href = `https://fonts.googleapis.com/css2?family=${f}&display=swap`; document.head.appendChild(l); });
}
async function apFontsReady(T){
  if(!T || !T.ap || !document.fonts) return;
  apFonts(T);
  const fams = [...new Set([T.ft, T.fb, T.fd].filter(Boolean).map(f=>f.split(",")[0].trim()))];
  const wait = Promise.all(fams.flatMap(f=>[`${T.tw||700} 40px ${f}`, `400 40px ${f}`, `italic 400 40px ${f}`].map(x=>document.fonts.load(x).catch(()=>{}))));
  await Promise.race([wait, new Promise(ok=>setTimeout(ok, 3500))]);
}
/* granulado de papel, feito uma vez só */
try{ const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), d = x.createImageData(128, 128); for(let i=0;i<d.data.length;i+=4){ const v = Math.random()*255|0; d.data[i] = d.data[i+1] = d.data[i+2] = v; d.data[i+3] = Math.random()*46|0; } x.putImageData(d, 0, 0); document.documentElement.style.setProperty("--ap-grao", `url(${c.toDataURL("image/png")})`); }catch(e){}
/* o texto nunca passa da página: se não couber, encolhe só o que for preciso */
let apRaf = 0;
function apFitAll(){
  if(apRaf){ cancelAnimationFrame(apRaf); apRaf = 0; }
  document.querySelectorAll(".slide.ap:not([data-fit])").forEach(sl=>{
    const box = sl.querySelector(":scope > .ap-in"), fitEl = box && box.firstElementChild;
    if(!fitEl || !box.clientHeight) return;
    const cs = getComputedStyle(box), bh = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom), bw = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const base = +sl.dataset.fs0 || 1;
    const wide = () => fitEl.scrollWidth <= bw * 1.07 + 2;
    const ok = (f, lim=1) => { sl.style.setProperty("--fs", (base*f).toFixed(3)); return fitEl.offsetHeight <= bh*lim + 1 && wide(); };
    if(!ok(1)){ let lo = .3, hi = 1; for(let i=0;i<6;i++){ const mid = (lo+hi)/2; if(ok(mid)) lo = mid; else hi = mid; } ok(lo); }
    else if(fitEl.offsetHeight < bh*.6 && !sl.classList.contains("t-countdown")){ let lo = 1, hi = 1.35; for(let i=0;i<5;i++){ const mid = (lo+hi)/2; if(ok(mid, .68)) lo = mid; else hi = mid; } ok(lo, .68); }
    sl.dataset.fit = "1";
  });
}
const apFitSoon = () => { if(!apRaf) apRaf = requestAnimationFrame(apFitAll); };
try{
  new MutationObserver(apFitAll).observe(document.documentElement, {childList:true, subtree:true});
  if(document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", ()=>{ document.querySelectorAll(".slide.ap[data-fit]").forEach(sl=>{ sl.style.setProperty("--fs", sl.dataset.fs0 || 1); sl.removeAttribute("data-fit"); }); apFitSoon(); });
  window.addEventListener("resize", ()=>{ document.querySelectorAll(".slide.ap[data-fit]").forEach(sl=>{ sl.style.setProperty("--fs", sl.dataset.fs0 || 1); sl.removeAttribute("data-fit"); }); apFitSoon(); });
}catch(e){}
/* a última palavra do título recebe o destaque do modelo (marca-texto, cor, letra de pincel…) */
function markLast(t){ const e = nl(String(t||"").trim()), i = Math.max(e.lastIndexOf(" "), e.lastIndexOf("\n")); return i < 0 ? `<mark>${e}</mark>` : e.slice(0, i+1) + `<mark>${e.slice(i+1)}</mark>`; }
function apInner(s, L, opts){
  const t = s.type, n2 = String(s.num||1).padStart(2,"0");
  let h = "", big = "";
  if(t==="cover"){ const k = s.kick ?? "Mensagem"; big = (String(s.title||"").trim()[0] || "").toUpperCase(); h = `${k?`<div class="ap-selo">${nl(k)}</div>`:""}<div class="ap-h0">${markLast(s.title)}</div><div class="ap-rule"></div>${s.subtitle?`<div class="ap-sig">${sigHTML(s.subtitle)}</div>`:""}`; }
  else if(t==="opener"){ big = n2; h = `<div class="ap-row"><div class="ap-num">${n2}</div><div class="ap-col"><div class="ap-kick">${nl(s.subtitle || "Tópico "+(s.num||1))}</div><div class="ap-h1">${markLast(s.title)}</div>${s.ref?`<div class="ap-ref">${nl(s.ref)}</div>`:""}</div></div>`; }
  else if(t==="sub"){ big = String(s.num||1); h = `<div class="ap-kick">Tópico ${String(s.tnum||1).padStart(2,"0")}${s.subtitle?" · "+nl(s.subtitle):""}</div><div class="ap-row"><div class="ap-num sm">${s.num||1}</div><div class="ap-col"><div class="ap-lab">Subtópico ${s.num||1}${s.total?` de ${s.total}`:""}</div><div class="ap-h2">${nl(s.title)}</div></div></div>${s.total>1?`<div class="ap-dots">${Array.from({length:s.total},(_,k)=>`<b class="${k+1===s.num?"on":k+1<s.num?"past":""}"></b>`).join("")}</div>`:""}`; }
  else if(t==="title") h = `<div class="ap-h1">${nl(s.title)}</div><div class="ap-rule"></div>${s.subtitle?`<div class="ap-sub">${nl(s.subtitle)}</div>`:""}`;
  else if(t==="text") h = `${s.title?`<div class="ap-h2">${nl(s.title)}</div>`:""}${s.subtitle?`<div class="ap-lab">${nl(s.subtitle)}</div>`:""}${s.text?`<div class="ap-text">${nl(s.text)}</div>`:""}`;
  else if(t==="verse") h = `<div class="ap-q" aria-hidden="true">“</div><div class="ap-verse">${s.text?`<span class="ap-qm">“</span>${nl(s.text)}<span class="ap-qm">”</span>`:""}</div>${s.ref?`<div class="ap-ref">${nl(s.ref)}</div>`:""}`;
  else if(t==="key") h = `${s.title?`<div class="ap-lab">${nl(s.title)}</div>`:""}<div class="ap-key">${nl(s.text)}</div><div class="ap-rule"></div>`;
  else if(t==="question") h = `<div class="ap-lab">${nl(s.title||"Pense nisto")}</div><div class="ap-key">${nl(s.text)}</div>`;
  else if(t==="image") h = `${s.title?`<div class="ap-h1">${nl(s.title)}</div>`:""}${s.text?`<div class="ap-text">${nl(s.text)}</div>`:""}`;
  else if(t==="logo") h = opts.logoImg ? `<img class="ap-logoimg" src="${opts.logoImg}" alt="">${s.subtitle?`<div class="ap-sub">${nl(s.subtitle)}</div>`:""}` : `<div class="ap-h1">${nl(s.title)}</div>${s.subtitle?`<div class="ap-sub">${nl(s.subtitle)}</div>`:""}`;
  else if(t==="countdown") h = `<div class="ap-lab">${nl(s.title)}</div><div class="ap-h0 cd">${nl(s.text)}</div>${s.subtitle?`<div class="ap-sub">${nl(s.subtitle)}</div>`:""}`;
  return `<div class="ap-in" data-big="${esc(big)}"><div class="ap-fit">${h}</div></div>`;
}
function apSlide(s, L, opts, imgData){
  const T = L.T, q1 = f => String(f).replace(/"/g, "'");
  apFonts(T);
  const fs = ((s.size||1) * fit(s)).toFixed(3), al = s.align || "center", tp = Number.isFinite(+s.topic) ? +s.topic : -1;
  const cls = (L.own ? "apx" : `${L.ap} pg-${L.pg}`) + ` t-${s.type} tn${((tp % 6) + 6) % 6 + 1}` + (al!=="center" ? " al-"+al : "");
  let st = `--fs:${fs}`;
  if(L.own) st += `;--bg:${imgData ? "#000000" : L.css};--ink:${L.ink};--acc:${L.ink};--ft:${q1(T.ft)};--fb:${q1(T.fb)};--fd:${q1(T.fd||T.ft)};--tw:${T.tw||700};--tt:${T.up?"uppercase":"none"}`;
  else if(s.ink) st += `;--ink:${s.ink}`;
  if(s.font && FONTS[s.font]) st += `;--ft:${q1(FONTS[s.font])}`;
  if(opts.web) st += `;--q:${opts.web.q.toFixed(3)}px;--apl:${opts.web.l.toFixed(1)}px;--apr:${opts.web.r.toFixed(1)}px;--apt:${opts.web.t.toFixed(1)}px;--apb:${opts.web.b.toFixed(1)}px`;
  return `<div class="slide ap ${cls}" data-fs0="${fs}" style="${st}">${imgData?`<div class="bgimg" style="background-image:url('${imgData}');--dim:${L.dim}"></div>`:""}${apInner(s, L, opts)}${logoFor(s, L, opts)}</div>`;
}

function newSlide(o={}){ return Object.assign({id:uid("s"), type:"text", title:"", subtitle:"", text:"", ref:"", bgHint:"", bg:{kind:"theme"}, font:"", size:1, ink:"", align:"center", topic:-1}, o); }
const grad = (stops, angle) => `linear-gradient(${angle}deg, ${stops.join(", ")})`;
function look(s, themeKey){
  const th = THEMES[themeKey] || THEMES.navy, bg = s.bg || {kind:"theme"};
  const pg = th.ap ? (AP_B.has(s.type) ? "b" : "a") : "", P = th.ap ? (pg==="a" ? th.A : th.B) : th;
  let stops = P.stops || [P.bg, P.bg], angle = P.angle ?? 180, css = th.ap ? (P.css || (P.stops ? grad(stops, angle) : P.bg)) : grad(th.stops, th.angle), ink = P.ink, accent = th.ap ? P.acc : th.accent, img = null, own = false;
  if(bg.kind==="preset" && PRESETS[bg.id]){ const p = PRESETS[bg.id]; css = grad(p.stops, p.angle); stops = p.stops; angle = p.angle; ink = p.ink; own = true; }
  if(bg.kind==="color" && bg.color){ css = bg.color; stops = [bg.color, bg.color]; angle = 180; ink = lum(bg.color) > .55 ? "#061837" : "#FFFFFF"; own = true; }
  if(bg.kind==="image" && bg.img){ img = bg.img; ink = "#FFFFFF"; own = true; }
  if(own && th.ap) accent = ink;
  if(s.ink) ink = s.ink;
  const dark = img ? true : lum(stops[Math.floor(stops.length/2)]) < .5;
  return {css, ink, accent, rule: th.ap ? accent : (th.rule || "#E9552A"), img, imgU: bg.imgU, dim: bg.dim ?? .45, stops, angle, dark, font: FONTS[s.font] || (th.ap ? th.ft : FONTS[th.font]) || FONTS.Sora, ap: th.ap || "", pg, own, T: th};
}
function lum(hex){ const h = hex.replace("#",""); if(h.length<6) return .5; const [r,g,b] = [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255); return .2126*r+.7152*g+.0722*b; }
const nl = t => esc(t);
function innerHTML(s, L, opts={}){
  const t = s.type, A = `style="color:${L.accent}"`;
  let body = "";
  if(t==="title") body = `<div class="s-title" style="font-family:${L.font}">${nl(s.title)}</div><div class="s-rule" style="background:${L.rule}"></div>${s.subtitle?`<div class="s-sub">${nl(s.subtitle)}</div>`:""}`;
  else if(t==="text") body = `${s.title?`<div class="s-title" style="font-family:${L.font};font-size:calc(var(--fs,1)*4.8cqw)">${nl(s.title)}</div>`:""}${s.subtitle?`<div class="s-ref" ${A}>${nl(s.subtitle)}</div>`:""}${s.text?`<div class="s-text">${nl(s.text)}</div>`:""}`;
  else if(t==="verse") body = `<div class="s-verse">${s.text?"“"+nl(s.text)+"”":""}</div><div class="s-ref" ${A}>${nl(s.ref)}</div>`;
  else if(t==="key") body = `${s.title?`<div class="s-ref" ${A}>${nl(s.title)}</div>`:""}<div class="s-key">${nl(s.text)}</div><div class="s-rule" style="background:${L.rule}"></div>`;
  else if(t==="question") body = `<div class="s-ref" ${A}>${nl(s.title||"Pense nisto")}</div><div class="s-key" style="font-family:${L.font};font-weight:600">${nl(s.text)}</div>`;
  else if(t==="image") body = `${s.title?`<div class="s-title" style="font-family:${L.font}">${nl(s.title)}</div>`:""}${s.text?`<div class="s-text">${nl(s.text)}</div>`:""}`;
  else if(t==="logo") body = opts.logoImg ? `<img src="${opts.logoImg}" alt="" style="max-width:40cqw;max-height:40cqw;object-fit:contain"><div class="logo"><small>${nl(s.subtitle)}</small></div>` : `<div class="logo" style="color:${L.accent};font-family:${L.font}">${nl(s.title)}<small style="color:${L.ink}">${nl(s.subtitle)}</small></div>`;
  else if(t==="opener") body = `<div class="op-beam b2"></div><div class="op-beam b1"></div><div class="op-num">${String(s.num||1).padStart(2,"0")}</div><div class="op-line"></div><div class="op-body"><div class="op-kick">${nl(s.subtitle || "Tópico "+(s.num||1))}</div><div class="op-title">${nl(s.title)}</div>${s.ref?`<div class="op-ref"><i></i>${nl(s.ref)}</div>`:""}</div>`;
  else if(t==="sub") body = `<div class="sb-num">${String(s.num||1)}</div><div class="sb-kick"><i></i>Tópico ${String(s.tnum||1).padStart(2,"0")} · ${nl(s.subtitle||"")}</div><div class="sb-body"><div class="sb-lab">Subtópico ${s.num||1}${s.total?` de ${s.total}`:""}</div><div class="sb-title">${nl(s.title)}</div></div>${s.total>1?`<div class="sb-dots">${Array.from({length:s.total},(_,k)=>`<b class="${k+1===s.num?"on":k+1<s.num?"past":""}"></b>`).join("")}</div>`:""}`;
  else if(t==="cover") body = `<div class="cv-title ${s.tone==="prata"?"prata":"ouro"}">${nl(s.title)}</div>${s.subtitle?`<div class="cv-sig">${sigHTML(s.subtitle)}</div>`:""}`;
  else if(t==="countdown") body = `<div class="s-ref" ${A}>${nl(s.title)}</div><div class="cd">${nl(s.text)}</div><div class="s-sub">${nl(s.subtitle)}</div>`;
  if(opts.lt) body = `<div class="ltbox">${body}</div>`;
  return body;
}
function sigHTML(t){ return String(t).split("|").map(x=>esc(x.trim())).join("<b>|</b>"); }
function logoFor(s, L, opts){
  const st = opts.settings || settings(); if(!st.logoOn || st.logoOn==="none" || opts.lt || s.type==="logo" || s.type==="countdown" || (s.type==="cover" && st.logoOn==="nocover")) return "";
  const src = L.dark || (!L.ap && (s.type==="opener" || s.type==="sub" || s.type==="cover")) ? (st.logoDark==="color" ? BRAND_PV.color : BRAND_PV.white) : (st.logoLight==="black" ? BRAND_PV.black : BRAND_PV.color);
  return `<img class="slogo ${st.logoPos||"br"}" src="${src}" alt="" style="--lg:${(+st.logoSize||3.4)*(opts.fmt==="29:9"?.55:opts.fmt==="9:16"?1.8:1)}">`;
}
function slideEl(s, themeKey, opts={}){
  const L = look(s, themeKey), useImg = opts.fmt==="29:9" && L.imgU ? L.imgU : L.img, imgData = useImg ? (opts.imgs && opts.imgs[useImg]) || S.imgs[useImg] || (opts.imgs && opts.imgs[L.img]) || S.imgs[L.img] : null;
  if(L.ap && !opts.lt) return apSlide(s, L, opts, imgData);
  const al = s.align || "center", fs = (s.size||1) * fit(s) * (opts.fmt==="29:9" ? .56 : 1);
  const style = opts.lt ? `color:#fff;--fs:${fs}` : `background:${L.css};color:${L.ink};--fs:${fs}`;
  const cls = s.type==="opener" ? "opener" : s.type==="sub" ? "subop" : s.type==="cover" ? "cover" : "al-"+al;
  const style2 = (s.type==="opener" || s.type==="sub") && !imgData && !opts.lt ? `color:#fff;--fs:${fs}` : style;
  return `<div class="slide ${cls} ${opts.lt?"lt":""}" style="${style2}">${imgData && !opts.lt?`<div class="bgimg" style="background-image:url('${imgData}');--dim:${L.dim}"></div>`:""}${innerHTML(s, L, opts)}${logoFor(s, L, opts)}</div>`;
}
function fit(s){
  const len = (s.text||"").length + (s.type==="text" ? (s.title||"").length*1.6 : 0);
  const base = {verse:230, text:200, key:120, question:120, image:200, opener:0, cover:0}[s.type];
  if(!base || len <= base) return 1;
  return Math.max(.42, Math.sqrt(base/len));
}
function frame(s, fmt, themeKey, opts={}){ opts = Object.assign({fmt}, opts); return `<div class="sframe ${RCLS[fmt]||"r169"}" ${opts.attrs||""}>${s ? slideEl(s, themeKey, opts) : `<div class="slide blank"></div>`}</div>`; }

/* ---------- geração de slides ---------- */
function sceneBg(m, dim){ return m.scene && m.scene.img ? {kind:"image", img:m.scene.img, imgU:m.scene.imgU||"", dim: dim ?? .2} : {kind:"theme"}; }
function openerSlide(m, i){ const t = m.topics[i]; return newSlide({type:"opener", num:i+1, title:t.title, subtitle:`Tópico ${i+1} de ${m.topics.length}`, ref:t.verse?longRef(t.verse):"", topic:i, bg: settings().openerBg==="cena" && !isAp(m.theme) ? sceneBg(m, .55) : {kind:"theme"}}); }
function coverSlide(m){
  if(isAp(m.theme)) return newSlide({type:"cover", subtitle: settings().signature, title: m.title, tone:"ouro", topic:-1, bg:{kind:"theme"}});
  return newSlide({type:"cover", subtitle: settings().signature, title: (m.scene && m.scene.params && m.scene.params.coverTitle) || Scene.coverTitle(m.title), tone:(m.scene && m.scene.params && m.scene.params.titleTone) || "ouro", topic:-1, bg: sceneBg(m, .12)});
}
function basicDeck(m){
  const d = [], n = m.topics.length;
  d.push(coverSlide(m));
  if(m.baseTextBody){ const bt = pickVerses(m.baseTextBody, m.vskip); if(bt) versePush(d, bt, m.baseText, -1); }
  if(m.proposition) d.push(newSlide({type:"key", title:"A grande ideia", text:plainText(m.proposition).slice(0,220), topic:-1}));
  partsPush(d, pjTexts(m.intro), "", -1);
  m.topics.forEach((t,i)=>{
    d.push(openerSlide(m, i));
    const vt = pickVerses(t.verseText, t.vskip);
    if(vt) versePush(d, vt, t.verse, i);
    const all = (t.subs||[]).filter(x=>x.text && x.text.trim()), subs = all.filter(x=>x.screen!==false);
    const own = all.some(x=>[x.obs, x.app, x.illus].some(v=>v && plainText(v).trim()));
    const tag = (from, id) => { for(let q = from; q < d.length; q++) d[q].sub = id; };
    /* com anotações por subtópico, o geral do tópico vem antes do 1º subtópico */
    if(own) partsPush(d, [t.obs, t.app, t.illus].flatMap(pjTexts), "", i);
    all.forEach(x=>{
      const a = d.length;
      if(x.screen!==false) d.push(newSlide({type:"sub", num:subs.indexOf(x)+1, total:subs.length, tnum:i+1, subtitle:t.title, title:x.text.trim(), topic:i, bg: settings().openerBg==="cena" ? sceneBg(m, .6) : {kind:"theme"}}));
      partsPush(d, [x.obs, x.app, x.illus].flatMap(pjTexts), "", i);
      tag(a, x.id);
    });
    const z = d.length;
    partsPush(d, (own ? [t.notes] : [t.obs, t.app, t.illus, t.notes]).flatMap(pjTexts), "", i);
    if(t.key && t.keyScreen!==false) partsPush(d, splitPhrases(t.key), "", i);
    if(all.length) tag(z, "_end");
  });
  partsPush(d, [m.conclusion, m.appeal].flatMap(pjTexts), "", n);
  if(m.conclusion || m.appeal) d.push(newSlide({type:"key", title:"Para levar", text:plainText(m.appeal||m.conclusion).split(/\n/)[0].slice(0,180), topic:n}));
  return d;
}
/* blocos marcados no editor com o botão "Telão" */
function pjTexts(html){
  if(!html || !/class="[^"]*\bpj\b/.test(html)) return [];
  const d = new DOMParser().parseFromString(`<div id="r">${html}</div>`, "text/html"), out = [];
  d.querySelectorAll("#r .pj").forEach(el=>{ if(el.parentElement && el.parentElement.closest(".pj")) return; const t = (el.textContent||"").replace(/\s+/g," ").trim(); if(t) out.push(t); });
  return out;
}
/* um slide só, com várias partes que avançam dentro dele */
function partsPush(d, arr, title, topic){
  arr = (arr||[]).filter(Boolean); if(!arr.length) return;
  d.push(newSlide({type:"key", title, text:arr[0], parts: arr.length>1 ? arr : undefined, topic}));
}
/* versículos de um texto "1 … 2 … 3 …" */
function versesOf(text){
  const t = String(text||"").trim(); if(!t) return [];
  const bits = t.split(/\s(?=\d{1,3}\s)/), out = [];
  bits.forEach(b=>{
    const m = b.match(/^(\d{1,3})\s([\s\S]*)$/);
    if(m && (!out.length || +m[1]===out[out.length-1].n+1 || (out.length===1 && out[0].n===null))) out.push({n:+m[1], t:m[2].trim()});
    else if(out.length) out[out.length-1].t += " " + b; else out.push({n:null, t:b});
  });
  return out;
}
function pickVerses(text, skip){
  const vs = versesOf(text); if(!vs.length) return "";
  if(!skip || !skip.length || vs.length<2) return String(text||"");
  const keep = vs.filter(v=>!skip.includes(v.n));
  return keep.map(v=>(v.n!==null?v.n+" ":"")+v.t).join(" ");
}
/* decks antigos: junta as páginas "(1/4)…(4/4)" do mesmo versículo num slide só */
function mergeParts(deck){
  const out = [];
  for(let i=0;i<deck.length;i++){
    const s = deck[i], m = s.type==="verse" && !s.parts && /^(.*) \(1\/(\d+)\)$/.exec(s.ref||"");
    if(!m){ out.push(s); continue; }
    const n = +m[2], parts = [s.text]; let j = i+1;
    while(j<deck.length && parts.length<n && deck[j].type==="verse" && deck[j].ref===`${m[1]} (${parts.length+1}/${n})`){ parts.push(deck[j].text); j++; }
    out.push(Object.assign({}, s, {ref:m[1], text:parts[0], parts: parts.length>1 ? parts : undefined}));
    i = j-1;
  }
  return out;
}
/* exportações: cada parte vira uma página */
function expandParts(deck){
  return mergeParts(deck).flatMap(s=> s.parts && s.parts.length>1 ? s.parts.map((p,k)=>partView(s, k)) : [s]);
}
function partView(s, k){
  if(!s || !s.parts || s.parts.length<2) return s;
  k = Math.max(0, Math.min(k||0, s.parts.length-1));
  return Object.assign({}, s, {text:s.parts[k], ref: s.type==="verse" ? `${s.ref} (${k+1}/${s.parts.length})` : s.ref});
}
function overlaySlide(o, cur){
  if(o.kind==="key") return newSlide({type:"key", title:o.title||"", text:o.text, bg:cur?.bg && cur.type!=="sub" && cur.type!=="opener" ? cur.bg : {kind:"theme"}});
  return newSlide({type:"verse", text:o.text, ref:o.ref, bg:cur?.bg && cur.type!=="sub" && cur.type!=="opener" ? cur.bg : {kind:"theme"}});
}
/* garante capa e abertura desenhada no primeiro slide de cada tópico */
function ensureDesign(m, deck){
  const out = [];
  deck.forEach((s, k)=>{ if(k===0 && s.type!=="cover") out.push(coverSlide(m)); out.push(s); });
  m.topics.forEach((t,i)=>{
    const first = out.findIndex(s=>s.topic===i);
    if(first < 0) return;
    if(out[first].type==="opener") return;
    if((out[first].type==="text" || out[first].type==="title") && !out[first].text){ out[first] = openerSlide(m, i); }
    else out.splice(first, 0, openerSlide(m, i));
  });
  return out;
}
function versePush(d, text, ref, topic, bg){ const parts = Bible.splitVerses(text); d.push(newSlide({type:"verse", text:parts[0], parts: parts.length>1 ? parts : undefined, ref:longRef(ref), topic, bg:bg?clone(bg):{kind:"theme"}})); }
const longRef = r => { const p = Bible.parseRef(r); return p ? Bible.refLabel(p, true) : (r||""); };
async function aiDeck(m, perTopic, fmt){
  const d = await ask(`Você monta slides de apoio para uma pregação evangélica em português do Brasil. Leia o esboço e devolva os slides.
Regras:
- Formato da tela: ${fmt==="Auto" ? "automático (a página se ajusta a qualquer tela)" : fmt}. Textos curtos: título até 8 palavras; texto até 25 palavras; nada de parágrafos.
- Comece com 1 slide "title". Para cada tópico gere exatamente ${perTopic} slide(s), escolhendo entre "text", "verse", "key" e "question" conforme o conteúdo. Termine com 1 slide para a conclusão/apelo.
- Slides "verse": preencha só "ref" (formato Livro cap:vers, abreviação brasileira) e deixe "text" vazio; o app insere o texto bíblico oficial.
- "topic": -1 para abertura, índice do tópico (0, 1, 2…) e ${m.topics.length} para a conclusão.
- "bgHint": sugestão curta de imagem de fundo (ex.: "mar agitado à noite"). "bgPreset": um destes: ${Object.keys(PRESETS).join(", ")}, ou "" para o tema.
- Não invente citações nem fatos.
Responda SOMENTE com JSON: {"slides":[{"type":"","title":"","subtitle":"","text":"","ref":"","bgHint":"","bgPreset":"","topic":0}]}
ESBOÇO:
${outlineText(m)}`, {json:true, tier:"default"});
  const out = [];
  for(const x of (d.slides||[])){
    const s = newSlide({type: TYPES.some(t=>t[0]===x.type) ? x.type : "text", title:x.title||"", subtitle:x.subtitle||"", text:x.text||"", ref:x.ref||"", bgHint:x.bgHint||"", topic: Number.isFinite(+x.topic) ? +x.topic : -1});
    if(x.bgPreset && PRESETS[x.bgPreset] && !isAp(m.theme)) s.bg = {kind:"preset", id:x.bgPreset};
    if(s.type==="verse"){ const r = Bible.parseRef(s.ref); if(r && r.v1){ try{ const txt = await Bible.getText(r, settings().ver); versePush(out, txt, Bible.refLabel(r), s.topic, s.bg); continue; }catch(e){} } }
    out.push(s);
  }
  return ensureDesign(m, out);
}

/* lista de temas: os fundos Potthyer e os modelos de apostila, em dois grupos */
function themeOptions(cur){
  const o = ([k,t]) => `<option value="${k}" ${cur===k?"selected":""}>${esc(t.name)}</option>`, all = Object.entries(THEMES);
  return `<optgroup label="Fundos Potthyer">${all.filter(([k,t])=>!t.ap).map(o).join("")}</optgroup><optgroup label="Modelos de apostila">${all.filter(([k,t])=>t.ap).map(o).join("")}</optgroup>`;
}
/* galeria: cada modelo mostrado com a capa e um versículo desta mensagem */
function modelsModal(m, after){
  const t0 = m.topics[0], sig = settings().signature || "";
  const cover = k => newSlide({type:"cover", title: isAp(k) ? m.title : Scene.coverTitle(m.title), subtitle:sig, topic:-1});
  const verse = newSlide({type:"verse", text:"O Senhor é o meu pastor; nada me faltará.", ref:"Salmos 23:1", topic:0});
  const opener = newSlide({type:"opener", num:1, title: t0 ? t0.title : "Primeiro tópico", subtitle:`Tópico 1 de ${Math.max(1, m.topics.length)}`, ref: t0 && t0.verse ? t0.verse : "", topic:0});
  const withPhoto = (m.slides||[]).filter(s=>(s.type==="cover" || s.type==="opener") && s.bg && s.bg.kind==="image").length;
  const card = ([k,t]) => `<button type="button" class="mdl ${m.theme===k?"on":""}" data-mdl="${k}"><span class="mdl-f">${frame(cover(k), "16:9", k, {settings:Object.assign({}, settings(), {logoOn:"none"})})}${frame(t.ap ? verse : opener, "16:9", k, {settings:Object.assign({}, settings(), {logoOn:"none"})})}</span><b>${esc(t.name)}${t.desc?`<small>${esc(t.desc)}</small>`:""}</b></button>`;
  const all = Object.entries(THEMES);
  modal(`<div class="row" style="justify-content:space-between;gap:10px"><div><div class="eyebrow">Slides</div><h2 style="margin:2px 0 0">Modelos de apresentação</h2></div><button class="btn" data-close>Fechar</button></div>
    <p class="muted small" style="margin:8px 0 0">Toque num modelo para aplicar a todos os slides desta mensagem. O texto dos slides não muda, e dá para trocar de modelo quantas vezes quiser. <b>Gerar com IA</b> e <b>Gerar dos tópicos</b> já saem no modelo escolhido.</p>
    ${withPhoto?`<label class="chkline" style="margin-top:10px"><input type="checkbox" id="mdlClean" checked> Tirar a foto de fundo da capa e das aberturas de tópico (${withPhoto}), para o desenho do modelo aparecer nelas</label>`:""}
    <div class="mdl-grid"><h3 class="mdl-sec">Modelos de apostila</h3>${all.filter(([k,t])=>t.ap).map(card).join("")}<h3 class="mdl-sec">Fundos Potthyer</h3>${all.filter(([k,t])=>!t.ap).map(card).join("")}</div>`, (md, close)=>{
    md.addEventListener("click", e=>{
      const b = e.target.closest("[data-mdl]"); if(!b) return;
      const k = b.dataset.mdl, clean = $("#mdlClean", md);
      m.theme = k;
      if(isAp(k) && clean && clean.checked) (m.slides||[]).forEach(s=>{ if((s.type==="cover" || s.type==="opener") && s.bg && s.bg.kind==="image") s.bg = {kind:"theme"}; });
      save("msg", m.id);
      close(); after && after(); toast(`Modelo aplicado: ${THEMES[k].name}.`);
    });
  }, "wide mdlw");
}

/* ---------- tela Slides ---------- */
Views.slides = el => {
  const m = curMsg();
  if(!m){ el.innerHTML = `<div class="vhead"><h1>Slides</h1></div><div class="empty">Abra uma mensagem para montar os slides. <a href="#" data-go="mensagens">Biblioteca</a></div>`; return; }
  m.format = m.format || settings().format; m.theme = THEMES[m.theme] ? m.theme : (THEMES[settings().theme] ? settings().theme : "navy");
  const sl = m.slides || (m.slides = []);
  UI.slideSel = Math.min(UI.slideSel, Math.max(0, sl.length-1));
  const cur = sl[UI.slideSel];
  el.innerHTML = `
  <div class="vhead" style="align-items:center"><div><div class="eyebrow">Slides</div><h1 style="font-size:22px">${esc(m.title)}</h1></div>
    <div class="row">
      <select class="in" id="msgPick" style="width:auto;max-width:220px">${msgList().map(x=>`<option value="${x.id}" ${x.id===m.id?"selected":""}>${esc(x.title)}</option>`).join("")}</select>
      <button class="btn gold" id="goPreach">${ic("play")}Pregar</button>
    </div></div>
  <div class="card" style="margin-bottom:14px"><div class="row" style="justify-content:space-between">
    <div class="row">
      <div class="seg" id="fmtSeg">${FORMATS.map(f=>`<button data-f="${f[0]}" class="${m.format===f[0]?"on":""}" title="${f[1]}">${f[0]}</button>`).join("")}</div>
      <select class="in" id="themeSel" style="width:auto;max-width:230px" title="Fundo ou modelo dos slides">${themeOptions(m.theme)}</select>
      <button class="btn" id="mdlBtn" title="Ver todos os modelos lado a lado">${ic("slides")}Modelos</button>
    </div>
    <div class="row">
      <label class="small muted" for="perT">Slides por tópico</label><select class="in" id="perT" style="width:auto">${[1,2,3,4].map(n=>`<option ${n===(UI.perTopic||2)?"selected":""}>${n}</option>`).join("")}</select>
      <button class="btn gold" id="genAI">${ic("spark")}Gerar com IA</button>
      <button class="btn" id="genBasic" title="Monta slides a partir dos tópicos, sem IA">Gerar dos tópicos</button>
      <label class="btn" for="pptxIn">${ic("upl")}Importar PPTX</label><input type="file" id="pptxIn" accept=".pptx" hidden>
      <button class="btn gold" id="openStudio" title="Direção artística, geração no Krea e acabamento em 3480×1080">${ic("img")}Estúdio de imagem</button>
      <button class="btn" id="genScene" title="Rascunho rápido desenhado no próprio app">${m.scene&&m.scene.img?"Novo rascunho de cena":"Rascunho de cena"}</button>
    </div>
    <div class="row">
      <button class="btn" id="exPptx">${ic("dl")}PPTX</button><button class="btn" id="exPdf">${ic("dl")}PDF</button><button class="btn" id="exTxt" title="Texto para importar no Holyrics">${ic("file")}Holyrics</button>
    </div></div></div>
  ${sl.length ? `<div class="sl-grid">
    <div class="thumbs" id="thumbs">${sl.map((s,i)=>`<div class="thumb ${i===UI.slideSel?"on":""}" data-i="${i}"><span class="n">${i+1}</span><span class="acts"><button data-sa="up" data-i="${i}" title="Subir">↑</button><button data-sa="down" data-i="${i}" title="Descer">↓</button><button data-sa="dup" data-i="${i}" title="Duplicar">⧉</button><button data-sa="del" data-i="${i}" title="Excluir">✕</button></span>${frame(s, m.format, m.theme)}</div>`).join("")}
      <button class="btn" id="addSlide" style="justify-content:center">${ic("plus")}Slide</button></div>
    <div><div style="max-width:${m.format==="9:16"?"360px":"100%"};margin:0 auto">${frame(cur, m.format, m.theme)}</div>
      ${cur && cur.bgHint?`<p class="muted small" style="margin:10px 2px">Sugestão de fundo da IA: <i>${esc(cur.bgHint)}</i>. Envie uma foto no painel ao lado ou escolha um fundo pronto.</p>`:""}
      <p class="muted small" style="margin:8px 2px">Slide ${UI.slideSel+1} de ${sl.length} · ${esc((TYPES.find(t=>t[0]===cur.type)||["","—"])[1])} · ${cur.topic<0?"Abertura":cur.topic>=m.topics.length?"Conclusão":"Tópico "+(cur.topic+1)}</p></div>
    <div class="card inspector inspector-col" id="insp">${inspectorHTML(cur, m)}</div>
  </div>` : `<div class="empty"><p>Esta mensagem ainda não tem slides.</p><p class="small">Use <b>Gerar com IA</b> para uma apresentação completa, ou <b>Gerar dos tópicos</b> para montar na hora, sem IA.</p></div>`}`;
  bindSlides(el, m);
};
function inspectorHTML(s, m){
  if(!s) return "";
  const bg = s.bg || {kind:"theme"};
  const extra = s.type==="cover" && isAp(m.theme) ? `<div class="grid g2" style="gap:8px"><label class="f">Etiqueta acima do título<input class="in" data-p="kick" value="${esc(s.kick ?? "Mensagem")}" placeholder="vazio = sem etiqueta"></label><label class="f">Assinatura<input class="in" data-p="subtitle" value="${esc(s.subtitle)}"></label></div>`
    : s.type==="cover" ? `<div class="grid g2" style="gap:8px"><label class="f">Acabamento do título<select class="in" data-p="tone"><option value="ouro" ${s.tone!=="prata"?"selected":""}>Ouro</option><option value="prata" ${s.tone==="prata"?"selected":""}>Prata</option></select></label><label class="f">Assinatura<input class="in" data-p="subtitle" value="${esc(s.subtitle)}"></label></div>
    <div class="row"><button class="btn sm" id="scApplyAll" type="button">Usar a cena em todos os slides</button>${m.scene && m.scene.prompt?`<button class="btn sm ghost" id="scPrompt" type="button" title="Para gerar a versão fotorrealista em um gerador de imagens">${ic("copy")}Copiar prompt da cena</button>`:""}</div>`
    : s.type==="opener" ? `<label class="f">Número<input class="in" type="number" min="1" max="99" data-p="num" value="${s.num||1}"></label><label class="f">Linha de cima<input class="in" data-p="subtitle" value="${esc(s.subtitle)}"></label><label class="f">Referência<input class="in" data-p="ref" value="${esc(s.ref)}"></label>` : "";
  return `<h3>Editar slide</h3>
  <label class="f">Tipo<select class="in" data-p="type">${TYPES.map(t=>`<option value="${t[0]}" ${s.type===t[0]?"selected":""}>${t[1]}</option>`).join("")}</select></label>
  ${s.type!=="verse"?`<label class="f">${s.type==="key"||s.type==="question"?"Rótulo":"Título"}<input class="in" data-p="title" value="${esc(s.title)}"></label>`:""}
  ${extra}
  ${s.type==="title"||s.type==="text"?`<label class="f">${s.type==="title"?"Subtítulo":"Linha de apoio"}<input class="in" data-p="subtitle" value="${esc(s.subtitle)}"></label>`:""}
  ${!["title","cover","opener"].includes(s.type)?`<label class="f">${s.type==="verse"?"Texto bíblico":"Texto"}<textarea class="in" rows="4" data-p="text">${esc(s.text)}</textarea></label>`:""}
  ${s.type==="verse"?`<label class="f">Referência<div class="versefield"><input class="in" data-p="ref" value="${esc(s.ref)}" placeholder="João 3:16"><button class="btn sm" id="fillRef" title="Buscar texto">${ic("bible")}</button></div></label>`:""}
  <div class="grid g2 pair">
    <label class="f">Fonte<select class="in" data-p="font"><option value="">${isAp(m.theme)?"Do modelo":"Do tema"}</option>${Object.keys(FONTS).map(f=>`<option ${s.font===f?"selected":""}>${f}</option>`).join("")}</select></label>
    <label class="f">Tamanho<input type="range" min="0.6" max="1.6" step="0.05" data-p="size" value="${s.size||1}"></label>
  </div>
  <div class="row"><span class="small muted">Alinhar</span><div class="seg">${[["left","Esq."],["center","Centro"],["right","Dir."]].map(a=>`<button data-al="${a[0]}" class="${(s.align||"center")===a[0]?"on":""}">${a[1]}</button>`).join("")}</div>
    <label class="small muted">Cor do texto <input type="color" data-p="ink" value="${s.ink||"#ffffff"}"></label>${s.ink?`<button class="btn sm ghost" id="inkReset">auto</button>`:""}</div>
  <div class="f" style="font:600 12.5px/1.2 var(--display);color:var(--muted)">Fundo</div>
  <div class="swatches"><button class="swatch ${bg.kind==="theme"?"on":""}" data-bg="theme" title="${isAp(m.theme)?"Do modelo":"Do tema"}" style="background:${look(Object.assign({}, s, {bg:{kind:"theme"}, ink:""}), m.theme).css}"></button>${Object.entries(PRESETS).map(([k,p])=>`<button class="swatch ${bg.kind==="preset"&&bg.id===k?"on":""}" data-bg="preset:${k}" title="${p.name}" style="background:${grad(p.stops,p.angle)}"></button>`).join("")}</div>
  <div class="row"><label class="small muted">Cor sólida <input type="color" id="bgColor" value="${bg.kind==="color"?bg.color:"#14283e"}"></label><label class="btn sm" for="bgImg">${ic("img")}Foto de fundo</label><input type="file" id="bgImg" accept="image/*" hidden></div>
  ${bg.kind==="image"?`<label class="f">Escurecer a foto<input type="range" min="0" max="0.85" step="0.05" data-p="dim" value="${bg.dim??.45}"></label>`:""}
  <label class="f">Tópico do sermão<select class="in" data-p="topic"><option value="-1" ${s.topic<0?"selected":""}>Abertura</option>${m.topics.map((t,i)=>`<option value="${i}" ${s.topic===i?"selected":""}>${i+1}. ${esc(t.title.slice(0,40))}</option>`).join("")}<option value="${m.topics.length}" ${s.topic>=m.topics.length?"selected":""}>Conclusão</option></select></label>
  <button class="btn sm" id="applyAll">Aplicar este fundo e fonte a todos os slides</button>`;
}
function bindSlides(el, m){
  const sl = m.slides, reR = ()=>{ const y=$("#main").scrollTop; render(); $("#main").scrollTop=y; };
  // a lista de miniaturas é refeita a cada clique: devolve a rolagem dela para onde estava e mantém o slide escolhido à vista
  const th = $("#thumbs");
  if(th){
    const k = UI.thScroll; if(k && k.id===m.id){ th.scrollTop = k.y; th.scrollLeft = k.x; }
    const on = $(".thumb.on", th);
    if(on){ const r = on.getBoundingClientRect(), c = th.getBoundingClientRect();
      if(r.top < c.top) th.scrollTop -= c.top - r.top + 8; else if(r.bottom > c.bottom) th.scrollTop += r.bottom - c.bottom + 8;
      if(r.left < c.left) th.scrollLeft -= c.left - r.left + 8; else if(r.right > c.right) th.scrollLeft += r.right - c.right + 8; }
    UI.thScroll = {id:m.id, x:th.scrollLeft, y:th.scrollTop};
    th.addEventListener("scroll", ()=>{ UI.thScroll = {id:m.id, x:th.scrollLeft, y:th.scrollTop}; }, {passive:true});
  }
  const refreshCur = ()=>{ m.slidesAuto = false; const s = sl[UI.slideSel]; const big = $(".sl-grid > div:nth-child(2) .sframe"); if(big) big.outerHTML = frame(s, m.format, m.theme); const th = $(`.thumb[data-i="${UI.slideSel}"] .sframe`); if(th) th.outerHTML = frame(s, m.format, m.theme); save("msg", m.id); };
  $("#msgPick").onchange = e=>{ UI.cur = e.target.value; UI.slideSel = 0; reR(); };
  $("#goPreach").onclick = ()=>startStage(m.id);
  $$("#fmtSeg button").forEach(b=>b.onclick=()=>{ m.format = b.dataset.f; save("msg",m.id); reR(); });
  $("#themeSel").onchange = e=>{ m.theme = e.target.value; save("msg",m.id); reR(); };
  $("#mdlBtn").onclick = ()=>modelsModal(m, reR);
  $("#perT").onchange = e=>{ UI.perTopic = +e.target.value; };
  $("#genBasic").onclick = async ()=>{ if(sl.length && !(await confirmBox("Substituir os slides atuais?", "Substituir"))) return; m.slides = basicDeck(m); m.slidesAuto = true; UI.slideSel = 0; save("msg",m.id); reR(); toast(`${m.slides.length} slides montados a partir dos tópicos.`); };
  $("#genAI").onclick = async ()=>{ if(sl.length && !(await confirmBox("Gerar de novo substitui os slides atuais. Continuar?", "Gerar"))) return; const b=$("#genAI"); busyBtn(b,true,"Gerando…"); try{ const d = await aiDeck(m, UI.perTopic||2, m.format); if(!d.length) throw {message:"A IA não devolveu slides."}; m.slides = d; m.slidesAuto = false; UI.slideSel=0; save("msg",m.id); reR(); toast(`${d.length} slides prontos. Revise antes de pregar.`); }catch(e){ aiErr(e); busyBtn(b,false); } };
  $("#openStudio").onclick = ()=>Studio.open(m);
  $("#genScene").onclick = async ()=>{ const b = $("#genScene"); busyBtn(b, true, "Criando a cena…");
    try{ await Scene.build(m); if(!m.slides.length) m.slides = basicDeck(m); else { m.slides = ensureDesign(m, m.slides); m.slides.forEach(x=>{ if(x.type==="cover"){ x.bg = sceneBg(m, .12); x.title = x.title || m.scene.params.coverTitle; x.tone = m.scene.params.titleTone; } if(x.type==="opener" && settings().openerBg==="cena") x.bg = sceneBg(m, .55); }); }
      UI.slideSel = 0; save("msg", m.id); reR(); toast("Cena profética aplicada à capa."); }
    catch(e){ busyBtn(b, false); toast("Não consegui criar a cena agora.", true); } };
  $("#pptxIn").onchange = async e=>{ const f = e.target.files[0]; if(!f) return; try{ const r = await readPptx(f); r.forEach(x=>sl.push(newSlide({type:"text", title:x.title, text:x.text, topic:-1}))); m.slidesAuto = false; save("msg",m.id); reR(); toast(`${r.length} slides importados (texto).`); }catch(err){ toast("Não consegui ler esse PowerPoint.", true); } };
  $("#exPptx").onclick = ()=>exportPPTX(m); $("#exPdf").onclick = ()=>exportSlidesPDF(m); $("#exTxt").onclick = ()=>download(slug(m.title)+"-holyrics.txt", slidesAsText(m));
  if(!sl.length) return;
  $("#addSlide").onclick = ()=>{ m.slidesAuto = false; const c = sl[UI.slideSel]; sl.splice(UI.slideSel+1, 0, newSlide({type:"text", title:"Novo slide", topic:c?c.topic:-1, bg:c?clone(c.bg):{kind:"theme"}})); UI.slideSel++; save("msg",m.id); reR(); };
  $("#thumbs").onclick = e=>{
    const a = e.target.closest("[data-sa]");
    if(a){ e.stopPropagation(); const i = +a.dataset.i;
      if(a.dataset.sa==="up" && i>0){ [sl[i-1],sl[i]]=[sl[i],sl[i-1]]; UI.slideSel=i-1; }
      if(a.dataset.sa==="down" && i<sl.length-1){ [sl[i+1],sl[i]]=[sl[i],sl[i+1]]; UI.slideSel=i+1; }
      m.slidesAuto = false;
      if(a.dataset.sa==="dup"){ const c = clone(sl[i]); c.id=uid("s"); sl.splice(i+1,0,c); UI.slideSel=i+1; }
      if(a.dataset.sa==="del"){ sl.splice(i,1); UI.slideSel=Math.max(0,i-1); }
      save("msg",m.id); reR(); return; }
    const t = e.target.closest(".thumb"); if(t){ UI.slideSel = +t.dataset.i; reR(); }
  };
  const insp = $("#insp"), s = sl[UI.slideSel];
  insp.addEventListener("input", e=>{ const p = e.target.dataset.p; if(!p) return; let v = e.target.value;
    if(p==="size"||p==="num") v = +v; if(p==="topic") v = +v; if(p==="dim"){ s.bg.dim = +v; refreshCur(); return; }
    s[p] = v; if(p==="type"){ save("msg",m.id); reR(); return; } refreshCur(); });
  insp.addEventListener("change", async e=>{
    if(e.target.dataset.p==="ref"){ await fillRef(); }
    if(e.target.id==="bgColor"){ s.bg = {kind:"color", color:e.target.value}; save("msg",m.id); reR(); }
    if(e.target.id==="bgImg" && e.target.files[0]){ const id = await storeImage(e.target.files[0]); s.bg = {kind:"image", img:id, dim:.45}; save("msg",m.id); reR(); }
    if(["topic","font","tone"].includes(e.target.dataset.p)) reR();
  });
  async function fillRef(){ const r = Bible.parseRef(s.ref); if(r){ s.ref = Bible.refLabel(r, true); try{ s.text = await Bible.getText(r, settings().ver); }catch(_){} save("msg",m.id); reR(); } else toast("Referência não reconhecida.", true); }
  insp.onclick = e=>{
    const al = e.target.closest("[data-al]"); if(al){ s.align = al.dataset.al; save("msg",m.id); reR(); }
    const bg = e.target.closest("[data-bg]"); if(bg){ const v = bg.dataset.bg; s.bg = v==="theme" ? {kind:"theme"} : {kind:"preset", id:v.split(":")[1]}; save("msg",m.id); reR(); }
    if(e.target.closest("#fillRef")) fillRef();
    if(e.target.closest("#scApplyAll")){ sl.forEach(x=>{ if(x.type!=="cover") x.bg = sceneBg(m, x.type==="opener" ? .55 : .62); }); save("msg",m.id); reR(); toast("Cena aplicada a todos os slides, escurecida para leitura."); }
    if(e.target.closest("#scPrompt")){ navigator.clipboard.writeText(m.scene.prompt).then(()=>toast("Prompt copiado.")).catch(()=>toast("Não foi possível copiar aqui.", true)); }
    if(e.target.closest("#inkReset")){ s.ink = ""; save("msg",m.id); reR(); }
    if(e.target.closest("#applyAll")){ sl.forEach(x=>{ x.bg = clone(s.bg); x.font = s.font; x.ink = s.ink; }); save("msg",m.id); reR(); toast("Aplicado a todos os slides."); }
  };
}

/* ---------- Palco ---------- */
const Live = { part:0, pj:[], subDone:{}, said:new Set(), prog:{}, on:false, m:null, deck:[], idx:0, mode:"slide", overlay:null, cd:0, timer:{running:false, start:0, acc:0}, code:"", room:null, roomOk:false, bc:null, db:null, rev:0, writing:false, wantWrite:null, sentImgs:new Set(), wake:null, peers:0, tick:null };
function liveCode(){ let c = settings().liveCode; if(!/^\d{6}$/.test(c||"")){ c = String(Math.floor(100000+Math.random()*900000)); S.lib.settings = Object.assign(settings(), {liveCode:c}); save("lib"); } return c; }
function pickAndStart(){
  const ms = msgList(); if(!ms.length) return toast("Crie uma mensagem primeiro.", true);
  if(UI.cur && S.msgs[UI.cur]) return startStage(UI.cur);
  startStage(ms[0].id);
}
/* ---------- Palco pelo site: o telão recebe sem conta Claude ----------
   Dentro do Claude o Palco não consegue mandar nada para fora. Então, ao pregar, o PresenterPro leva a mensagem pronta para o site
   (dentro do próprio link, sem baixar arquivo) e o Palco roda lá; o telão abre o mesmo site e digita o código. */
const SITE_URL = "https://raw.githack.com/potthyervieirarocha/appias/presenterpro-site/index.html";
async function shrinkImg(src, max=1600, q=.78){
  if(!src || !/^data:image\//.test(src)) return src;
  if(src.length < 260000 && !/^data:image\/(png|webp)/.test(src)) return src;
  const im = await loadImg(src); if(!im) return src;
  const k = Math.min(1, max/Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width*k); c.height = Math.round(im.height*k);
  const png = /^data:image\/png/.test(src) && src.length < 400000;      // logo com transparência fica em PNG
  c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
  const out = png ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", q);
  return out.length < src.length ? out : src;
}
async function packB64(obj){
  const raw = new TextEncoder().encode(JSON.stringify(obj));
  let bytes = raw, z = "j";
  if(window.CompressionStream){ try{ bytes = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer()); z = "z"; }catch(e){ bytes = raw; z = "j"; } }
  let s = ""; for(let i=0; i<bytes.length; i+=0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i+0x8000));
  return z + btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
async function sitePayload(m, withImgs=true, withStudy=true){
  const st = settings(), ids = new Set();
  const addBg = b => { if(b && b.kind==="image"){ if(b.img) ids.add(b.img); if(b.imgU) ids.add(b.imgU); } };
  (m.slides||[]).forEach(s=>addBg(s.bg)); if(m.scene){ if(m.scene.img) ids.add(m.scene.img); if(m.scene.imgU) ids.add(m.scene.imgU); }
  if(st.logoImg) ids.add(st.logoImg);
  const imgs = {};
  for(const id of ids){ if(!S.imgs[id]) continue; if(!withImgs && id!==st.logoImg) continue; imgs[id] = await shrinkImg(S.imgs[id], id===st.logoImg ? 800 : 1600); }
  const msg = clone(m); delete msg.source; delete msg.studyDoc;
  return packB64({v:1, msg, imgs, study:(withStudy && typeof studyOf==="function" && studyOf(m.id)) || null, settings:clone(st), code:liveCode(), at:Date.now()});
}
function siteChooser(id){
  const m = S.msgs[id]; if(!m) return;
  const code = liveCode();
  modal(`<div class="eyebrow">Pregar</div><h2 style="margin:2px 0 6px">${esc(m.title)}</h2>
    <p class="muted small" style="margin:0 0 12px">Código da projeção: <b style="font:700 20px/1 var(--display);letter-spacing:.12em;color:var(--tinta)">${code.slice(0,3)} ${code.slice(3)}</b> · o pessoal da mídia abre o link do telão e digita este código.</p>
    <div class="grid" style="gap:10px">
      <a class="btn gold" id="pgSite" href="#" target="_blank" rel="noopener" aria-disabled="true" style="justify-content:center;padding:16px;font-size:16px;pointer-events:none;opacity:.6"><span class="spin"></span> Preparando o Palco…</a>
      <p class="muted small" style="margin:-4px 2px 4px">Abre o Palco numa aba nova. <b>O telão recebe sem conta Claude.</b> Precisa de internet no aparelho do Palco e no do telão.</p>
      <button class="btn" type="button" id="pgHere" style="justify-content:center">Abrir o Palco aqui no Claude <span class="muted small" style="font-weight:500">(telão precisa estar logado no Claude)</span></button>
      <p class="small" style="margin:6px 2px 0">Link do telão para a mídia: <b style="user-select:all;word-break:break-all">${SITE_URL}#telao</b></p>
    </div>`, async (md, close)=>{
    $("#pgHere", md).onclick = ()=>{ close(); startStageHere(id); };
    const a = $("#pgSite", md);
    try{
      let data = await sitePayload(m, true), note = "";
      if(data.length > 1500000 && typeof studyAny==="function" && studyAny(m.id)){ const d2 = await sitePayload(m, true, false); if(d2.length <= 1500000){ data = d2; note = " (sem o estudo completo: ficou grande demais para o link)"; } }
      if(data.length > 1500000){ data = await sitePayload(m, false); note = " (sem as fotos de fundo: ficaram grandes demais para o link)"; }
      a.href = SITE_URL + "#pp=" + data; a.removeAttribute("aria-disabled"); a.style.pointerEvents = ""; a.style.opacity = "";
      a.innerHTML = `${ic("play")} Abrir o Palco (telão sem login)${note}`;
      a.onclick = ()=>setTimeout(close, 300);
    }catch(e){ console.warn(e); a.textContent = "Não consegui preparar o Palco do site. Use “Abrir aqui no Claude”."; }
  });
}
function startStage(id){ if(window.PP_SITE) return startStageHere(id); return siteChooser(id); }
function startStageHere(id){
  const m = S.msgs[id]; if(!m) return;
  UI.cur = id;
  if(m.slides && m.slides.length && m.slidesAuto===undefined){
    confirmBox("Os slides desta mensagem foram montados antes dos ajustes novos (subtópicos como slides, versículos numa chamada só, textos marcados para o telão). Remontar agora a partir do editor? Se você personalizou slides à mão, escolha Manter.", "Remontar", "Manter").then(ok=>{ m.slidesAuto = !!ok; if(ok) m.slides = basicDeck(m); save("msg", m.id); startStageHere(id); });
    return;
  }
  if(!m.slides || !m.slides.length || m.slidesAuto){ m.slides = basicDeck(m); m.slidesAuto = true; save("msg", m.id); }
  else { const mg = mergeParts(m.slides); if(mg.length !== m.slides.length){ m.slides = mg; save("msg", m.id); } }
  Object.assign(Live, {skHome:true, skMan:null, skPleno:false, skSt:false, skStBig:false, skStY:null, part:0, subDone:{}, subMan:null, noteKey:"", said:new Set(), prog:{}, on:true, m, deck:m.slides, idx:0, mode:"slide", overlay:null, cd:0, timer:{running:false,start:0,acc:0}, code:liveCode(), rev:Date.now()});
  let st = $("#stage"); if(st) st.remove();
  st = document.createElement("div"); st.id = "stage"; document.body.appendChild(st);
  drawStage(); connect(); requestWake();
  document.addEventListener("keydown", stageKeys);
  Live.tick = setInterval(tickStage, 250);
  try{ history.replaceState(null, "", "#palco"); }catch(e){}
}
function endStage(){
  Live.on = false; clearInterval(Live.tick); document.removeEventListener("keydown", stageKeys);
  Live.mode = "black"; publish(); $("#stage")?.remove(); releaseWake();
  try{ history.replaceState(null, "", location.pathname + location.search); }catch(e){}
  render();
}
const curSlide = () => Live.deck[Live.idx];
function topicOf(s){ return s ? s.topic : -1; }
function elapsed(){ const t = Live.timer; return t.acc + (t.running ? Date.now()-t.start : 0); }
const mmss = ms => { const neg = ms<0; ms = Math.abs(ms); const s = Math.floor(ms/1000); return (neg?"-":"") + String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"); };
function plan(m){
  const n = m.topics.length, total = m.duration*60000;
  const fixed = m.topics.reduce((a,t)=>a+(t.minutes||0)*60000, 0), free = m.topics.filter(t=>!t.minutes).length;
  const introC = total*.1, conclC = total*.1, rest = Math.max(0, total - introC - conclC - fixed);
  const each = free ? rest/free : 0;
  const seg = [introC, ...m.topics.map(t=>t.minutes ? t.minutes*60000 : each), conclC];
  const starts = []; let acc = 0; seg.forEach(x=>{ starts.push(acc); acc += x; });
  return {seg, starts};
}
function pace(){
  const m = Live.m, el = elapsed(); if(!Live.timer.running && !el) return null;
  const p = plan(m), t = topicOf(curSlide()), k = t<0 ? 0 : Math.min(t+1, p.seg.length-1);
  const a = p.starts[k], z = a + p.seg[k];
  if(el > z + 30000) return {cls:"behind", txt:`Atrasado ${mmss(el-z)}`};
  if(el < a - 30000) return {cls:"ahead", txt:`Adiantado ${mmss(a-el)}`};
  return {cls:"", txt:"No ritmo"};
}
function timerClass(){
  const s = settings(), tot = Live.m.duration*60000, f = elapsed()/tot;
  if(f >= 1) return "t-over"; if(f*100 >= s.bad) return "t-bad"; if(f*100 >= s.warn) return "t-warn"; return "";
}
/* cada bloco das notas vira uma linha; o espaçamento é o mesmo do editor (parágrafo, lista e linha em branco) */
function tickify(html, key){
  if(!html) return "";
  const d = new DOMParser().parseFromString(`<div id="r">${html}</div>`, "text/html"), root = d.getElementById("r"), blocks = [];
  const txtOf = h => h.replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/\s+/g," ").trim();
  const pushB = (h, ck, mk, pos) => { if(txtOf(h)) blocks.push({h, ck:!!ck, mk:mk||"", pos:pos||""}); else if(blocks.length && !blocks[blocks.length-1].sp) blocks.push({sp:true}); };
  const isCk = n => n.classList && n.classList.contains("ck");
  let inline = "";
  [...root.childNodes].forEach(n=>{
    const isBlock = n.nodeType===1 && /^(P|DIV|H3|H4|BLOCKQUOTE|UL|OL)$/.test(n.tagName);
    if(!isBlock){ inline += n.nodeType===1 ? n.outerHTML : (n.textContent||"").replace(/[&<>]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c])); return; }
    if(inline.trim()) pushB(inline); inline = "";
    if(n.tagName==="UL" || n.tagName==="OL"){ const lis = [...n.children].filter(li=>txtOf(li.innerHTML)); lis.forEach((li,j)=>pushB(li.innerHTML, isCk(li) || isCk(n), n.tagName==="OL" ? (j+1)+"." : "•", (j===0?" l1":"")+(j===lis.length-1?" lz":""))); }
    else { const ck = isCk(n); if(ck) n.classList.remove("ck"); if(!n.getAttribute("class")) n.removeAttribute("class"); pushB(n.tagName==="P"||n.tagName==="DIV" ? n.innerHTML : n.outerHTML, ck); }
  });
  if(inline.trim()) pushB(inline);
  while(blocks.length && blocks[blocks.length-1].sp) blocks.pop();
  /* só vira checklist o que foi marcado no editor (botão "Checklist" da barra de texto) */
  return blocks.map((b,i)=>{
    if(b.sp) return `<div class="tksp" aria-hidden="true"></div>`;
    const txt = txtOf(b.h), mk = b.mk ? `<span class="tkm ${b.mk==="•"?"":"num"}" aria-hidden="true">${b.mk}</span>` : "", lc = b.mk ? " tkl"+b.pos : "";
    const pj = `<button type="button" class="tkp" data-pjx="${Live.pj.push(txt)-1}" title="Projetar este texto no telão" aria-label="Projetar no telão">${ic("cast")}</button>`;
    if(!b.ck) return `<div class="tk tkn${lc}"><div class="tkb">${mk}${b.h}</div>${pj}</div>`;
    const k = `${key}:${i}`, dn = Live.said.has(k);
    return `<div class="tk${lc} ${dn?"done":""}" data-tk="${esc(k)}" role="checkbox" aria-checked="${dn}" tabindex="0"><span class="tkc">${dn?"✓":""}</span><div class="tkb">${mk}${b.h}</div>${pj}</div>`;
  }).join("");
}
/* Layout Atlas (Atlas Vivo): cards de borda grossa na cor do tipo, sobre papel branco */
function atlasCard(kind, label, title, body, opt={}){
  if(!body && !title) return "";
  /* a cor vem do tipo do card (CSS .acard.k-…): observação azul, aplicação laranja, ilustração roxo, ideia central amarela, chamado preto */
  return `<section class="acard k-${kind||"plain"} ${opt.full?"full":""}" aria-label="${esc(label)}"><div class="alab">${esc(label)}</div>${title?`<div class="atit">${esc(title)}</div>`:""}${body?`<div class="atxt">${body}</div>`:""}</section>`;
}
/* ----- subtópicos no Palco: as anotações acompanham o subtópico que está no ar ----- */
const hasTxt = v => !!(v && plainText(v).trim());
const subList = tp => (tp.subs||[]).filter(x=>x.text && x.text.trim());
const subOwn = x => hasTxt(x.obs) || hasTxt(x.app) || hasTxt(x.illus);
const noteR = (v, key) => hasTxt(v) ? tickify(Rich.out(v), key) : "";
const noteRow = (k, v, key, cls="") => hasTxt(v) ? `<div class="k">${k}</div><div class="v rv ${cls}">${tickify(Rich.out(v), key)}</div>` : "";
/* a que subtópico pertence um slide: id do subtópico, "_end" (fechamento do tópico) ou "" (não diz) */
function slideSub(tp, s){
  if(!s) return "";
  const L = subList(tp);
  if(s.sub) return s.sub==="_end" || L.some(x=>x.id===s.sub) ? s.sub : "";
  if(s.type==="sub"){ const ttl = (s.title||"").trim(), x = L.find(y=>y.text.trim()===ttl) || L.filter(y=>y.screen!==false)[(s.num||1)-1]; return x ? x.id : ""; }
  return "";
}
/* subtópico em que a pregação está, pela posição nos slides ("_g" = ainda no geral do tópico) */
function deckSub(tp, t){
  for(let i = Live.idx; i>=0; i--){ const s = Live.deck[i]; if(!s || s.topic!==t) break; const id = slideSub(tp, s); if(id) return id; }
  return "_g";
}
/* um toque na lista escolhe outro subtópico; a escolha vale até os slides mudarem de subtópico */
function curSub(tp, t){
  const d = deckSub(tp, t), man = Live.subMan;
  if(man && man.tid===tp.id && man.at===d && (man.sid==="_g" || subList(tp).some(x=>x.id===man.sid))) return man.sid;
  return d;
}
function noteKey(){
  const m = Live.m, t = topicOf(curSlide()); if(t<0 || t>=m.topics.length) return "t"+t;
  const tp = m.topics[t]; return tp.id + ":" + (subList(tp).length ? curSub(tp, t) : "");
}
function subGo(tid, sid){
  const m = Live.m, t = m.topics.findIndex(x=>x.id===tid); if(t<0) return;
  const tp = m.topics[t], d = deckSub(tp, t);
  Live.subMan = null;
  if(sid!==d){
    const i = sid==="_g" ? -1 : Live.deck.findIndex(s=>s.topic===t && s.type==="sub" && slideSub(tp, s)===sid);
    if(i>=0 && i!==Live.idx) return go2(i);       // tem slide: o telão acompanha
    Live.subMan = {tid, sid, at:d};                // sem slide próprio: só as anotações mudam
  }
  drawStage();
}
function subsFlow(tp, t, atlas){
  const L = subList(tp); if(!L.length) return {html:"", own:false};
  const cur = curSub(tp, t), ci = L.findIndex(x=>x.id===cur), end = cur==="_end", own = L.some(subOwn);
  const gen = hasTxt(tp.obs) || hasTxt(tp.app) || hasTxt(tp.illus);
  const cards = (o, key) => atlas
    ? `<div class="amos">${atlasCard("important", "IMPORTANTE · OBSERVAÇÃO", "", noteR(o.obs, key+":obs"))}${atlasCard("action", "AÇÃO · APLICAÇÃO", "", noteR(o.app, key+":app"))}${atlasCard("other", "EXEMPLO · ILUSTRAÇÃO", "", noteR(o.illus, key+":illus"))}</div>`
    : `${noteRow("Observação", o.obs, key+":obs")}${noteRow("Aplicação", o.app, key+":app")}${noteRow("Ilustração", o.illus, key+":illus")}`;
  /* já falados e próximos ficam numa linha só; o atual abre com as anotações dele logo embaixo */
  const row = (id, n, title, state, body) => `<div class="sf ${state}"><button type="button" class="sf-h" data-subgo="${tp.id}:${id}" ${state==="cur"?'aria-current="step"':""} title="${state==="cur"?"Você está aqui":esc(title)+" · toque para ir"}"><span class="sf-n">${state==="done"?"✓":n}</span><span class="sf-t">${esc(title)}</span><span class="sf-s">${state==="done"?"Falado":state==="cur"?"Agora":"A seguir"}</span></button>${state==="cur" && body ? `<div class="sf-b">${body}</div>` : ""}</div>`;
  let h = `<div class="k">Subtópicos</div><div class="sflow">`;
  if(own && gen) h += row("_g", "•", "Geral do tópico", cur==="_g" ? "cur" : "done", cards(tp, tp.id+":g"));
  L.forEach((x,k)=>{ const state = end || (ci>=0 && k<ci) ? "done" : k===ci ? "cur" : "next"; h += row(x.id, String.fromCharCode(65+k), x.text, state, !own ? "" : subOwn(x) ? cards(x, tp.id+":"+x.id) : `<div class="sf-none">Sem anotações neste subtópico.</div>`); });
  if(end) h += `<div class="sf-end">✓ Subtópicos concluídos. Feche com a frase de impacto.</div>`;
  return {html:h + `</div>`, own};
}
function notesHTML(){
  const atlas = settings().stageLayout==="atlas", m = Live.m, t = topicOf(curSlide()), n = m.topics.length;
  if(t < 0) return atlas ? `<div class="amos">${atlasCard("central", "IDEIA CENTRAL", "", noteR(m.proposition, "open:p"), {full:true})}${atlasCard("plain", "INTRODUÇÃO", "", noteR(m.intro, "open:i"), {full:true})}</div>` : `<h3>Abertura</h3>${noteRow("Proposição", m.proposition, "open:p")}${noteRow("Introdução", m.intro, "open:i")}`;
  if(t >= n) return atlas ? `<div class="amos">${atlasCard("plain", "CONCLUSÃO", "", noteR(m.conclusion, "concl:c"), {full:true})}${atlasCard("final", "CHAMADO À RESPOSTA", "", noteR(m.appeal, "concl:a"), {full:true})}</div>` : `<h3>Conclusão</h3>${noteRow("Conclusão", m.conclusion, "concl:c")}${noteRow("Apelo", m.appeal, "concl:a")}`;
  const tp = m.topics[t], F = subsFlow(tp, t, atlas);
  const head = atlas ? `<div class="atop tn${t%6+1}"><span class="anum">${t+1}</span><h3>${esc(tp.title)}</h3></div>` : `<h3>${t+1}. ${esc(tp.title)}</h3>`;
  /* tópico sem anotações por subtópico (mensagens antigas): as anotações do tópico continuam à vista, abaixo da sequência */
  const gen = F.own ? "" : atlas
    ? `<div class="amos">${atlasCard("important", "IMPORTANTE · OBSERVAÇÃO", "", noteR(tp.obs, tp.id+":obs"))}${atlasCard("action", "AÇÃO · APLICAÇÃO", "", noteR(tp.app, tp.id+":app"))}${atlasCard("other", "EXEMPLO · ILUSTRAÇÃO", "", noteR(tp.illus, tp.id+":illus"))}</div>`
    : `${noteRow("Observação", tp.obs, tp.id+":obs")}${noteRow("Aplicação", tp.app, tp.id+":app")}${noteRow("Ilustração", tp.illus, tp.id+":illus")}`;
  return head + F.html + gen;
}
/* ---------- Esqueleto do pregador (fichas) dentro do Palco ----------
   Portado da página "Esqueleto da pregação": quadro com o Título, os tópicos lado a lado, a Conclusão e a frase central sempre à vista.
   Um toque num cartão abre a ficha e o resto encolhe em tiras; a barra da ficha abre a ficha na área toda.
   Aqui o quadro é montado a partir da mensagem aberta e anda junto com os slides: a ficha aberta é a do slide que está no telão. */
const SK_COR = {amarelo:["#FFE500","#111"], laranja:["#FF6A00","#fff"], rosa:["#FF0A78","#fff"], azul:["#0057FF","#fff"], limao:["#C6FF00","#111"], roxo:["#7A00E6","#fff"], verde:["#00A83A","#fff"], verm:["#E60000","#fff"]};
const SK_TOPS = ["laranja","rosa","azul","limao","verde","verm"];
/* rótulos que o pregador escreve no começo da linha ("Problema: …") viram etiquetas coloridas, como nas fichas */
const SK_LAB = [
  ["la", /^(l[aá]|texto|contexto|na [eé]poca|mente (da [eé]poca|de quem estava l[aá]))$/],
  ["aqui", /^(aqui|hoje|mente de hoje|mente de quem est[aá] aqui)$/],
  ["problema", /^problema$/],
  ["principio", /^princ[ií]pio$/],
  ["aplicacao", /^aplica[cç][aã]o$/],
  ["confirmacao", /^(confirma[cç][aã]o|confirma[cç][oõ]es|refer[eê]ncias?|apoio)$/],
  ["fecho", /^(fecho( do t[oó]pico)?|fechamento|frase de (contraste|impacto|fechamento))$/],
  ["historia", /^(hist[oó]ria( pessoal)?|ilustra[cç][aã]o|testemunho)$/],
  ["selo", /^(leitura|am[eé]m|irm[aã]o|mem[oó]ria|consci[eê]ncia|obje[cç][aã]o|cristo|declara[cç][aã]o( coletiva)?|intera[cç][aã]o|ora[cç][aã]o|pergunta|axioma|transi[cç][aã]o)$/]
];
const skOn = () => settings().stageSk !== false;
const skSolo = () => { const v = LS.get("pp.sksolo"); return v===1 || v===0 ? !!v : window.innerWidth <= 820; };
const skMin = (a, d) => `${Math.round(a/60000)}–${Math.round((a+d)/60000)} min`;
/* "ELI: Às vezes não é falta de unção…" → nome curto do cartão + a frase do tópico */
function skName(title){
  const s = String(title||"").trim(), m = s.match(/^([^:—–]{2,28}?)\s*(?::|—|–)\s+(\S[\s\S]*)$/);
  return m && m[1].trim().split(/\s+/).length <= 4 ? [m[1].trim(), m[2].trim()] : ["", s];
}
/* a árvore das fichas, na ordem da pregação: Título/introdução, cada tópico com os subtópicos, Conclusão */
function skTree(m){
  const N = {}, ORDER = [], add = n => { N[n.id] = n; ORDER.push(n.id); return n; };
  const p = plan(m), rng = k => skMin(p.starts[k]||0, p.seg[k]||0);
  add({id:"raiz", kind:"raiz", parent:null, kids:[], cor:"amarelo", min:rng(0)});
  m.topics.forEach((tp,i)=>{
    const nm = skName(tp.title), T = add({id:"t-"+tp.id, kind:"topico", parent:null, kids:[], cor:SK_TOPS[i % SK_TOPS.length], t:i, tp, nome:nm[0], frase:nm[1], min:rng(i+1)});
    subList(tp).forEach((x,k)=>{ T.kids.push("s-"+x.id); add({id:"s-"+x.id, kind:"sub", parent:T.id, kids:[], cor:T.cor, t:i, tp, x, n:`${i+1}.${k+1}`, min:T.min}); });
  });
  add({id:"conc", kind:"conc", parent:null, kids:[], cor:"roxo", min:rng(m.topics.length+1)});
  return {N, ORDER};
}
/* ficha aberta: a do slide que está no ar (ou a escolhida à mão, quando aquela parte não tem slide); null = quadro inicial */
/* tópico de um slide para o Esqueleto: um slide solto no meio de um tópico (imagem posta à mão com a marca de outro) conta como do tópico em volta, para a ficha não sair do lugar */
function skTopicAt(i){ const t = topicOf(Live.deck[i]), a = Live.deck[i-1], b = Live.deck[i+1]; return a && b && a.topic===b.topic && a.topic!==t ? a.topic : t; }
function skCur(T){
  if(Live.skHome) return null;
  const m = Live.m, n = m.topics.length, t0 = topicOf(curSlide()), t = skTopicAt(Live.idx);
  if(Live.skMan && Live.skMan.at===Live.idx && T.N[Live.skMan.id]) return Live.skMan.id;
  if(t < 0) return "raiz"; if(t >= n) return "conc";
  const tp = m.topics[t]; if(!subList(tp).length) return "t-"+tp.id;
  let c = "_g";
  if(t===t0) c = curSub(tp, t);
  else for(let i = Live.idx; i>=0; i--){ const x = Live.deck[i]; if(!x || (i!==Live.idx && x.topic!==t)) break; const id = slideSub(tp, x); if(id){ c = id; break; } }
  return c==="_g" || c==="_end" || !T.N["s-"+c] ? "t-"+tp.id : "s-"+c;
}
/* a escolha manual de subtópico vale só enquanto os slides não mudam de subtópico: saiu dali, ela acaba (não volta sozinha mais tarde) */
function subManCheck(){ const man = Live.subMan; if(!man) return; const t = topicOf(curSlide()), tp = Live.m.topics[t]; if(!tp || tp.id!==man.tid || deckSub(tp, t)!==man.at) Live.subMan = null; }
/* abrir uma ficha: como nos botões de tópico e na lista de subtópicos, o telão acompanha quando aquela parte tem slide */
function skGo(T, id){
  const n = T.N[id]; if(!n){ Live.skHome = true; Live.skPleno = false; return drawStage(); }
  Live.skHome = false; Live.skMan = null;
  const m = Live.m, nT = m.topics.length, ct = skTopicAt(Live.idx), solto = ct !== topicOf(curSlide());
  const jump = i => { Live.idx = i; Live.part = 0; Live.overlay = null; if(Live.mode!=="slide" && Live.mode!=="cd") Live.mode = "slide"; };
  if(n.kind==="sub"){
    const i = Live.deck.findIndex(s=>s.topic===n.t && s.type==="sub" && slideSub(n.tp, s)===n.x.id);
    if(solto && ct===n.t){ if(i>=0 && i!==Live.idx) return go2(i); Live.skMan = {id, at:Live.idx}; return drawStage(); }
    if(ct===n.t) return subGo(n.tp.id, n.x.id);
    if(i>=0) return go2(i);
    const j = Live.deck.findIndex((s,k)=>skTopicAt(k)===n.t);
    if(j<0){ Live.skMan = {id, at:Live.idx}; return drawStage(); }
    jump(j); Live.subMan = {tid:n.tp.id, sid:n.x.id, at:deckSub(n.tp, n.t)}; publish(); return drawStage();
  }
  if(n.kind==="topico" && ct===n.t){ if(solto){ Live.skMan = {id, at:Live.idx}; return drawStage(); } return subList(n.tp).length ? subGo(n.tp.id, "_g") : drawStage(); }
  if((n.kind==="raiz" && ct<0) || (n.kind==="conc" && ct>=nT)) return drawStage();
  const i = Live.deck.findIndex((s,k)=>{ const t = skTopicAt(k); return n.kind==="raiz" ? t<0 : n.kind==="conc" ? t>=nT : t===n.t; });
  if(i<0){ Live.skMan = {id, at:Live.idx}; return drawStage(); }
  go2(i);
}
/* tocar no cartão aberto fecha: subtópico volta ao tópico, tópico volta ao quadro inicial */
function skToggle(T, cur, id){
  if(cur===id){ const n = T.N[id]; return skGo(T, n.kind==="sub" ? n.parent : null); }
  if(cur && T.N[cur] && T.N[cur].parent===id) return skGo(T, null);
  skGo(T, id);
}
function skUp(T, cur){ const n = cur && T.N[cur]; skGo(T, n && n.kind==="sub" ? n.parent : null); }
function skStep(T, cur, d){ const i = T.ORDER.indexOf(cur) + d; if(cur && i>=0 && i<T.ORDER.length) skGo(T, T.ORDER[i]); }
/* etiquetas recolhidas ficam guardadas neste aparelho, por mensagem */
function skFech(key, def){ const o = LS.get("pp.skf"), a = o && typeof o==="object" && o[Live.m.id]; return a && key in a ? !!a[key] : !!def; }
function skSetFech(key, v){
  let o = LS.get("pp.skf"); if(!o || typeof o!=="object") o = {};
  const ks = Object.keys(o); if(ks.length > 30) ks.slice(0, 15).forEach(k=>{ if(k!==Live.m.id) delete o[k]; });
  (o[Live.m.id] = o[Live.m.id] || {})[key] = v ? 1 : 0; LS.set("pp.skf", o);
}
/* as linhas de um campo de texto, na mesma divisão das notas do Palco, guardando o que é checklist e o que vai para o telão */
function skLines(html){
  if(!html) return [];
  const d = new DOMParser().parseFromString(`<div id="r">${html}</div>`, "text/html"), root = d.getElementById("r"), out = [];
  const has = el => (el.textContent||"").replace(/[\s ​]/g,"").length > 0, isC = (n, c) => !!(n.classList && n.classList.contains(c));
  const push = (el, o) => { if(has(el)) out.push(Object.assign({el}, o)); else if(out.length && !out[out.length-1].sp) out.push({sp:true}); };
  const isBr = n => n.nodeType===1 && n.tagName==="BR";
  let inl = null; const flush = ()=>{ if(inl){ push(inl, {}); inl = null; } };
  [...root.childNodes].forEach(n=>{
    const blk = n.nodeType===1 && /^(P|DIV|H3|H4|BLOCKQUOTE|UL|OL)$/.test(n.tagName);
    if(!blk){ if(isBr(n)){ push(inl || d.createElement("div"), {}); inl = null; return; } if(!inl) inl = d.createElement("div"); inl.appendChild(n.cloneNode(true)); return; }
    flush();
    if(n.tagName==="UL" || n.tagName==="OL"){ const lis = [...n.children].filter(has); lis.forEach((li,j)=>push(li, {ck:isC(li,"ck")||isC(n,"ck"), pj:isC(li,"pj")||isC(n,"pj"), mk:n.tagName==="OL" ? (j+1)+"." : "•", pos:(j===0?" l1":"")+(j===lis.length-1?" lz":"")})); }
    else if(/^(P|DIV)$/.test(n.tagName) && has(n) && [...n.childNodes].some(isBr)){
      /* linha com quebras (Shift+Enter ou texto colado): cada pedaço é uma linha */
      let cur = d.createElement("div"); const o = {ck:isC(n,"ck"), pj:isC(n,"pj")};
      [...n.childNodes].forEach(c=>{ if(isBr(c)){ push(cur, o); cur = d.createElement("div"); } else cur.appendChild(c); });
      if(has(cur)) push(cur, o);
    }
    else push(n, {ck:isC(n,"ck"), pj:isC(n,"pj"), keep:/^(H3|H4|BLOCKQUOTE)$/.test(n.tagName)});
  });
  flush();
  while(out.length && out[out.length-1].sp) out.pop();
  out.forEach((b,i)=>{ b.i = i; });
  return out;
}
function skLabel(el){
  const m = (el.textContent||"").match(/^(\s*(?:[^\p{L}\p{N}\s"“”«»'’(\[]{1,6}\s*)?)(\p{L}[\p{L} ]{1,27}?)(\s*:\s*|\s*$)/u); if(!m) return null;
  const name = m[2].trim().toLowerCase().replace(/\s+/g," ").replace(/^(a|o|as|os) (?=\S{2})/, ""), hit = SK_LAB.find(x=>x[1].test(name)); if(!hit) return null;
  return {kind:hit[0], ctx:name==="contexto", text:(m[1]+m[2]).trim(), n:m[0].length, slug:name.replace(/ /g,"-")};
}
/* tira os n primeiros caracteres do texto de uma linha (o rótulo), sem mexer na formatação do resto */
function skCut(el, n){
  const w = el.ownerDocument.createTreeWalker(el, NodeFilter.SHOW_TEXT), dead = []; let t;
  while(n > 0 && (t = w.nextNode())){ const L = t.nodeValue.length; if(L <= n){ n -= L; dead.push(t); } else { t.nodeValue = t.nodeValue.slice(n); n = 0; } }
  dead.forEach(t=>{ let p = t.parentNode; t.remove(); while(p && p!==el && !p.childNodes.length){ const q = p.parentNode; p.remove(); p = q; } });
}
const SK_PAUSE = /\[((?:pausa|sil[êe]ncio)[^\]]*)\]/gi;
function skPause(el){
  const doc = el.ownerDocument, w = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT), ns = []; let t;
  while((t = w.nextNode())){ SK_PAUSE.lastIndex = 0; if(SK_PAUSE.test(t.nodeValue)) ns.push(t); }
  ns.forEach(t=>{ const f = doc.createDocumentFragment(), s = t.nodeValue; let pos = 0, m; SK_PAUSE.lastIndex = 0;
    while((m = SK_PAUSE.exec(s))){ f.append(s.slice(pos, m.index)); const sp = doc.createElement("span"); sp.className = "sk-pausa"; sp.textContent = "⏸ " + m[1]; f.append(sp); pos = m.index + m[0].length; }
    f.append(s.slice(pos)); t.replaceWith(f); });
}
function skLine(b, key){
  if(b.sp) return `<div class="tksp" aria-hidden="true"></div>`;
  const txt = (b.el.textContent||"").replace(SK_PAUSE, " ").replace(/\s+/g," ").trim();
  skPause(b.el);
  if(b.keep){ b.el.removeAttribute("class"); }
  const h = b.keep ? b.el.outerHTML : b.el.innerHTML;
  const mk = b.mk ? `<span class="tkm ${b.mk==="•"?"":"num"}" aria-hidden="true">${b.mk}</span>` : "", lc = (b.mk ? " tkl"+b.pos : "") + (b.pj ? " pjl" : "");
  const pj = txt ? `<button type="button" class="tkp" data-pjx="${Live.pj.push(txt)-1}" title="Projetar este texto no telão" aria-label="Projetar no telão">${ic("cast")}</button>` : "";
  if(!b.ck) return `<div class="tk tkn${lc}"><div class="tkb">${mk}${h}</div>${pj}</div>`;
  const k = `${key}:${b.i}`, dn = Live.said.has(k);
  return `<div class="tk${lc} ${dn?"done":""}" data-tk="${esc(k)}" role="checkbox" aria-checked="${dn}" tabindex="0"><span class="tkc">${dn?"✓":""}</span><div class="tkb">${mk}${h}</div>${pj}</div>`;
}
/* um campo de texto em blocos: cada rótulo abre um bloco com etiqueta (que recolhe com um toque); o que não tem rótulo fica como está */
function skFlow(html, key, fkey){
  const L = skLines(html); if(!L.length) return "";
  const G = [], seen = {}; let g = null, open = false, la = 0;
  L.forEach(b=>{
    if(b.sp){ if(g && g.kind==="nota") g.items.push(b); else g = null; open = false; return; }
    const lab = b.mk || b.keep ? null : skLabel(b.el);
    if(lab){
      let kind = lab.kind; if(kind==="la"){ if(lab.ctx && la) kind = "aqui"; la++; }
      skCut(b.el, lab.n);
      const rest = (b.el.textContent||"").replace(/[\s ​]/g,"").length > 0;
      seen[lab.slug] = (seen[lab.slug]||0) + 1;
      g = {kind, label:lab.text, items: rest ? [b] : [], fk:`${fkey}:${lab.slug}:${seen[lab.slug]}`}; G.push(g); open = !rest; return;
    }
    if(g && (b.mk || open || g.kind==="nota")){ g.items.push(b); return; }
    g = {kind: !G.length && !b.mk && !b.keep && /^\s*["“«]/.test(b.el.textContent||"") ? "cit" : "nota", items:[b]}; G.push(g); open = false;
  });
  return G.map(g=>{
    while(g.items.length && g.items[g.items.length-1].sp) g.items.pop();
    const body = g.items.map(b=>skLine(b, key)).join("");
    if(g.kind==="nota" || g.kind==="cit") return body ? `<div class="sk-bl e-${g.kind}"><div class="sk-tx">${body}</div></div>` : "";
    return `<div class="sk-bl e-${g.kind}${body && skFech(g.fk) ? " fech" : ""}"><button type="button" class="sk-lb${body?"":" nf"}"${body?` data-key="${esc(g.fk)}"`:""}>${esc(g.label)}</button>${body?`<div class="sk-tx">${body}</div>`:""}</div>`;
  }).join("");
}
/* no fim de cada ficha: todos os versículos citados nela, por extenso (carrega da Bíblia do app quando a etiqueta é aberta) */
function skVersesBlock(h, key){
  const seen = new Set(), refs = [];
  (h.match(/data-ref="[^"]+"/g)||[]).forEach(x=>{ const r = Bible.parseRef(x.slice(10,-1).replace(/&amp;/g,"&")); if(!r) return; const k = Bible.refLabel(r); if(!seen.has(k)){ seen.add(k); refs.push(k); } });
  if(!refs.length) return "";
  return `<div class="sk-bl e-versos${skFech(key, true)?" fech":""}" data-skv="${esc(refs.join("|"))}"><button type="button" class="sk-lb" data-key="${esc(key)}">📖 Todos os versículos por extenso (${refs.length})</button><div class="sk-tx"></div></div>`;
}
async function skLoadVerses(b){
  const tx = b.querySelector(".sk-tx"); if(!tx || tx.dataset.ok) return; tx.dataset.ok = "1";
  tx.innerHTML = `<p class="sk-vs"><span class="spin"></span> Carregando os versículos…</p>`;
  const out = [], ver = settings().ver;
  try{
    for(const ref of b.dataset.skv.split("|")){
      const r = Bible.parseRef(ref); if(!r) continue;
      const a = `<a class="bref" data-ref="${esc(ref)}" href="#">${esc(ref)}</a>`;
      if(!r.v1){ out.push(`<p class="sk-vs">${a} <i>capítulo inteiro: toque na referência para abrir</i></p>`); continue; }
      const t = await Bible.getText(r, ver);
      out.push(`<p class="sk-vs">${a} <i>${esc(t || "texto não encontrado nesta versão")}</i>${t?` <button type="button" class="tkp" data-skpv="${esc(ref)}" title="Projetar este versículo no telão" aria-label="Projetar no telão">${ic("cast")}</button>`:""}</p>`);
    }
    tx.innerHTML = out.join("") + `<p class="sk-vsn">${esc((Bible.VERSIONS[ver]||Bible.VERSIONS.blivre).name)} · toque na referência para trocar de versão ou projetar</p>`;
  }catch(e){ delete tx.dataset.ok; tx.innerHTML = `<p class="sk-vs">Não consegui carregar a Bíblia agora. Toque na referência no texto para abrir o versículo.</p>`; }
}
/* o conteúdo da ficha aberta */
function skContent(n, T){
  const m = Live.m, fk = k => `${n.id}:${k}`, cor = (SK_COR[n.cor]||SK_COR.amarelo)[0];
  const refA = r => r && Bible.parseRef(r) ? `<a class="bref" data-ref="${esc(r)}" href="#">${esc(r)}</a>` : esc(r||"");
  const flow = (v, key, f) => hasTxt(v) ? skFlow(Rich.out(v), key, fk(f)) : "";
  const lines = (v, key) => hasTxt(v) ? skLines(Rich.out(v)).map(b=>skLine(b, key)).join("") : "";
  const blk = (kind, label, body, key, closed) => body ? `<div class="sk-bl e-${kind}${skFech(key, closed)?" fech":""}"><button type="button" class="sk-lb" data-key="${esc(key)}">${esc(label)}</button><div class="sk-tx">${body}</div></div>` : "";
  const golist = ids => ids.map(id=>{ const s = T.N[id]; return `<button type="button" class="sk-go" data-skgo="${esc(id)}"><small>${esc(s.kind==="sub" ? s.n : s.kind==="conc" ? "Conclusão · "+s.min : `${s.t+1} · ${s.min}`)}</small>${esc(s.kind==="sub" ? s.x.text : s.kind==="conc" ? "Conclusão e apelo" : s.tp.title)}</button>`; }).join("");
  const central = hasTxt(m.proposition) ? `<div class="sk-bl e-central"><span class="sk-lb nf">Frase central</span><div class="sk-tx">${lines(m.proposition, "open:p")}</div></div>` : "";
  const bib = () => { const b = Live.skMan ? "" : bibBar(); return b ? blk("versos", "📖 Texto base · projetar versículo a versículo", b, fk("bib"), true) : ""; };
  let h = "";
  if(n.kind==="raiz"){
    h = `<h1>${esc(m.title)}</h1>` + (m.baseText ? `<p class="sk-cit" style="--c:${cor}">${m.baseTextBody ? `“${esc(m.baseTextBody)}” (${refA(m.baseText)})` : refA(m.baseText)}</p>` : "") + central
      + (hasTxt(m.intro) ? `<div class="sk-sec">Introdução · ${esc(n.min)}</div>` + flow(m.intro, "open:i", "intro") : "")
      + blk("sub", "Roteiro", golist(T.ORDER.filter(id=>T.N[id].kind==="topico" || id==="conc")), fk("ro")) + bib();
  } else if(n.kind==="conc"){
    h = `<h1>Conclusão</h1>` + flow(m.conclusion, "concl:c", "concl") + blk("apelo", "Apelo · chamado à resposta", lines(m.appeal, "concl:a"), fk("apelo")) + central;
  } else if(n.kind==="topico"){
    const tp = n.tp, end = topicOf(curSlide())===n.t && !Live.skMan && subList(tp).length>0 && curSub(tp, n.t)==="_end", phr = splitPhrases(tp.key||"");
    const fecho = phr.length ? `<div class="sk-bl e-fecho"><span class="sk-lb nf">🔥 Frase de impacto · fechamento</span><div class="sk-tx">${phr.map((f,k)=>`<button type="button" class="sk-ph" data-skph="${k}" title="Projetar esta frase no telão"><span>${esc(f)}</span>${ic("cast")}</button>`).join("")}</div></div>` : "";
    h = `<h1>${esc(n.nome || tp.title)}</h1>${n.nome ? `<p class="sk-fr">${esc(n.frase)}</p>` : ""}`
      + (tp.verse ? (tp.verseText ? `<p class="sk-cit" style="--c:${cor}">“${esc(tp.verseText)}” (${refA(tp.verse)})</p>` : `<div class="sk-chips"><span class="sk-chip v">${refA(tp.verse)}</span></div>`) : "")
      + (end ? `<div class="sk-end">✓ Subtópicos concluídos. Feche com a frase de impacto.</div>` + fecho : "")
      + flow(tp.obs, tp.id+":obs", "obs") + blk("aplicacao", "Aplicação", lines(tp.app, tp.id+":app"), fk("app")) + blk("historia", "Ilustração", lines(tp.illus, tp.id+":illus"), fk("illus"))
      + (n.kids.length ? blk("sub", "Subtópicos", golist(n.kids), fk("sub")) : "") + (end ? "" : fecho)
      + blk("priv", "Notas privadas do tópico", flow(tp.notes, tp.id+":notes", "notes"), fk("notes")) + bib();
  } else {
    const x = n.x, tp = n.tp, k0 = tp.id+":"+x.id;
    h = `<h2>${esc(x.text)}</h2>` + flow(x.obs, k0+":obs", "obs") + blk("aplicacao", "Aplicação", lines(x.app, k0+":app"), fk("app")) + blk("historia", "Ilustração", lines(x.illus, k0+":illus"), fk("illus"));
    if(!subOwn(x)) h += subList(tp).some(subOwn) ? `<p class="sk-none">Sem anotações neste subtópico.</p>`
      : flow(tp.obs, tp.id+":obs", "tobs") + blk("aplicacao", "Aplicação", lines(tp.app, tp.id+":app"), fk("tapp")) + blk("historia", "Ilustração", lines(tp.illus, tp.id+":illus"), fk("tillus"));
  }
  return h + skVersesBlock(h, fk("v"));
}
/* a coluna do pregador no layout Esqueleto: linha de botões + o quadro */
function skHTML(T, cur, fs){
  const m = Live.m, n = cur ? T.N[cur] : null, home = !n, br = n ? (n.kind==="sub" ? T.N[n.parent] : n) : null, solo = skSolo();
  const hd = (cor, k, min, pre="", pos="", attr="") => { const c = SK_COR[cor]||SK_COR.amarelo; return `<div class="hd"${attr} style="--c:${c[0]};--cf:${c[1]}">${pre}<span class="k">${esc(k)}</span>${min?`<span class="m">${esc(min)}</span>`:""}${pos}</div>`; };
  const tname = x => x.nome || `Tópico ${x.t+1}`, central = plainText(m.proposition||"").replace(/\s+/g," ").trim();
  const where = home ? "toque num cartão para abrir" : (br.kind==="raiz" ? "Título" : br.kind==="conc" ? "Conclusão" : tname(br)) + (n.kind==="sub" ? " › "+n.n : "");
  const card = (cls, id, at, inner) => `<div class="skc ${cls}${at?" at":""}" data-skgo="${esc(id)}" role="button" tabindex="0">${inner}</div>`;
  const tit = card("sk-tit", "raiz", br && br.id==="raiz", home
    ? hd("amarelo", "Título · introdução", T.N.raiz.min) + `<div class="bd"><div class="sk-big1">${esc(m.title)}</div>${central?`<div class="sk-mid"><span class="sk-hlt">${esc(central)}</span></div>`:""}</div>`
    : hd("amarelo", "Título · "+m.title, T.N.raiz.min));
  const tops = m.topics.map((tp,i)=>{ const x = T.N["t-"+tp.id]; return card("", x.id, br && br.id===x.id, home
    ? hd(x.cor, x.nome ? `${i+1} · ${x.nome}` : tname(x), x.min) + `<div class="bd"><div class="sk-big2${x.nome?"":" long"}"${x.nome?` style="--len:${Math.max(3, ...x.nome.split(/\s+/).map(w=>w.length))}"`:""}>${esc(x.nome || x.frase)}</div>${x.nome?`<div class="sk-mid">${esc(x.frase)}</div>`:""}</div>`
    : hd(x.cor, `${i+1} · ${x.nome ? x.nome+" · "+x.frase : x.frase}`)); }).join("");
  const subs = home ? "" : br.kids.map(id=>{ const s = T.N[id]; return card("", id, id===cur, hd(s.cor, s.n+" · "+s.x.text)); }).join("");
  const c1 = plainText(m.conclusion||"").split(/\n/).map(x=>x.trim()).filter(Boolean)[0] || "";
  const conc = card("sk-conc", "conc", br && br.id==="conc", hd("roxo", "🔥 Conclusão · apelo", T.N.conc.min) + (home ? `<div class="bd"><div class="sk-big2">Conclusão</div>${c1?`<div class="sk-mid">${esc(c1.length>140 ? c1.slice(0,138)+"…" : c1)}</div>`:""}</div>` : ""));
  const i = cur ? T.ORDER.indexOf(cur) : -1;
  const ktxt = !n ? "" : n.kind==="sub" ? `${n.n} · ${tname(br)}` : n.kind==="raiz" ? "Título e introdução" : n.kind==="conc" ? "Conclusão · apelo" : n.nome ? `${n.t+1} · ${n.nome}` : tname(n);
  /* janela do Estudo: o texto completo do trecho em que o pregador está (fechada é uma aba ao lado da ficha) */
  const stAny = !!n && typeof studyAny==="function" && studyAny(m.id), stKeys = !n ? [] : n.kind==="raiz" ? ["intro"] : n.kind==="conc" ? ["concl","appeal"] : n.kind==="sub" ? ["s:"+n.x.id] : ["t:"+n.tp.id];
  const stHas = stAny && stKeys.some(k=>studyHas(m.id, k)), stOpen = stAny && !!Live.skSt;
  const stName = !n ? "" : n.kind==="sub" ? "do "+n.n : n.kind==="raiz" ? "da introdução" : n.kind==="conc" ? "da conclusão" : "do tópico "+(n.t+1);
  const stBody = !stOpen ? "" : (stKeys.map(k=>{ const h = studyPart(m.id, k); return studyHas(m.id, k) ? (k==="appeal" ? `<div class="sk-sec">Apelo</div>` : "") + skFlow(Rich.out(h), "st:"+k, n.id+":st:"+k) : ""; }).join("")
    || `<p class="sk-none">Este trecho não tem estudo guardado. ${n.kind==="topico" && n.kids.length ? "O estudo deste tópico está nos subtópicos: abra um deles." : "Ele entra pela tela Estudo completo ou pela importação do Word."}</p>`);
  const study = !stAny ? "" : stOpen
    ? `<div class="sk-stbar" id="skStBar" role="separator" aria-orientation="vertical" title="Arraste para dar mais ou menos espaço ao estudo"></div><aside class="sk-study" id="skStudy" aria-label="Estudo completo deste trecho"><div class="sk-sthd"><b>${ic("file")} Estudo ${esc(stName)}</b><span class="sk-stacts"><button type="button" class="stbtn sk-stsz" id="skStBig" title="${Live.skStBig ? "Voltar a ver a ficha e o estudo lado a lado" : "Abrir o estudo na ficha inteira, para ler com calma"}">${Live.skStBig ? "◧ Lado a lado" : "⤢ Maior"}</button><button type="button" class="stbtn" id="skStClose" title="Fechar o estudo e voltar só ao esqueleto">Fechar ✕</button></span></div><div class="sk-stbody" id="skStBody">${stBody}</div></aside>`
    : `<button type="button" class="sk-sttab${stHas?"":" vazio"}" id="skStTab" title="Abrir o estudo completo deste trecho (toque, ou arraste para a esquerda)">${ic("file")}<span>Estudo ${esc(stName)} · ${stHas?"fechado":"vazio"}</span></button>`;
  const main = `<div class="skc sk-main">${hd(n ? n.cor : "amarelo", ktxt, n ? n.min : "", `<button type="button" class="nav" data-skstep="-1" ${i<=0?"disabled":""} title="Ficha anterior" aria-label="Ficha anterior">‹</button>`, `<button type="button" class="nav" data-skstep="1" ${i<0 || i>=T.ORDER.length-1?"disabled":""} title="Próxima ficha" aria-label="Próxima ficha">›</button>`, ` id="skMh" title="Toque na barra para abrir a ficha na área toda; toque de novo para voltar"`)}<div class="sk-split${stOpen?" st-on":""}${stOpen && Live.skStBig?" st-big":""}" style="--stw:${Math.max(24, Math.min(78, +LS.get("pp.skstw") || 50))}%"><div class="st-nwrap"><div class="st-notes sk-mb" style="--nfs:${fs}px">${n ? skContent(n, T) : ""}</div><button type="button" class="st-more" id="stMore" hidden>▼ continua abaixo</button></div>${study}</div></div>`;
  const frase = central ? `<button type="button" class="sk-frase" title="Frase central: toque para ver grande ou projetar"><span class="fx"><b>Frase central</b><span>${esc(central)}</span></span></button>` : "";
  return `<div class="st-label sk-label"><span><span class="sk-ttl">Esqueleto do pregador · </span><b class="sk-where">${esc(where)}</b>${solo?` · telão ${Live.idx+1}/${Live.deck.length}`:""} <span class="prog" id="stProg"></span></span><span class="sk-tools">${home?"":`<button class="stbtn" id="skBack" style="padding:3px 8px" title="Voltar um nível">↩</button> `}${TOUCH?`<button class="stbtn" id="stBot" style="padding:3px 8px" title="Se o Anterior/Próximo ficar escondido embaixo, toque para subir o rodapé">Rodapé ↑${+LS.get("pp.stbot")?" "+(+LS.get("pp.stbot")):""}</button> `:""}<button class="stbtn" id="stLay" style="padding:3px 8px" title="Trocar a tela do pregador: Esqueleto, Atlas ou Clássico">Layout: Esqueleto</button> <button class="stbtn" id="fsM" style="padding:3px 8px">A−</button> <button class="stbtn" id="fsP" style="padding:3px 8px">A+</button> <button class="stbtn ${solo?"on":""}" id="skSolo" style="padding:3px 8px" title="${solo?"Mostrar de novo a coluna do telão":"Esqueleto na tela toda (esconde a coluna do telão; o telão continua funcionando)"}">⛶</button></span></div>
      <div class="sk ${home?"home":"foco"}${!home && Live.skPleno?" pleno":""}" style="--fs:${fs}px">${tit}<div class="sk-tops${m.topics.length>4?" many":""}" style="--cols:${Math.ceil(m.topics.length/2)}">${tops}</div><div class="sk-subs">${subs}</div>${main}${conc}${frase}</div>`;
}
function skFraseModal(){
  const m = Live.m, c = plainText(m.proposition||"").replace(/\s+/g," ").trim(); if(!c) return;
  modal(`<div class="eyebrow">Frase central</div><p style="font:800 24px/1.25 var(--display);margin:8px 0 12px"><span class="sk-hlt">${esc(c)}</span></p>${m.baseText?`<p style="margin:0;font-size:16px;line-height:1.5"><b>${esc(m.baseText)}</b>${m.baseTextBody?` · <i>${esc(m.baseTextBody)}</i>`:""}</p>`:""}<div class="acts"><button class="btn" data-close>Fechar</button><button class="btn gold" id="skPj">${ic("cast")}Projetar no telão</button></div>`, (md, close)=>{ $("#skPj", md).onclick = ()=>{ close(); projectText(c); toast("No telão. “Tirar do telão” volta aos slides."); }; });
}
function skBind(T, cur){
  const sk = $("#stage .sk"); if(!sk) return;
  sk.onclick = e=>{
    if(e.target.closest("a.bref")) return;
    const st = e.target.closest("[data-skstep]"); if(st){ e.stopPropagation(); return skStep(T, cur, +st.dataset.skstep); }
    if(e.target.closest("#skMh")){ Live.skPleno = !Live.skPleno; return drawStage(); }
    if(e.target.closest(".sk-frase")) return skFraseModal();
    const lb = e.target.closest(".sk-lb[data-key]");
    if(lb){ const b = lb.parentNode, cl = !b.classList.contains("fech"); b.classList.toggle("fech", cl); skSetFech(lb.dataset.key, cl); if(!cl && b.dataset.skv) skLoadVerses(b); const ne = $(".st-notes", sk); if(ne) ne.dispatchEvent(new Event("scroll")); return; }
    const pv = e.target.closest("[data-skpv]"); if(pv) return projectRefStr(pv.dataset.skpv);
    const ph = e.target.closest("[data-skph]"); if(ph){ const n = T.N[cur], f = n && n.tp ? splitPhrases(n.tp.key||"")[+ph.dataset.skph] : ""; if(f) projectText(f); return; }
    const px = e.target.closest("[data-pjx]"); if(px){ projectText(Live.pj[+px.dataset.pjx]); return; }          // linha do Estudo: projetar no telão
    if(e.target.closest("#skStClose")){ Live.skSt = false; return drawStage(); }
    if(e.target.closest("#skStBig")){ Live.skStBig = !Live.skStBig; return drawStage(); }
    if(e.target.closest("#skStTab")){ Live.skSt = true; return drawStage(); }
    const g = e.target.closest("[data-skgo]"); if(g) return g.classList.contains("skc") ? skToggle(T, cur, g.dataset.skgo) : skGo(T, g.dataset.skgo);
  };
  /* teclado: Enter/Espaço num cartão ou botão do quadro age nele, sem passar o slide */
  sk.onkeydown = e=>{
    if(e.key!=="Enter" && e.key!==" ") return;
    const c = e.target.closest && e.target.closest(".skc[data-skgo]");
    if(e.target===c){ e.preventDefault(); e.stopPropagation(); return skToggle(T, cur, c.dataset.skgo); }
    if(e.target.closest && e.target.closest("button")) e.stopPropagation();
  };
  $$(".sk-bl[data-skv]:not(.fech)", sk).forEach(skLoadVerses);
  /* janela do Estudo: a barra ajusta a largura (levada até a borda esquerda, o estudo toma a ficha inteira); arrastar a aba abre já na largura do dedo; a rolagem fica onde estava enquanto o trecho é o mesmo */
  const split = $(".sk-split", sk), tab = $("#skStTab"), sbar = $("#skStBar"), sbody = $("#skStBody");
  const stRaw = x => { const r = split.getBoundingClientRect(); return (r.right - x) / Math.max(1, r.width) * 100; }, stW = x => Math.round(Math.max(24, Math.min(78, stRaw(x))));
  if(tab){
    let x0 = null, moved = false;
    tab.onpointerdown = e=>{ x0 = e.clientX; moved = false; try{ tab.setPointerCapture(e.pointerId); }catch(_){} };
    tab.onpointermove = e=>{ if(x0!==null && Math.abs(e.clientX - x0) > 12) moved = true; };
    tab.onpointerup = e=>{ if(x0===null) return; const go = moved; x0 = null; if(go){ LS.set("pp.skstw", stW(e.clientX)); Live.skSt = true; Live.skStBig = stRaw(e.clientX) >= 90; drawStage(); } };
    tab.onpointercancel = ()=>{ x0 = null; };
  }
  if(sbar){
    sbar.onpointerdown = e=>{
      e.preventDefault(); try{ sbar.setPointerCapture(e.pointerId); }catch(_){} sbar.classList.add("drag"); let w = 0, raw = 0;
      const mv = ev=>{ raw = stRaw(ev.clientX); w = stW(ev.clientX); split.style.setProperty("--stw", w+"%"); };
      const up = ()=>{ sbar.classList.remove("drag"); sbar.removeEventListener("pointermove", mv); sbar.removeEventListener("pointerup", up); sbar.removeEventListener("pointercancel", up); if(raw >= 90){ Live.skStBig = true; drawStage(); } else if(w) LS.set("pp.skstw", w); };
      sbar.addEventListener("pointermove", mv); sbar.addEventListener("pointerup", up); sbar.addEventListener("pointercancel", up);
    };
  }
  if(sbody){ const k = Live.skStY; if(k && k.key===cur) sbody.scrollTop = k.y; sbody.addEventListener("scroll", ()=>{ Live.skStY = {key:cur, y:sbody.scrollTop}; }, {passive:true}); }
  const bk = $("#skBack"); if(bk) bk.onclick = ()=>skUp(T, cur);
  const so = $("#skSolo"); if(so) so.onclick = ()=>{ LS.set("pp.sksolo", skSolo() ? 0 : 1); drawStage(); };
}
/* o que fica fixo, sem rolar com o resto: as notas privadas (gerais) do tópico */
function pinHTML(fs){
  const m = Live.m, t = topicOf(curSlide()); if(t<0 || t>=m.topics.length) return "";
  const tp = m.topics[t]; if(!hasTxt(tp.notes)) return "";
  return `<div class="st-pin" style="--nfs:${fs}px"><div class="st-pin-k"><span>Notas privadas · gerais do tópico</span><span>fixas</span></div><div class="st-pin-b">${tickify(Rich.out(tp.notes), tp.id+":notes")}</div></div>`;
}
/* frase de impacto do tópico atual: mostrada ao lado do próximo slide, na hora de fechar e fazer a transição */
/* "01. … 02. …" ou uma frase por linha → uma frase por bloco */
function splitPhrases(t){
  return String(t||"").split(/\n+|\s+(?=(?:0?\d{1,2})[.)]\s)/).map(x=>x.trim()).filter(Boolean);
}
function closePhrase(){
  const m = Live.m, t = topicOf(curSlide());
  if(t >= 0 && t < m.topics.length) return (m.topics[t].key || "").trim();
  return "";
}
/* barra bíblica compacta do Palco: trecho base com versículos tocáveis, continuar lendo e referências de apoio */
function supportRefs(m, t){
  const n = m.topics.length, tp = t>=0 && t<n ? m.topics[t] : null;
  const raw = tp ? (tp.refs||"") : t<0 ? (m.refs||"") : "";
  const list = String(raw).split(/[;\n]+/).map(x=>x.trim()).filter(x=>Bible.parseRef(x));
  const html = (tp ? [tp.obs, tp.app, tp.illus, tp.notes, ...(tp.subs||[]).flatMap(x=>[x.obs, x.app, x.illus])] : t<0 ? [m.intro, m.proposition] : [m.conclusion, m.appeal]).join(" ");
  (html.match(/data-ref="[^"]+"/g)||[]).forEach(x=>list.push(x.slice(10,-1).replace(/&amp;/g,"&")));
  const base = Bible.parseRef((tp ? tp.verse : t<0 ? m.baseText : "")||""), seen = new Set(), out = [];
  list.forEach(x=>{ const r = Bible.parseRef(x); if(!r) return; const k = Bible.refLabel(r); if(seen.has(k) || (base && Bible.refLabel(base)===k)) return; seen.add(k); out.push(x.replace(/\s+/g," ")); });
  return out;
}
function bibBar(){
  const m = Live.m, t = topicOf(curSlide()), n = m.topics.length, tp = t>=0 && t<n ? m.topics[t] : null;
  const ref = tp ? tp.verse : t<0 ? m.baseText : "", body = tp ? tp.verseText : t<0 ? m.baseTextBody : "";
  const r = Bible.parseRef(ref||""), vs = versesOf(body), apo = supportRefs(m, t);
  if(!ref && !apo.length) return "";
  const on = Live.overlay && Live.overlay.kind==="verse" && Live.overlay.r ? Live.overlay.r : null;
  const isOn = v => on && r && on.b===r.b && on.c===r.c && v>=on.v1 && v<=on.v2;
  const numbered = r && vs.length>1 && vs[0].n!==null;
  return `<div class="st-bib">
    ${ref?`<div class="sb-row"><span class="sb-ref">${ic("bible")}${esc(longRef(ref))}</span>
      ${numbered ? `<span class="sb-vs">${vs.map(v=>`<button type="button" class="sb-v ${isOn(v.n)?"on":""}" data-pv="${v.n}" title="Projetar o versículo ${v.n}">${v.n}</button>`).join("")}</span>` : ""}
      <span class="sb-acts">${body?`<button type="button" class="sb-b" data-pall="1">${ic("cast")}Trecho</button>`:""}<button type="button" class="sb-b" data-cont="-1" title="Versículo anterior no telão">‹ v</button><button type="button" class="sb-b" data-cont="1" title="Continuar no próximo versículo, além do trecho">v ›</button>${body?`<button type="button" class="sb-b" data-read="1">${Live.readOpen?"Fechar":"Ler"}</button>`:""}</span></div>
      ${Live.readOpen && body ? `<div class="sb-read">${vs.map(v=>`<p class="${v.n!==null && isOn(v.n)?"on":""}" ${v.n!==null && numbered?`data-pv="${v.n}"`:""}>${v.n!==null?`<b>${v.n}</b> `:""}${esc(v.t)}</p>`).join("")}</div>` : ""}`:""}
    ${apo.length?`<div class="sb-row"><span class="sb-k">Apoio</span><span class="sb-apos">${apo.map(a=>`<button type="button" class="sb-a" data-apo="${esc(a)}">${esc(a)}</button>`).join("")}</span></div>`:""}
  </div>`;
}
function bibBarClick(e){
  const m = Live.m, t = topicOf(curSlide()), tp = m.topics[t];
  const ref = tp ? tp.verse : t<0 ? m.baseText : "", body = tp ? tp.verseText : t<0 ? m.baseTextBody : "", r = Bible.parseRef(ref||"");
  const v = e.target.closest("[data-pv]"); if(v && r){ const n = +v.dataset.pv, it = versesOf(body).find(x=>x.n===n); if(it) projectVerseRef({b:r.b, c:r.c, v1:n, v2:n}, it.t); return true; }
  if(e.target.closest("[data-pall]") && r){ projectVerseRef(r.v1 ? r : Object.assign({}, r, {v1:1}), body, longRef(ref)); return true; }
  const c = e.target.closest("[data-cont]"); if(c){ verseContinue(+c.dataset.cont, ref); return true; }
  if(e.target.closest("[data-read]")){ Live.readOpen = !Live.readOpen; drawStage(); return true; }
  const a = e.target.closest("[data-apo]"); if(a){ setTimeout(()=>Rich.refPopup(a.dataset.apo, a), 0); return true; }
  return false;
}
/* ---------- Palco em tablet de toque (iPad): só entra quando o aparelho é de toque; no computador nada muda ----------
   1) a barra de cima fica numa linha só;  2) o Palco mede quanto da página está de fato visível (no iPad, sem tela cheia,
   a barra do navegador esconde a parte de baixo) e sobe o rodapé para o Anterior/Próximo aparecerem;
   3) na tela cheia, deixa livre o canto do "X" do sistema;  4) o canto de baixo à esquerda fica livre. */
const TOUCH = (()=>{ try{ return (navigator.maxTouchPoints||0) > 0 && matchMedia("(pointer:coarse)").matches; }catch(e){ return false; } })();
let stageIO = null;
function stageCut(){
  const st = $("#stage"); if(!st) return;
  const fs = !!(document.fullscreenElement || document.webkitFullscreenElement);
  st.classList.toggle("touch", TOUCH); st.classList.toggle("fs", fs);
  if(!TOUCH) return;
  const c = Live.cut || {b:0, t:0}, extra = Math.max(0, Math.min(200, +LS.get("pp.stbot") || 0));
  st.style.setProperty("--cut-b", ((fs ? 0 : c.b) + extra) + "px"); st.style.setProperty("--cut-t", (fs ? 0 : c.t) + "px");
}
function stageWatch(){
  if(!TOUCH || stageIO || !("IntersectionObserver" in window)) return;
  const s = document.createElement("div"); s.id = "stSentinel"; s.style.cssText = "position:fixed;inset:0;pointer-events:none;visibility:hidden;z-index:-1"; document.body.appendChild(s);
  try{
    stageIO = new IntersectionObserver(es=>{
      const e = es[es.length-1], r = e.boundingClientRect, v = e.intersectionRect; if(!r || !r.height) return;
      let b = e.isIntersecting ? Math.round(r.bottom - v.bottom) : 0, t = e.isIntersecting ? Math.round(v.top - r.top) : 0;
      if(b < 6 || b > r.height*.45) b = 0; else b += 6;      // folga para o rodapé não ficar rente à borda
      if(t < 6 || t > r.height*.45) t = 0;
      Live.cut = {b, t}; stageCut();
    }, {threshold: Array.from({length:101}, (_,i)=>i/100)});
    stageIO.observe(s);
  }catch(e){ stageIO = null; }
}
["fullscreenchange","webkitfullscreenchange"].forEach(ev=>document.addEventListener(ev, stageCut));
/* iPad em tela cheia: arrastar o dedo para baixo com a lista já no topo é o gesto do sistema para SAIR da tela cheia.
   O Palco segura esse arrasto quando não há mais o que rolar naquela direção; a rolagem normal das notas continua igual. */
if(TOUCH){
  let ty = 0, tx = 0;
  document.addEventListener("touchstart", e=>{ if(e.touches.length===1){ ty = e.touches[0].clientY; tx = e.touches[0].clientX; } }, {passive:true});
  document.addEventListener("touchmove", e=>{
    const st = $("#stage"); if(!st || e.touches.length!==1 || !st.contains(e.target) || e.target.closest(".modal-bg, input[type=range], #stSplit")) return;
    const dy = e.touches[0].clientY - ty, dx = e.touches[0].clientX - tx;
    if(Math.abs(dx) > Math.abs(dy)){ // arrasto de lado: só deixa onde há rolagem horizontal
      for(let n = e.target; n && n !== st; n = n.parentElement){ if(n.scrollWidth > n.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(n).overflowX)) return; }
      if(e.cancelable) e.preventDefault(); return;
    }
    for(let n = e.target; n && n !== st; n = n.parentElement){
      if(n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)){
        if((dy > 0 && n.scrollTop > 0) || (dy < 0 && n.scrollTop + n.clientHeight < n.scrollHeight - 1)) return;   // ainda há o que rolar: deixa
      }
    }
    if(e.cancelable) e.preventDefault();
  }, {passive:false});
}
function drawStage(){
  const st = $("#stage"); if(!st) return;
  stageWatch(); stageCut();
  const m = Live.m, s = curSlide(), np = nParts(s), nxPart = Live.mode==="slide" && np>1 && Live.part < np-1, nx = nxPart ? partView(s, Live.part+1) : Live.deck[Live.idx+1], fs = settings().stageFont||19;
  Live.pj = [];
  const sk = skOn(), skT = sk ? skTree(m) : null, skC = sk ? skCur(skT) : null;
  const oldN = $(".st-notes", st), keepY = oldN ? oldN.scrollTop : 0, nk = sk ? "sk:"+(skC||"home")+":"+noteKey() : noteKey();
  const spl = Math.max(28, Math.min(74, +m.stageSplit || (window.innerWidth < 1000 ? 42 : 55.5))), inTopic = topicOf(s)>=0 && topicOf(s)<m.topics.length;
  const chips = [];
  if(Live.deck.some(x=>x.topic<0)) chips.push([-1,"Abertura"]);
  m.topics.forEach((t,i)=>{ if(Live.deck.some(x=>x.topic===i)) chips.push([i, `${i+1}. ${t.title}`]); });
  if(Live.deck.some(x=>x.topic>=m.topics.length)) chips.push([m.topics.length,"Conclusão"]);
  const ct = topicOf(s), pc = pace();
  st.innerHTML = `
  <div class="st-top">
    <button class="timer ${timerClass()}" id="stTimer" title="Iniciar ou pausar (T)">${mmss(elapsed())}</button>
    <span class="pace ${pc?pc.cls:""}" id="stPace">${pc?pc.txt:"Toque no relógio para iniciar"}</span>
    <span class="ttl">${esc(m.title)} · ${m.duration} min</span>
    <button class="conn" id="stConn" title="Conectar telão">${ic("cast")} <span id="stConnTxt">${Live.code.slice(0,3)} ${Live.code.slice(3)}</span> <span class="dot ${Live.roomOk||Live.relayOk?"ok":""}" id="stDot"></span></button>
    <button class="stbtn" id="stBible">${ic("bible")}Bíblia</button>
    ${Live.overlay?`<button class="stbtn on" id="stUnover">${ic("x")}Tirar do telão</button>`:""}
    <button class="stbtn ${Live.mode==="black"?"on":""}" id="stBlack" title="Tela preta (B)">${ic("black")}Preta</button>
    <button class="stbtn ${Live.mode==="logo"?"on":""}" id="stLogo" title="Logo (L)">Logo</button>
    <button class="stbtn ${Live.mode==="cd"?"on":""}" id="stCd">${ic("clock")}Contagem</button>
    <button class="stbtn" id="stReset" title="Zerar cronômetro">Zerar</button>
    <button class="stbtn" id="stFs" title="Tela cheia (F)">⤢</button>
    <button class="stbtn" id="stExit">${ic("x")}Sair</button>
  </div>
  <div class="st-main" style="--sa:${spl}fr;--sb:${(100-spl).toFixed(1)}fr">
    <div class="st-col">
      <div class="st-label"><span>No telão${Live.mode!=="slide"?" · "+({black:"tela preta",logo:"logo",cd:"contagem"}[Live.mode]):""}${Live.overlay?" · chamada sob demanda":""}</span><span>${Live.idx+1} / ${Live.deck.length}${np>1?` · parte ${Live.part+1}/${np}`:""}</span></div>
      ${frame(screenSlide(), m.format, m.theme, {logoImg: S.imgs[settings().logoImg]})}
      <div class="st-label" style="margin-top:4px"><span class="lbl-next">${Live.overlay?"Ao tirar do telão":nxPart?`Próximo · parte ${Live.part+2}/${np}`:"Próximo slide"}</span>${inTopic?`<span class="lbl-phr">${closePhrase()?"Frase para fechar e passar":""}<button type="button" class="stbtn" id="stMotor" title="Motor de Frases: criar a frase de impacto deste tópico">${ic("spark")}${closePhrase()?"Gerar outra":"Gerar frase de fechamento"}</button></span>`:""}</div>
      <div class="st-nextrow ${closePhrase()?"has":""}"><div class="st-next">${nx ? frame(nx, m.format, m.theme) : `<div class="muted small" style="color:#7F8DA0">Fim dos slides</div>`}</div>${closePhrase()?`<div class="st-phr"><span class="st-phr-k">Frase de impacto · fechamento</span>${splitPhrases(closePhrase()).map((f,k)=>`<button type="button" class="st-phr-p" data-php="${k}" title="Projetar esta frase no telão"><span>${esc(f)}</span><i>${ic("cast")}</i></button>`).join("")}</div>`:""}</div>
    </div>
    <div class="st-split" id="stSplit" role="separator" aria-orientation="vertical" title="Arraste para aumentar ou diminuir a coluna das notas · duplo clique volta ao padrão"></div>
    <div class="st-col">
      ${sk ? skHTML(skT, skC, fs) : `
      <div class="st-label"><span>Notas do pregador <span class="prog" id="stProg"></span></span><span>${TOUCH?`<button class="stbtn" id="stBot" style="padding:3px 8px" title="Se o Anterior/Próximo ficar escondido embaixo, toque para subir o rodapé">Rodapé ↑${+LS.get("pp.stbot")?" "+(+LS.get("pp.stbot")):""}</button> `:""}<button class="stbtn" id="stLay" style="padding:3px 8px" title="Trocar a tela do pregador: Esqueleto, Atlas ou Clássico">${settings().stageLayout==="atlas"?"Layout: Atlas":"Layout: Clássico"}</button> <button class="stbtn" id="fsM" style="padding:3px 8px">A−</button> <button class="stbtn" id="fsP" style="padding:3px 8px">A+</button></span></div>
      ${bibBar()}
      <div class="st-nwrap"><div class="st-notes ${settings().stageLayout==="atlas"?"atlas":""}" style="--nfs:${fs}px">${notesHTML()}</div><button type="button" class="st-more" id="stMore" hidden>▼ continua abaixo</button></div>
      ${pinHTML(fs)}
      `}
    </div>
  </div>
  <div class="st-bottom">
    <button class="navbig prev" id="stPrev">${ic("left")}<span>Anterior</span></button>
    <div class="st-topics">${chips.map(([i,l])=>{ const pg = Live.prog[i]; const all = pg && pg.total && pg.done===pg.total; return `<button data-tp="${i}" class="${i===ct?"on":""} ${all?"all":""} ${i>=0 && i<m.topics.length ? "tn"+(i%6+1) : ""}">${esc(l)}${pg && pg.total ? `<span class="tp">${all?"✓":pg.done+"/"+pg.total}</span>` : ""}</button>`; }).join("")}</div>
    <button class="navbig" id="stNext"><span>Próximo</span>${ic("right")}</button>
  </div>`;
  if(elapsed() > m.duration*60000) st.classList.add("over"); else st.classList.remove("over");
  st.classList.toggle("sk-solo", sk && skSolo());
  $("#stTimer").onclick = toggleTimer;
  $("#stReset").onclick = ()=>{ Live.timer = {running:false,start:0,acc:0}; publish(); drawStage(); };
  $("#stPrev").onclick = ()=>step(-1); $("#stNext").onclick = ()=>step(1);
  const sb = $("#stBot"); if(sb) sb.onclick = ()=>{ const v = ((+LS.get("pp.stbot") || 0) + 30) % 180; LS.set("pp.stbot", v); stageCut(); drawStage(); toast(v ? `Rodapé ${v} px mais alto (fica guardado neste aparelho). Toque de novo para subir mais; depois de 150 volta ao normal.` : "Rodapé na posição normal."); };
  $("#stBlack").onclick = ()=>setMode(Live.mode==="black"?"slide":"black");
  $("#stLogo").onclick = ()=>setMode(Live.mode==="logo"?"slide":"logo");
  $("#stCd").onclick = ()=>{ if(Live.mode==="cd") return setMode("slide"); countdownModal(); };
  $("#stExit").onclick = async ()=>{ if(await confirmBox("Encerrar o modo Palco? O telão ficará preto.", "Encerrar")) endStage(); };
  $("#stFs").onclick = ()=>{ try{ document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }catch(e){} };
  $("#stConn").onclick = connectModal;
  $("#stBible").onclick = stageBible;
  $("#stUnover") && ($("#stUnover").onclick = ()=>{ Live.overlay = null; publish(); drawStage(); });
  const bb = $(".st-bib"); if(bb) bb.onclick = bibBarClick;
  const ph = $(".st-phr"); if(ph) ph.onclick = e=>{ const b = e.target.closest("[data-php]"); if(b) projectText(splitPhrases(closePhrase())[+b.dataset.php]); };
  /* um botão só passa pelas três telas do pregador: Esqueleto → Atlas → Clássico → Esqueleto */
  $("#stLay").onclick = ()=>{ const s = settings(); S.lib.settings = Object.assign(s, sk ? {stageSk:false, stageLayout:"atlas"} : s.stageLayout==="atlas" ? {stageLayout:"classico"} : {stageSk:true}); save("lib"); drawStage(); };
  $("#fsM").onclick = ()=>{ S.lib.settings = Object.assign(settings(), {stageFont:Math.max(13,fs-2)}); save("lib"); drawStage(); };
  $("#fsP").onclick = ()=>{ S.lib.settings = Object.assign(settings(), {stageFont:Math.min(40,fs+2)}); save("lib"); drawStage(); };
  $(".st-topics").onclick = e=>{ const b = e.target.closest("[data-tp]"); if(!b) return; const t = +b.dataset.tp; const i = Live.deck.findIndex(x=>x.topic===t || (t>=m.topics.length && x.topic>=m.topics.length)); if(i>=0) go2(i); };
  const on = $(".st-topics .on"); on && on.scrollIntoView({inline:"center", block:"nearest"});
  updateProg();
  const tkToggle = el => { const k = el.dataset.tk; Live.said.has(k) ? Live.said.delete(k) : Live.said.add(k); const on = Live.said.has(k); el.classList.toggle("done", on); el.setAttribute("aria-checked", on); el.querySelector(".tkc").textContent = on ? "✓" : ""; updateProg(); };
  const tkKey = e=>{ const el = e.target.closest && e.target.closest("[data-tk]"); if(el && (e.key===" "||e.key==="Enter")){ e.preventDefault(); e.stopPropagation(); tkToggle(el); } };
  const ne = $(".st-notes"), pin = $(".st-pin"), more = $("#stMore");
  ne.addEventListener("keydown", tkKey);
  const noteClick = e=>{ if(e.target.closest("a.bref")) return; const px = e.target.closest("[data-pjx]"); if(px){ e.stopPropagation(); projectText(Live.pj[+px.dataset.pjx]); return; } const tk = e.target.closest("[data-tk]"); if(tk){ tkToggle(tk); return; } const b = e.target.closest("[data-subgo]"); if(b){ const [tid, sid] = b.dataset.subgo.split(":"); subGo(tid, sid); } };
  ne.onclick = noteClick; if(pin){ pin.onclick = noteClick; pin.addEventListener("keydown", tkKey); }
  /* rolagem das notas: fica onde estava enquanto o subtópico é o mesmo; ao mudar, mostra o subtópico atual (e o último já falado, acima dele) */
  const upMore = ()=>{ if(more) more.hidden = ne.scrollHeight - ne.scrollTop - ne.clientHeight < 24; };
  if(Live.noteKey===nk) ne.scrollTop = keepY;
  else { const c = ne.querySelector(".sf.cur"), pv = c && c.previousElementSibling; ne.scrollTop = c && c.offsetTop > ne.clientHeight*.42 ? Math.max(0, c.offsetTop - (pv ? pv.offsetHeight + 12 : 8)) : 0; }
  Live.noteKey = nk; upMore(); ne.addEventListener("scroll", upMore, {passive:true});
  if(more) more.onclick = ()=>ne.scrollBy({top:ne.clientHeight*.8, behavior:"smooth"});
  if(sk) skBind(skT, skC);
  const mot = $("#stMotor"); if(mot) mot.onclick = ()=>Rich.phrasesModal(m, topicOf(curSlide()));
  /* barra entre as colunas: arraste para dar mais espaço às notas ou aos slides; fica guardado nesta mensagem */
  const sp = $("#stSplit"), mainEl = $(".st-main");
  if(sp){
    sp.onpointerdown = e=>{
      e.preventDefault(); try{ sp.setPointerCapture(e.pointerId); }catch(_){}
      sp.classList.add("drag");
      const r = mainEl.getBoundingClientRect(), cs = getComputedStyle(mainEl), pl = parseFloat(cs.paddingLeft)||0, pr = parseFloat(cs.paddingRight)||0, sw = sp.offsetWidth, W = r.width - pl - pr - sw;
      let a = 0;
      const mv = ev=>{ a = Math.max(28, Math.min(74, (ev.clientX - r.left - pl - sw/2) / W * 100)); a = Math.round(a*10)/10; mainEl.style.setProperty("--sa", a+"fr"); mainEl.style.setProperty("--sb", (100-a).toFixed(1)+"fr"); upMore(); };
      const up = ()=>{ sp.classList.remove("drag"); sp.removeEventListener("pointermove", mv); sp.removeEventListener("pointerup", up); sp.removeEventListener("pointercancel", up); if(a){ m.stageSplit = a; save("msg", m.id); } };
      sp.addEventListener("pointermove", mv); sp.addEventListener("pointerup", up); sp.addEventListener("pointercancel", up);
    };
    sp.ondblclick = ()=>{ delete m.stageSplit; save("msg", m.id); drawStage(); toast("Colunas de volta ao tamanho padrão."); };
  }
  let x0 = null; const main = $(".st-main");
  main.addEventListener("touchstart", e=>{ x0 = e.touches[0].clientX; }, {passive:true});
  main.addEventListener("touchend", e=>{ if(x0===null) return; const dx = e.changedTouches[0].clientX - x0; if(Math.abs(dx)>80 && !e.target.closest(".st-notes,.st-bib,.st-pin,.st-split,.sk")) step(dx<0?1:-1); x0 = null; });
}
function screenSlide(){
  const s = settings();
  if(Live.mode==="black") return newSlide({type:"title", title:"", bg:{kind:"color", color:"#000000"}});
  if(Live.mode==="logo") return newSlide({type:"logo", title:s.church, subtitle:s.tagline});
  if(Live.mode==="cd"){ const left = Math.max(0, Live.cd - Date.now()); return newSlide({type:"countdown", title:"O culto começa em", text:mmss(left), subtitle:s.church}); }
  if(Live.overlay) return overlaySlide(Live.overlay, curSlide());
  return partView(curSlide(), Live.part);
}
function tickStage(){
  if(!Live.on) return;
  const t = $("#stTimer"); if(t){ t.textContent = mmss(elapsed()); t.className = "timer " + timerClass(); }
  const p = $("#stPace"), pc = pace(); if(p && pc){ p.textContent = pc.txt; p.className = "pace " + pc.cls; }
  const st = $("#stage"); if(st) st.classList.toggle("over", elapsed() > Live.m.duration*60000);
  if(Live.mode==="cd"){ const f = $("#stage .st-col .sframe .cd"); if(f) f.textContent = mmss(Math.max(0, Live.cd-Date.now())); if(Date.now() > Live.cd + 1500){ setMode("logo"); } }
}
function toggleTimer(){ const t = Live.timer; if(t.running){ t.acc += Date.now()-t.start; t.running=false; } else { t.start = Date.now(); t.running = true; } publish(); drawStage(); }
function overlayStep(d){ const o = Live.overlay; if(!o || !o.parts || o.parts.length<2) return false; const n = o.i + d; if(n<0 || n>=o.parts.length) return false; o.i = n; o.text = o.parts[n]; o.ref = o.kind==="key" ? o.ref : `${o.base} (${n+1}/${o.parts.length})`; publish(); drawStage(); return true; }
const nParts = s => s && s.parts && s.parts.length>1 ? s.parts.length : 1;
/* Próximo/Anterior: primeiro avança as partes do slide (versículo longo, frases), depois troca de slide */
function step(d){
  Live.skHome = false;
  if(Live.overlay){ if(overlayStep(d)) return; Live.overlay = null; publish(); drawStage(); return; }
  const s = curSlide(), np = nParts(s);
  if(Live.mode==="slide" && np>1 && Live.part+d >= 0 && Live.part+d < np){ Live.part += d; publish(); drawStage(); return; }
  const i = Live.idx + d; if(i<0 || i>=Live.deck.length) return;
  Live.idx = i; Live.part = d<0 ? nParts(Live.deck[i])-1 : 0; subManCheck();
  if(Live.mode!=="slide" && Live.mode!=="cd") Live.mode = "slide";
  publish(); drawStage();
}
function go2(i){ if(i<0 || i>=Live.deck.length) return; Live.skHome = false; Live.idx = i; Live.part = 0; Live.overlay = null; subManCheck(); if(Live.mode!=="slide" && Live.mode!=="cd") Live.mode = "slide"; publish(); drawStage(); }
/* projeção sob demanda: versículo, frase ou anotação, sem mexer na sequência dos slides */
function projectText(text, title){ text = String(text||"").trim(); if(!text) return; Live.overlay = {kind:"key", title:title||"", text, ref:"", parts:null, i:0}; if(Live.mode!=="slide") Live.mode = "slide"; publish(); drawStage(); }
function projectVerseRef(r, text, label){
  const parts = Bible.splitVerses(text), base = label || Bible.refLabel(r, true);
  Live.overlay = {kind:"verse", r:{b:r.b, c:r.c, v1:r.v1, v2:r.v2||r.v1}, base, parts, i:0, text:parts[0], ref: base + (parts.length>1?` (1/${parts.length})`:"")};
  if(Live.mode!=="slide") Live.mode = "slide"; publish(); drawStage();
}
async function projectRefStr(ref){
  const r = Bible.parseRef(ref); if(!r) return toast("Referência não reconhecida.", true);
  try{ const t = await Bible.getText(r.v1 ? r : Object.assign({}, r, {v1:1, v2:1}), settings().ver); if(!t) return toast("Não encontrei esse texto.", true); projectVerseRef(r.v1 ? r : Object.assign({}, r, {v1:1, v2:1}), t); }catch(e){ toast("Não consegui carregar a Bíblia agora.", true); }
}
/* continuar lendo além do trecho preparado: próximo versículo */
async function verseContinue(d, fallback){
  const o = Live.overlay, s = curSlide();
  let r = o && o.kind==="verse" && o.r ? o.r : null;
  if(!r){ const pr = Bible.parseRef((s && s.type==="verse" && s.ref) || fallback || ""); if(pr && pr.v1) r = {b:pr.b, c:pr.c, v1:pr.v1, v2:pr.v2||pr.v1}; }
  if(!r) return toast("Nenhum versículo no telão para continuar.");
  const v = d>0 ? (r.v2||r.v1)+1 : r.v1-1; if(v<1) return;
  const nr = {b:r.b, c:r.c, v1:v, v2:v};
  try{ const t = await Bible.getText(nr, settings().ver); if(!t) return toast("Fim do capítulo."); projectVerseRef(nr, t); }catch(e){ toast("Não consegui carregar a Bíblia agora.", true); }
}
function setMode(md){ Live.mode = md; publish(); drawStage(); }
function updateProg(){
  const all = $$("#stage .st-notes [data-tk], #stage .st-pin [data-tk]"), done = all.filter(x=>x.classList.contains("done")).length, el = $("#stProg"), t = topicOf(curSlide());
  Live.prog[t] = {done, total:all.length};
  if(el) el.innerHTML = all.length ? `Falado ${done} de ${all.length} <i><b style="width:${all.length?Math.round(done/all.length*100):0}%"></b></i>` : "";
  const chip = $(`#stage .st-topics [data-tp="${t}"]`); if(chip){ const pg = Live.prog[t]; let tp = chip.querySelector(".tp"); if(!tp){ tp = document.createElement("span"); tp.className = "tp"; chip.appendChild(tp); } tp.textContent = pg.total ? (pg.done===pg.total ? "✓" : `${pg.done}/${pg.total}`) : ""; chip.classList.toggle("all", pg.total>0 && pg.done===pg.total); }
}
function stageKeys(e){
  if(!Live.on || $(".modal-bg") || e.target.closest("input,textarea,select,[data-tk],[contenteditable]")) return;
  const k = e.key;
  if(["ArrowRight","PageDown"," ","Enter"].includes(k)){ e.preventDefault(); step(1); }
  else if(["ArrowLeft","PageUp","Backspace"].includes(k)){ e.preventDefault(); step(-1); }
  else if(k==="b"||k==="B"||k==="."){ setMode(Live.mode==="black"?"slide":"black"); }
  else if(k==="l"||k==="L"){ setMode(Live.mode==="logo"?"slide":"logo"); }
  else if(k==="t"||k==="T"){ toggleTimer(); }
  else if(k==="f"||k==="F"){ try{ document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }catch(_){} }
  else if(k==="Escape" && $(".overlay-panel")){ $(".overlay-panel").remove(); }
}
function countdownModal(){
  modal(`<h2>Contagem antes do culto</h2><p class="muted small">O telão mostra o tempo restante e, ao terminar, a tela de logo.</p><div class="row">${[1,3,5,10,15].map(n=>`<button class="btn" data-n="${n}">${n} min</button>`).join("")}</div><div class="acts"><button class="btn" data-close>Cancelar</button></div>`, (md,close)=>{
    md.onclick = e=>{ const b = e.target.closest("[data-n]"); if(!b) return; Live.cd = Date.now() + (+b.dataset.n)*60000; Live.mode = "cd"; publish(); drawStage(); close(); };
  });
}
function stageBible(){
  const st = $("#stage"); if($(".overlay-panel", st)) return;
  const p = document.createElement("div"); p.className = "overlay-panel";
  p.innerHTML = `<div class="row" style="justify-content:space-between"><b style="font-family:var(--display);font-size:18px">Bíblia</b><button class="stbtn" id="bClose">${ic("x")}Voltar à pregação</button></div><div id="sbh" style="flex:1;overflow-y:auto"></div>`;
  st.appendChild(p);
  const t = topicOf(curSlide()), tp = Live.m.topics[t];
  BibleView($("#sbh",p), {ref: Bible.parseRef(tp ? tp.verse : Live.m.baseText), onProject:(ref, text)=>{ const r = Bible.parseRef(ref); p.remove(); if(r) projectVerseRef(r, text, ref); else projectText(text); toast("No telão. Próximo avança; “Tirar do telão” volta aos slides."); }});
  $("#bClose",p).onclick = ()=>p.remove();
}
function connectModal(){
  const url = ARTIFACT_URL ? ARTIFACT_URL + "#telao-" + Live.code : "";
  modal(`<h2>Conectar o telão</h2>
  <div class="grid g2" style="align-items:center">
    <div><p class="muted small">No computador ligado ao projetor, abra o link do telão num navegador que esteja em <b>uma conta Claude</b> — qualquer conta serve, pode ser uma gratuita só desse computador — e digite o código:</p>
      <div style="font:700 44px/1 var(--display);letter-spacing:.18em;margin:10px 0">${Live.code}</div>
      <p class="muted small">${url?"Ou aponte a câmera do aparelho do telão para o QR Code.":""} Mais de uma tela pode usar o mesmo código: telão, retorno de palco e faixa para transmissão.</p>
      ${window.PP_SITE ? `<p class="small" style="background:var(--verde-cl);border-left:6px solid var(--verde);padding:8px 10px;border-radius:0 10px 10px 0"><b>Este Palco está no site: o telão recebe sem conta.</b> Link para a mídia: <b style="user-select:all;word-break:break-all">${SITE_URL}#telao</b> ${Live.relayOk ? "· transmissão ligada" : "· conectando…"}</p>` : `<p class="small" style="background:var(--amarelo-cl);border-left:6px solid var(--amarelo);padding:8px 10px;border-radius:0 10px 10px 0"><b>Sem conta Claude o telão não recebe.</b> Quando está tudo certo, a tela do telão mostra <b>“Conectado”</b> em verde antes mesmo de o Palco abrir; se faltar a conta, ela avisa e ensina o que fazer.</p>
      `}${Live.dbOk===false && !window.PP_SITE?`<p class="small" style="color:var(--vermelho);font-weight:700">Este aparelho (o Palco) não está ligado à nuvem do Claude agora: só uma tela aberta neste mesmo navegador vai receber.</p>`:""}
      <p class="small"><span class="dot ${Live.roomOk?"ok":""}" style="display:inline-block"></span> ${Live.roomOk?`Canal ao vivo ativo · ${Math.max(0,Live.peers-1)} tela(s) conectada(s)`:"Canal ao vivo indisponível nesta visualização; o telão recebe pela nuvem com até alguns segundos de atraso, ou pela segunda aba do mesmo navegador."}</p></div>
    <div style="display:grid;place-items:center">${url?`<div id="qr" style="background:#fff;padding:12px;border-radius:12px"></div>`:`<div class="muted small">O QR Code aparece quando o PresenterPro está publicado.</div>`}</div>
  </div>
  <div class="acts"><button class="btn" id="newCode">Gerar outro código</button><button class="btn pri" data-close>Pronto</button></div>`, (md,close)=>{
    if(url && window.QRCode){ try{ new QRCode($("#qr",md), {text:url, width:200, height:200, colorDark:"#111111", colorLight:"#ffffff"}); }catch(e){} }
    $("#newCode",md).onclick = ()=>{ S.lib.settings = Object.assign(settings(), {liveCode:""}); Live.code = liveCode(); close(); disconnect(); connect(); drawStage(); connectModal(); };
  });
}

/* ---------- canal ao vivo (envio) ----------
   O telão não lê a biblioteca, o Drive nem as mensagens: recebe do Palco o slide exato que está no ar ("cur").
   Três caminhos em paralelo, o primeiro que chegar vale:
   1) BroadcastChannel (mesmo navegador), 2) sala ao vivo (room, instantâneo), 3) documento na nuvem (db, para quem entra depois).
   O estado pequeno vai sempre primeiro; o deck completo e as imagens vão depois, em documentos separados. */
function deckForWire(){ return Live.deck.map(s=>({id:s.id,type:s.type,title:s.title,subtitle:s.subtitle,text:s.text,ref:s.ref,bg:s.bg,font:s.font,size:s.size,ink:s.ink,align:s.align,topic:s.topic,num:s.num,tone:s.tone,parts:s.parts,total:s.total,tnum:s.tnum})); }
function wireSlide(s){ if(!s) return null; const o = {}; ["id","type","title","subtitle","text","ref","bg","font","size","ink","align","topic","num","tone","total","tnum","kind"].forEach(k=>{ if(s[k]!==undefined && s[k]!=="") o[k] = s[k]; }); if(s.kick !== undefined) o.kick = s.kick; return o; }
function smallState(){
  const m = Live.m, tp = m.topics[topicOf(curSlide())], s = settings();
  return {rev:Live.rev, idx:Live.idx, mode:Live.mode, part:Live.part, cur: Live.mode==="slide" ? wireSlide(screenSlide()) : null, overlay:Live.overlay ? {kind:Live.overlay.kind||"verse", title:Live.overlay.title||"", ref:Live.overlay.ref, text:Live.overlay.text} : null, cd:Live.cd, timer:Live.timer, total:m.duration*60000, warn:s.warn, bad:s.bad, topic: topicOf(curSlide())<0 ? "Abertura" : tp ? tp.title : "Conclusão", at:Date.now(), live:Live.on,
    title:m.title, fmt:m.format, theme:m.theme, church:s.church, tagline:s.tagline, logo:s.logoImg||"", brand:{logoOn:s.logoOn, logoPos:s.logoPos, logoSize:s.logoSize, logoDark:s.logoDark, logoLight:s.logoLight, signature:s.signature}, n:Live.deck.length};
}
function fitRoom(sm){
  const size = o => new Blob([JSON.stringify(o)]).size;
  if(size(sm) <= 3900) return sm;
  const o = clone(sm); delete o.brand;
  if(o.overlay) o.overlay.text = String(o.overlay.text||"").slice(0,1200);
  if(size(o) > 3900 && o.cur){ o.cur.text = String(o.cur.text||"").slice(0,1200); }
  if(size(o) > 3900){ o.cur = null; o.overlay = null; o.lite = true; } // o telão completa pela nuvem
  return o;
}
function publish(){
  if(!Live.m) return;
  const sm = smallState(), deck = deckForWire(), dk = JSON.stringify(deck);
  if(dk !== Live.deckKey){ Live.deckKey = dk; Live.deckRev = Date.now(); }
  sm.deckRev = Live.deckRev;
  try{ Live.bc && Live.bc.postMessage(Object.assign({}, sm, {deck})); }catch(e){}
  if(Live.relay){
    Live.relay.send("st", sm);
    if(Live.relayDeck !== sm.deckRev){ Live.relay.send("deck", {rev:sm.deckRev, deck}); Live.relayDeck = sm.deckRev; }
    const ids = new Set(); const add = s=>{ if(s && s.bg && s.bg.kind==="image"){ if(s.bg.img) ids.add(s.bg.img); if(s.bg.imgU) ids.add(s.bg.imgU); } };
    add(sm.cur); deck.forEach(add); if(sm.logo) ids.add(sm.logo);
    ids.forEach(id=>{ if(id && S.imgs[id] && !Live.relayImgs.has(id)){ Live.relayImgs.add(id); Live.relay.send("img/"+id, {data:S.imgs[id]}); } });
  }
  if(Live.room) Live.room.emit("st", fitRoom(sm)).catch(()=>{});
  dbWrite(sm, deck);
}
async function dbWrite(sm, deck){
  if(!Live.db) return;
  Live.wantWrite = {sm, deck};
  if(Live.writing) return;
  Live.writing = true;
  while(Live.wantWrite){
    const {sm, deck} = Live.wantWrite; Live.wantWrite = null;
    // 1º o que está no ar (pequeno, rápido)
    try{ await Live.db.doc("live/"+Live.code).set(JSON.parse(JSON.stringify(sm))); }catch(e){ console.warn("live db", e); await new Promise(r=>setTimeout(r, 800)); if(!Live.wantWrite) Live.wantWrite = {sm, deck}; continue; }
    // 2º o deck, só quando mudou
    if(Live.deckSent !== sm.deckRev){ try{ await Live.db.doc("livedeck/"+Live.code).set({rev:sm.deckRev, deck:JSON.parse(JSON.stringify(deck))}); Live.deckSent = sm.deckRev; }catch(e){ console.warn("live deck", e); } }
    // 3º imagens, uma a uma, sem travar o resto
    const ids = new Set(); if(sm.cur && sm.cur.bg && sm.cur.bg.kind==="image"){ ids.add(sm.cur.bg.img); if(sm.cur.bg.imgU) ids.add(sm.cur.bg.imgU); }
    deck.forEach(s=>{ if(s.bg && s.bg.kind==="image"){ ids.add(s.bg.img); if(s.bg.imgU) ids.add(s.bg.imgU); } }); if(sm.logo) ids.add(sm.logo);
    for(const id of ids){ if(Live.wantWrite) break; if(id) await sendImg(id); }
    await new Promise(r=>setTimeout(r, 120));
  }
  Live.writing = false;
}
async function sendImg(id){ if(Live.sentImgs.has(Live.code+id) || !S.imgs[id]) return; Live.sentImgs.add(Live.code+id); try{ await Live.db.doc("liveimg/"+Live.code+"-"+id).set({data:S.imgs[id]}); }catch(e){ Live.sentImgs.delete(Live.code+id); console.warn("img", id, e); } }
async function connect(){
  disconnect();
  try{ Live.bc = new BroadcastChannel("pp-"+Live.code); Live.bc.onmessage = e=>{ if(e.data==="hello") publish(); }; }catch(e){}
  if(window.Relay){ Live.relayImgs = new Set(); Live.relayDeck = null; Live.relay = Relay.open(Live.code, null, ok=>{ Live.relayOk = ok; const d = $("#stDot"); if(d) d.className = "dot" + (ok || Live.roomOk ? " ok" : ""); }); }
  publish();
  clearInterval(Live.beat); Live.beat = setInterval(()=>{ if(Live.on){ if(Live.room) Live.room.emit("st", fitRoom(smallState())).catch(()=>{}); } }, 5000);
  if(!window.claude || !claude.use) return;
  claude.use("db").then(db=>{ Live.dbOk = !!db; if(db){ Live.db = db; publish(); } }).catch(()=>{ Live.dbOk = false; });
  joinRoom(0);
}
async function joinRoom(tries){
  if(!Live.on || Live.room) return;
  try{
    const room = await claude.use("room");
    if(!room) return;
    const r = await room.join("pp-"+Live.code);
    if(!Live.on){ try{ r.leave(); }catch(e){} return; }
    Live.room = r; Live.roomOk = true;
    r.onPeers(ch=>{ const before = Live.peers; Live.peers = ch.peers.length; if(ch.joined.length) publish(); const t = $("#stDot"); if(t) t.className = "dot ok"; if(before!==Live.peers && $("#stConnTxt")) $("#stConnTxt").textContent = `${Live.code.slice(0,3)} ${Live.code.slice(3)}${Live.peers>1?" · "+(Live.peers-1):""}`; });
    r.on("hello", ()=>publish());
    publish();
    const d = $("#stDot"); if(d) d.className = "dot ok";
  }catch(e){ console.warn("room", e); if(tries < 6) setTimeout(()=>joinRoom(tries+1), 3000*(tries+1)); }
}
function disconnect(){ try{ Live.relay && Live.relay.close(); }catch(e){} Live.relay = null; Live.relayOk = false; clearInterval(Live.beat); try{ Live.bc && Live.bc.close(); }catch(e){} Live.bc = null; try{ Live.room && Live.room.leave(); }catch(e){} Live.room = null; Live.roomOk = false; }
async function requestWake(){ try{ Live.wake = await navigator.wakeLock.request("screen"); }catch(e){} }
function releaseWake(){ try{ Live.wake && Live.wake.release(); }catch(e){} Live.wake = null; }
document.addEventListener("visibilitychange", ()=>{ if(document.visibilityState==="visible" && (Live.on || Rx.on)) requestWake(); });

/* ---------- receptores: telão, retorno, faixa ---------- */
const Rx = { on:false, kind:"", code:"", st:null, deck:null, imgs:{}, tick:null, unsub:[], bc:null, room:null, last:0, miss:new Set() };
const RATIO = {"16:9":16/9, "4:3":4/3, "9:16":9/16, "29:9":29/9};
function routeFromHash(){
  const h = (location.hash||"").slice(1);
  const mm = h.match(/^(telao|retorno|faixa|adaptavel|pagina)(?:-(\d{6}))?$/);
  if(mm){ if(Rx.on && Rx.kind===mm[1] && Rx.code===(mm[2]||"")) return true; startRx(mm[1], mm[2]||""); return true; }
  if(h==="palco" && !Live.on){ const id = UI.cur || msgList()[0]?.id; if(id){ setTimeout(()=>startStageHere(id), 50); } return false; }
  if(Rx.on && !mm){ stopRx(); render(); }
  return false;
}
function stopRx(){ try{ Rx.relay && Rx.relay.close(); }catch(e){} Rx.relay = null; Rx.on = false; clearInterval(Rx.tick); Rx.unsub.forEach(f=>{ try{ f(); }catch(e){} }); Rx.unsub = []; try{ Rx.bc && Rx.bc.close(); }catch(e){} try{ Rx.room && Rx.room.leave(); }catch(e){} Rx.room = null; $("#screen")?.remove(); $("#ret")?.remove(); document.removeEventListener("keydown", rxKeys); releaseWake(); }
function rxFs(){ try{ const d = document; if(d.fullscreenElement || d.webkitFullscreenElement){ (d.exitFullscreen||d.webkitExitFullscreen).call(d); } else { const el = d.documentElement; (el.requestFullscreen||el.webkitRequestFullscreen).call(el); } }catch(_){} }
function startRx(kind, code){
  stopRx(); Object.assign(Rx, {on:true, kind, code, st:null, deck:null, last:0, miss:new Set(), cal:null, webSig:"", webKey:"", link:"wait", db:null, perm:null});
  if(!code){ joinScreen(kind); return; }
  if(kind==="retorno"){ const d = document.createElement("div"); d.id = "ret"; document.body.appendChild(d); }
  else { const d = document.createElement("div"); d.id = "screen"; if(kind==="faixa") d.classList.add("chroma"); if(kind==="adaptavel") d.classList.add("adapt"); if(kind==="pagina") d.classList.add("web"); document.body.appendChild(d); }
  drawRx();
  try{ Rx.bc = new BroadcastChannel("pp-"+code); Rx.bc.onmessage = e=>{ if(e.data && e.data.mode){ if(e.data.deck) setDeck({rev:e.data.deckRev, deck:e.data.deck}); applyState(e.data); } }; Rx.bc.postMessage("hello"); }catch(e){}
  rxCloud(code);
  Rx.tick = setInterval(tickRx, 250);
  requestWake();
  const sc = $("#screen") || $("#ret");
  sc.addEventListener("click", e=>{ if(e.target.closest(".wcal")) return; if(e.target.closest("[data-exit]")){ location.hash = Rx.kind; return; }
    if(e.target.closest("[data-reload]")){ location.reload(); return; }
    if(e.target.closest("[data-perm]")){ if(Rx.perm && Rx.perm.manage) Rx.perm.manage().then(()=>location.reload()).catch(()=>rxMsg("Abra o menu de permissões desta página no Claude e libere os dados compartilhados.", 5000)); else rxMsg("Abra o menu de permissões desta página no Claude e libere os dados compartilhados.", 5000); return; }
    if(e.target.closest(".join a, .join button")) return;
    if(!(document.fullscreenElement||document.webkitFullscreenElement)) rxFs(); showCur(); });
  sc.addEventListener("mousemove", showCur);
  document.addEventListener("keydown", rxKeys);
  rxMsg(kind==="pagina" ? "Telão em página web · F: tela cheia · C: calibrar bordas, tamanho e formato da parede · + / − margem · 0 zera" : kind==="adaptavel" ? "Telão adaptável · F: tela cheia · M: formato automático ou do sermão · + / − margem do texto · 0 zera" : "F: tela cheia · clique na tela também · + / − ajusta a margem · 0 zera", 6000);
}
/* ---------- o telão diz na tela se está pronto para receber ----------
   Uma página aberta SEM conta Claude não recebe nada de outro aparelho: a plataforma não entrega dados nem sala ao vivo a visitante sem login.
   Com qualquer conta logada (não precisa ser a do pregador) ela lê a transmissão pela nuvem. No mesmo navegador do Palco, nem isso é preciso. */
function rxLinkHTML(){
  const k = Rx.link || "wait";
  if(k==="cloud") return `<div class="rxlink ok"><i></i>Conectado. Assim que o Palco abrir com este código, o slide aparece aqui.</div>`;
  if(k==="wait") return window.PP_SITE ? `<div class="rxlink"><span class="spin"></span>Conectando ao serviço de transmissão…</div>` : `<div class="rxlink"><span class="spin"></span>Conectando… Se o Claude perguntar se esta página pode usar os dados compartilhados, toque em <b>Permitir</b>.</div>`;
  if(k==="net") return `<div class="rxwarn"><b>Sem conexão com o serviço de transmissão.</b><p>Verifique se este computador está na internet. A tela tenta de novo sozinha; se a rede da igreja bloquear, teste no roteador do celular.</p></div>`;
  if(k==="denied") return `<div class="rxwarn"><b>Falta permitir o acesso aos dados desta página.</b><p>O Claude perguntou se esta página pode usar os dados compartilhados e a resposta foi não. Sem isso, o telão não recebe o Palco.</p><div class="row" style="justify-content:center"><button class="btn gold" type="button" data-perm>Abrir as permissões</button><button class="btn" type="button" data-reload>Recarregar esta tela</button></div></div>`;
  return `<div class="rxwarn"><b>Esta tela não está ligada a uma conta Claude.</b>
    <p>Por isso ela não consegue receber o Palco de outro aparelho: o Claude só entrega a transmissão a um navegador que esteja logado.</p>
    <ol><li>Abra <b>claude.ai</b> neste navegador e entre com <b>qualquer conta</b>. Pode ser uma conta gratuita, só do computador do telão; não precisa ser a do pregador.</li><li>Volte a esta aba e recarregue a página (tecla <b>F5</b>). Deve aparecer “Conectado” em verde. Se você já entrou e este aviso continua, recarregue de novo.</li></ol>
    <p class="sm">Se o Palco estiver aberto neste mesmo navegador, não precisa de conta: a tela conecta sozinha.</p>
    <div class="row" style="justify-content:center"><a class="btn gold" href="https://claude.ai/login" target="_blank" rel="noopener">Abrir o claude.ai para entrar</a></div></div>`;
}
function rxSetLink(k){ if(!Rx.on || Rx.link===k) return; Rx.link = k; if(!Rx.st) drawRx(); }
function rxCloud(code){
  if(window.Relay){
    Rx.relay = Relay.open(code, (k, d)=>{
      if(!Rx.on) return;
      if(k==="st") applyState(d);
      else if(k==="deck") setDeck(d);
      else if(k.startsWith("img/") && d && d.data){ const id = k.slice(4); Rx.imgs[id] = d.data; Rx.miss.delete(id); drawRx(); }
    }, ok=>rxSetLink(ok ? "cloud" : Rx.link==="cloud" ? "cloud" : "wait"), ()=>{ if(Rx.link!=="cloud") rxSetLink("net"); });
    return;
  }
  if(!window.claude || !claude.use){ rxSetLink("none"); return; }
  let slow = setTimeout(()=>{ if(Rx.link==="wait") rxSetLink("none"); }, 14000);   // ninguém respondeu: trata como sem conexão
  claude.use("db").then(db=>{
    if(!Rx.on) return;
    if(!db){ clearTimeout(slow); rxSetLink("none"); return; }
    Rx.db = db;
    const ok = () => { clearTimeout(slow); rxSetLink("cloud"); };
    const bad = e => { console.warn(e); clearTimeout(slow); if(Rx.link!=="cloud") rxSetLink(e && e.code==="not_granted" ? "denied" : "none"); };
    Rx.unsub.push(db.doc("live/"+code).onSnapshot(s=>{ ok(); if(s.exists) applyState(s.data()); }, bad));
    Rx.unsub.push(db.doc("livedeck/"+code).onSnapshot(s=>{ if(s.exists) setDeck(s.data()); }, e=>console.warn(e)));
  }).catch(()=>{ clearTimeout(slow); rxSetLink("none"); });
  claude.use("permissions").then(p=>{ Rx.perm = p || null; }).catch(()=>{});
  rxRoom(0);
}
function showCur(){ const sc = $("#screen") || $("#ret"); if(!sc) return; sc.classList.add("showcursor"); clearTimeout(Rx.cur); Rx.cur = setTimeout(()=>sc.classList.remove("showcursor"), 2500); }
async function rxRoom(tries){
  if(!Rx.on || Rx.room) return;
  try{ const room = await claude.use("room"); if(!room || !Rx.on) return;
    const r = await room.join("pp-"+Rx.code); if(!Rx.on){ try{ r.leave(); }catch(e){} return; }
    Rx.room = r; r.on("st", msg=>{ if(msg.data) applyState(msg.data); }); r.emit("hello", {at:Date.now()}).catch(()=>{});
  }catch(e){ if(tries < 6) setTimeout(()=>rxRoom(tries+1), 3000*(tries+1)); }
}
function rxKeys(e){
  if(!Rx.on || (e.target.closest && e.target.closest("input,textarea,select"))) return;
  const k = e.key;
  if(k==="f"||k==="F"){ e.preventDefault(); rxFs(); }
  else if(rxWeb()){ if(!webKeys(e) && k==="Escape" && !(document.fullscreenElement||document.webkitFullscreenElement)) location.hash = Rx.kind; }
  else if(k==="+"||k==="="){ setMargin(rxMargin()+.5); }
  else if(k==="-"||k==="_"){ setMargin(rxMargin()-.5); }
  else if(k==="0"){ setMargin(0); }
  else if((k==="m"||k==="M") && Rx.kind==="adaptavel"){ const v = LS.get("pp.adaptfmt")==="sermao" ? "auto" : "sermao"; LS.set("pp.adaptfmt", v); drawRx(); rxMsg(v==="auto" ? "Formato automático: o slide se organiza na proporção desta tela" : "Formato do sermão, preenchendo a tela toda", 2200); }
  else if(k==="Escape" && !(document.fullscreenElement||document.webkitFullscreenElement)){ location.hash = Rx.kind; }
}
function rxMargin(){ const v = +LS.get(Rx.kind==="adaptavel" ? "pp.admargin" : "pp.rxmargin"); return isFinite(v) ? v : 0; }
function setMargin(v){ v = Math.max(0, Math.min(15, Math.round(v*2)/2)); LS.set(Rx.kind==="adaptavel" ? "pp.admargin" : "pp.rxmargin", String(v)); fitRx(); rxMsg(v ? (Rx.kind==="adaptavel" ? `Margem do texto: ${v}% em cada lado (o fundo continua na tela toda)` : `Margem de segurança: ${v}% em cada lado`) : "Sem margem: imagem no tamanho total da tela", 1800); }
function rxMsg(t, ms){ const sc = $("#screen"); if(!sc) return; let el = sc.querySelector(".rxmsg"); if(!el){ el = document.createElement("div"); el.className = "rxmsg"; sc.appendChild(el); } el.textContent = t; el.classList.remove("off"); clearTimeout(Rx.msgT); Rx.msgT = setTimeout(()=>el.classList.add("off"), ms||2000); }
/* o quadro cabe inteiro na tela, na proporção do slide, igual ao Palco: nada é cortado */
/* Telão adaptável: escolhe o formato mais próximo da proporção da tela (ou o do sermão, tecla M) */
function adaptFmt(){
  if(LS.get("pp.adaptfmt")==="sermao" && Rx.st && RATIO[Rx.st.fmt]) return Rx.st.fmt;
  const r = window.innerWidth / Math.max(1, window.innerHeight);
  let best = "16:9", d = 1e9; for(const [f, v] of Object.entries(RATIO)){ const e = Math.abs(Math.log(r/v)); if(e < d){ d = e; best = f; } }
  return best;
}
function fitAdapt(sc){
  const fr = sc.querySelector(".sframe"); if(!fr) return;
  const fmt = fr.dataset.fmt || "16:9", r = RATIO[fmt] || 16/9, mg = rxMargin()/100;
  const W = window.innerWidth, H = window.innerHeight;
  // caixa do conteúdo: a altura toda da tela; a largura toda, a menos que a tela seja mais larga que o formato
  const h = Math.floor(H*(1-2*mg)), w = Math.floor(Math.min(W*(1-2*mg), h*r));
  Object.assign(fr.style, {width:w+"px", height:h+"px", top:Math.floor((H-h)/2)+"px", aspectRatio:"auto"});
  fr.classList.add("fit");
  // fundo do slide estendido para a tela inteira
  const sl = fr.querySelector(".slide"); let bg = sc.querySelector(".adbg");
  if(!bg){ bg = document.createElement("div"); bg.className = "adbg"; sc.prepend(bg); }
  if(!sl){ bg.style.background = "#000"; bg.innerHTML = ""; return; }
  if(sl.dataset.bgdone) return;
  const cs = getComputedStyle(sl);
  bg.style.background = ""; bg.style.backgroundColor = cs.backgroundColor; bg.style.backgroundImage = cs.backgroundImage === "none" ? "" : cs.backgroundImage.replace(/(\d+(?:\.\d+)?)px (\d+(?:\.\d+)?)px at/g, (m,a,b)=>`${(+a*W/w).toFixed(0)}px ${(+b*W/w).toFixed(0)}px at`);
  const im = sl.querySelector(":scope > .bgimg"); bg.innerHTML = im ? im.outerHTML : "";
  sl.style.setProperty("background", "transparent", "important"); sl.dataset.bgdone = "1";
}
function fitRx(){
  const sc = $("#screen"); if(!sc) return;
  if(Rx.kind==="adaptavel") return fitAdapt(sc);
  const fr = sc.querySelector(".sframe"); if(!fr) return;
  const fmt = Rx.kind==="faixa" ? "16:9" : (Rx.st && Rx.st.fmt) || "16:9", r = RATIO[fmt] || 16/9, mg = rxMargin()/100;
  const W = window.innerWidth * (1 - 2*mg), H = window.innerHeight * (1 - 2*mg);
  const w = Math.floor(Math.min(W, H*r)), h = Math.floor(w / r);
  fr.classList.add("fit"); fr.style.width = w+"px"; fr.style.height = h+"px"; fr.style.aspectRatio = "auto";
}
const rxRefit = ()=>{ if(!Rx.on) return; if(rxWeb()){ drawRx(); webCalDraw(); } else if(Rx.kind==="adaptavel") drawRx(); else fitRx(); };
window.addEventListener("resize", rxRefit);
["fullscreenchange","webkitfullscreenchange"].forEach(ev=>document.addEventListener(ev, ()=>setTimeout(rxRefit, 60)));
function setDeck(d){ if(!d || !d.deck) return; if(Rx.deck && Rx.deck.rev && d.rev && d.rev < Rx.deck.rev) return; Rx.deck = {rev:d.rev||0, deck:d.deck}; loadRxImgs(); drawRx(); }
function applyState(d){
  if(!d || !d.mode) return;
  if(Rx.st && d.at && Rx.st.at && d.at < Rx.st.at) return; // mais antigo: ignora
  const keep = Rx.st || {};
  // a sala pode mandar versão enxuta: completa com o que já temos
  if(d.lite){ d = Object.assign({}, d); if(keep.cur && keep.idx===d.idx && keep.part===d.part) d.cur = keep.cur; }
  if(!d.brand && keep.brand) d = Object.assign({}, d, {brand:keep.brand});
  Rx.st = clone(d); Rx.last = Date.now(); loadRxImgs(); drawRx();
}
async function loadRxImgs(){
  const st = Rx.st; const ids = new Set();
  const add = s=>{ if(s && s.bg && s.bg.kind==="image"){ if(s.bg.img) ids.add(s.bg.img); if(s.bg.imgU) ids.add(s.bg.imgU); } };
  if(st){ add(st.cur); if(st.logo) ids.add(st.logo); }
  if(Rx.deck) Rx.deck.deck.forEach(add);
  for(const id of ids){ if(Rx.imgs[id]) continue; if(S.imgs[id]){ Rx.imgs[id] = S.imgs[id]; continue; } Rx.miss.add(id); }
  if(!Rx.db || Rx.loadingImgs) return;
  Rx.loadingImgs = true;
  for(const id of [...Rx.miss]){ if(Rx.imgs[id]){ Rx.miss.delete(id); continue; } try{ const d = await Rx.db.doc("liveimg/"+Rx.code+"-"+id).get(); if(d.exists && d.data().data){ Rx.imgs[id] = d.data().data; Rx.miss.delete(id); drawRx(); } }catch(e){} }
  Rx.loadingImgs = false;
}
function rxDeck(){ return Rx.deck ? Rx.deck.deck : (Rx.st && Rx.st.deck) || []; }
function rxSlide(){
  const st = Rx.st; if(!st) return null;
  if(st.live===false || st.mode==="black") return null;
  if(st.mode==="logo") return newSlide({type:"logo", title:st.church, subtitle:st.tagline});
  if(st.mode==="cd") return newSlide({type:"countdown", title:"O culto começa em", text:mmss(Math.max(0, st.cd-Date.now())), subtitle:st.church});
  if(st.cur) return newSlide(st.cur); // exatamente o que está no Palco
  const cur = rxDeck()[st.idx];
  if(st.overlay) return overlaySlide(st.overlay, cur);
  return cur ? partView(cur, st.part||0) : null;
}
/* formato "Auto" do sermão: o telão comum se comporta como o telão em página web (ocupa a janela toda, sem proporção fixa) */
function rxWeb(){ return Rx.kind==="pagina" || (Rx.kind==="telao" && !!Rx.st && Rx.st.fmt==="Auto"); }
function drawRx(){
  const st = Rx.st;
  if(Rx.kind==="retorno") return drawRet();
  const sc = $("#screen"); if(!sc) return;
  const msg = sc.querySelector(".rxmsg");
  if(!st){ sc.innerHTML = `<div class="join"><div style="font:700 22px/1.2 var(--display);color:#7BDCFB">PresenterPro · ${Rx.kind==="faixa"?"Faixa":Rx.kind==="adaptavel"?"Telão adaptável":Rx.kind==="pagina"?"Telão em página web":"Telão"}</div><div>Aguardando o Palco com o código</div><div style="font:700 42px/1 var(--display);letter-spacing:.2em">${Rx.code}</div>${rxLinkHTML()}<div class="muted small" style="color:#7F8DA0">Abra o modo Palco no aparelho do pregador. Clique ou aperte F para tela cheia. Esc para sair.</div><button class="btn" data-exit style="justify-self:center">Sair</button></div>`; if(msg) sc.appendChild(msg); Rx.webSig = ""; Rx.webKey = ""; return; }
  const web = rxWeb();
  if(web !== sc.classList.contains("web")){ // o Palco trocou entre formato automático e proporção fixa
    sc.classList.toggle("web", web); sc.classList.remove("cal"); Rx.cal = null; Rx.webSig = ""; Rx.webKey = "";
    sc.querySelectorAll(".sframe,.wp,.wcal,.hint").forEach(e=>e.remove());
    if(web) rxMsg("Formato automático: a página se ajusta sozinha a esta tela · F: tela cheia · C: calibrar bordas e tamanho", 6000);
  }
  if(web) return drawWeb();
  const s = rxSlide(), lt = Rx.kind==="faixa", ad = Rx.kind==="adaptavel", fmt = lt ? "16:9" : ad ? adaptFmt() : st.fmt;
  if(lt && s && (s.type==="logo" || s.type==="countdown")){ sc.innerHTML = ""; if(msg) sc.appendChild(msg); return; }
  sc.innerHTML = frame(s, fmt, st.theme, {imgs:Rx.imgs, lt, logoImg: Rx.imgs[st.logo], settings: Object.assign(settings(), st.brand||{}), attrs:`data-fmt="${fmt}"`}) + `<span class="hint" data-exit title="Sair do telão">${Rx.code}</span>`;
  if(msg) sc.appendChild(msg);
  fitRx();
}
function drawRet(){
  const r = $("#ret"), st = Rx.st; if(!r) return;
  if(!st){ r.innerHTML = `<div class="join" style="margin:auto"><div style="font:700 22px/1.2 var(--display);color:#7BDCFB">Retorno de palco</div><div>Aguardando o Palco · código <b>${Rx.code}</b></div>${rxLinkHTML()}<button class="btn" data-exit style="justify-self:center">Sair</button></div>`; return; }
  const dk = rxDeck(), cs = dk[st.idx], nx = cs && cs.parts && (st.part||0) < cs.parts.length-1 ? partView(cs, (st.part||0)+1) : dk[st.idx+1];
  r.innerHTML = `<div class="row" style="justify-content:space-between;align-items:center"><div class="rnote">${esc(st.topic||"")}</div><div class="clock" id="rclock"></div></div>
  <div class="rgrid"><div style="display:grid;gap:1.4vw;align-content:start"><div class="rtimer" id="rtimer"></div>${frame(rxSlide(), st.fmt, st.theme, {imgs:Rx.imgs, logoImg:Rx.imgs[st.logo]})}</div>
  <div style="display:grid;gap:1vw;align-content:start"><div style="font:600 1.2vw/1 var(--display);letter-spacing:.1em;text-transform:uppercase;color:#7F8DA0">Próximo</div>${nx?frame(nx, st.fmt, st.theme, {imgs:Rx.imgs}):`<div style="color:#7F8DA0">Fim</div>`}<div style="color:#7F8DA0;font:600 1.3vw/1.3 var(--display)">${st.idx+1} / ${st.n||dk.length}</div><span class="hint" data-exit style="color:#3b4a5e;cursor:pointer">Sair</span></div></div>`;
  tickRx();
}
/* ---------- Telão em página web ----------
   Cada slide é uma página que ocupa a janela inteira e se organiza pelo tamanho real dela (largura × altura), como um site moderno:
   sem proporção fixa, sem faixa preta, e o texto encolhe sozinho até caber. A calibração (tecla C) fica salva neste computador:
   margem de cada borda, tamanho do texto e o formato real da parede, para compensar quando o projetor estica ou espreme a imagem. */
const WEB_WALLS = [["auto","Automático (igual à janela)"],["29:9","3480×1080 (29:9)"],["32:9","32:9 (dois 16:9)"],["16:9","16:9"],["4:3","4:3"]];
const WALL_R = {"29:9":29/9, "32:9":32/9, "16:9":16/9, "4:3":4/3};
const WCAL = [["l","Borda esquerda"],["r","Borda direita"],["t","Borda de cima"],["b","Borda de baixo"],["size","Tamanho do texto"],["wall","Formato real da parede"],["k","Ajuste fino da largura"]];
function webCal(){ const d = {l:0, r:0, t:0, b:0, wall:"auto", k:0, size:100}, v = LS.get("pp.webcal"); return v && typeof v==="object" ? Object.assign(d, v) : d; }
/* quanto a parede estica a imagem na horizontal em relação à janela (1 = não estica) */
function webStretch(c){
  const r = window.innerWidth / Math.max(1, window.innerHeight);
  const k = (c.wall!=="auto" && WALL_R[c.wall] ? WALL_R[c.wall]/r : 1) * (1 + (c.k||0)/100);
  return Math.max(.4, Math.min(3, k));
}
function webLogo(s, L, st){
  const b = Object.assign(settings(), st.brand||{});
  if(!b.logoOn || b.logoOn==="none" || s.type==="logo" || s.type==="countdown" || (s.type==="cover" && b.logoOn==="nocover")) return "";
  const src = L.dark || (!L.ap && (s.type==="opener" || s.type==="sub" || s.type==="cover")) ? (b.logoDark==="color" ? BRAND_PV.color : BRAND_PV.white) : (b.logoLight==="black" ? BRAND_PV.black : BRAND_PV.color);
  return `<img class="wp-logo ${b.logoPos||"br"}" src="${src}" alt="" style="--lg:${+b.logoSize||3.4}">`;
}
function webBody(s, st){
  const t = s.type, I = (h, cls, i) => `<div class="wi ${cls}" style="--i:${i}">${h}</div>`;
  let h = "", align = s.align || "center", maxF = 1.4;
  if(t==="cover"){ h = I(`<span class="${s.tone==="prata"?"prata":"ouro"}">${esc(s.title)}</span>`, "wp-cov", 0) + (s.subtitle ? I(sigHTML(s.subtitle), "wp-sig", 1) : ""); align = "center"; maxF = 1.25; }
  else if(t==="opener"){ h = `<div class="wp-split"><div class="wi wp-num" style="--i:0">${String(s.num||1).padStart(2,"0")}</div><div class="wi wp-bar" style="--i:1"></div><div class="wp-col">${I(esc(s.subtitle || "Tópico "+(s.num||1)), "wp-kick", 2)}${I(esc(s.title), "wp-h1", 3)}${s.ref ? I(`<i></i>${esc(s.ref)}`, "wp-refline", 4) : ""}</div></div>`; align = "center"; maxF = 1.25; }
  else if(t==="sub"){ h = `<div class="wp-stack">` + I(`<i></i>Tópico ${String(s.tnum||1).padStart(2,"0")} · ${esc(s.subtitle||"")}`, "wp-kick2", 0) + `<div class="wp-split"><div class="wi wp-snum" style="--i:1">${s.num||1}</div><div class="wp-col">${I(`Subtópico ${s.num||1}${s.total?` de ${s.total}`:""}`, "wp-kick", 2)}${I(esc(s.title), "wp-h1", 3)}</div></div>` + (s.total>1 ? I(Array.from({length:s.total}, (_,k)=>`<b class="${k+1===s.num?"on":k+1<s.num?"past":""}"></b>`).join(""), "wp-dots", 4) : "") + `</div>`; align = "center"; maxF = 1.25; }
  else if(t==="verse") h = I(s.text ? "“"+esc(s.text)+"”" : "", "wp-verse", 0) + I(esc(s.ref), "wp-ref", 1);
  else if(t==="key") h = (s.title ? I(esc(s.title), "wp-ref", 0) : "") + I(esc(s.text), "wp-key", 1) + I("", "wp-rule", 2);
  else if(t==="question") h = I(esc(s.title||"Pense nisto"), "wp-ref", 0) + I(esc(s.text), "wp-key q", 1);
  else if(t==="title") h = I(esc(s.title), "wp-title", 0) + I("", "wp-rule", 1) + (s.subtitle ? I(esc(s.subtitle), "wp-sub", 2) : "");
  else if(t==="text") h = (s.title ? I(esc(s.title), "wp-title sm", 0) : "") + (s.subtitle ? I(esc(s.subtitle), "wp-ref", 1) : "") + (s.text ? I(esc(s.text), "wp-text", 2) : "");
  else if(t==="image") h = (s.title ? I(esc(s.title), "wp-title", 0) : "") + (s.text ? I(esc(s.text), "wp-text", 1) : "");
  else if(t==="logo"){ const li = st.logo ? Rx.imgs[st.logo] : null; h = li ? I(`<img src="${li}" alt="">`, "wp-logoimg", 0) + I(esc(s.subtitle), "wp-sub caps", 1) : I(esc(s.title), "wp-title acc", 0) + I(esc(s.subtitle), "wp-sub caps", 1); align = "center"; maxF = 1.2; }
  else if(t==="countdown"){ h = I(esc(s.title), "wp-ref", 0) + I(`<span class="cd">${esc(s.text)}</span>`, "wp-cd", 1) + I(esc(s.subtitle), "wp-sub", 2); align = "center"; maxF = 1.2; }
  return {html:h, align, maxF};
}
/* o texto cresce ou encolhe até ocupar bem a página, sem nunca passar da área segura */
function webFit(pg){
  const box = pg.querySelector(".wp-box"), fit = pg.querySelector(".wp-fit"); if(!box || !fit) return;
  const cs = getComputedStyle(box), bh = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom), bw = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), maxF = +pg.dataset.maxf || 1.2;
  const ok = f => { box.style.setProperty("--fs", f); return fit.offsetHeight <= bh*(f>1 ? .68 : .86) + 1 && fit.scrollWidth <= bw + 1; };
  let lo, hi; if(ok(1)){ lo = 1; hi = maxF; } else { lo = .25; hi = 1; }
  for(let i=0; i<7; i++){ const mid = (lo+hi)/2; if(ok(mid)) lo = mid; else hi = mid; }
  box.style.setProperty("--fs", lo.toFixed(3));
}
function drawWeb(force){
  const sc = $("#screen"), st = Rx.st; if(!sc || !st) return;
  const s = rxSlide(), c = webCal(), W = window.innerWidth, H = Math.max(1, window.innerHeight), k = webStretch(c), VW = W*k;
  const L = s ? look(s, st.theme) : null;
  const imgId = L && L.img ? (VW/H > 2.4 && L.imgU ? L.imgU : L.img) : "", imgData = imgId ? (Rx.imgs[imgId] || S.imgs[imgId] || Rx.imgs[L.img] || S.imgs[L.img] || null) : null;
  const key = JSON.stringify([s ? [s.type, s.title, s.subtitle, s.type==="countdown" ? "" : s.text, s.ref, s.bg, s.num, s.total, s.tnum, s.tone, s.align, s.size, s.font, s.ink, s.kick, s.topic] : 0, st.theme]);
  const sig = key + JSON.stringify([st.brand||0, !!imgData, !!(st.logo && Rx.imgs[st.logo]), c, W, H, !!Rx.cal]);
  if(sig===Rx.webSig && !force) return;
  const still = key===Rx.webKey;       // mesma página (só mudou a janela, a calibração ou chegou a imagem): troca sem animar de novo
  Rx.webSig = sig; Rx.webKey = key;
  const j = sc.querySelector(".join"); if(j) j.remove();
  const land = VW >= H, u = (land ? Math.min(VW/100, H/45) : Math.min(VW/56, H/90)) * (c.size||100)/100;
  const x0 = VW*c.l/100, y0 = H*c.t/100, sw = Math.max(50, VW*(1-(c.l+c.r)/100)), sh = Math.max(50, H*(1-(c.t+c.b)/100));
  if(s && L.ap){
    const pg = document.createElement("div");
    pg.className = "wp wp-ap" + (still ? " still" : "");
    pg.style.cssText = `width:${VW}px;height:${H}px;transform:scaleX(${(1/k).toFixed(5)});--u:${u.toFixed(3)}px`;
    const cd = Math.round(sh*.5);
    pg.innerHTML = slideEl(s, st.theme, {imgs:Rx.imgs, logoImg: st.logo ? Rx.imgs[st.logo] : null, settings: Object.assign(settings(), st.brand||{}), fmt: VW/H > 2.4 ? "29:9" : "16:9", web:{q:u, l:x0, t:y0, r:Math.max(0, VW-x0-sw), b:Math.max(0, H-y0-sh)}})
      + `<div class="wp-safe" style="left:${x0}px;top:${y0}px;width:${sw}px;height:${sh}px;pointer-events:none">${Rx.cal ? `<div class="wp-test"><i class="h"></i><i class="v"></i><b style="width:${cd}px;height:${cd}px"></b><em>Esta moldura deve aparecer inteira · o círculo deve aparecer redondo</em></div>` : ""}</div>`;
    const old = [...sc.querySelectorAll(".wp")];
    sc.insertBefore(pg, sc.firstChild);
    apFitAll();
    old.forEach(o=>{ if(still) o.remove(); else { o.classList.add("out"); setTimeout(()=>o.remove(), 520); } });
    if(!sc.querySelector(".hint")) sc.insertAdjacentHTML("beforeend", `<span class="hint" data-exit title="Sair do telão">${Rx.code}</span>`);
    return;
  }
  const designed = s && (s.type==="opener" || s.type==="sub"), B = s ? webBody(s, st) : null;
  const bg = !s ? "#000" : designed && !imgData ? (s.type==="opener" ? "radial-gradient(70% 95% at 86% 24%,#13428F 0%,#061837 58%,#030C1E 100%)" : "radial-gradient(80% 105% at 18% 88%,#123E86 0%,#061837 55%,#030C1E 100%)") : L.css;
  const dim = !imgData ? "" : s.type==="opener" ? "linear-gradient(90deg,rgba(3,12,30,.92) 0%,rgba(6,24,55,.72) 45%,rgba(6,24,55,.35) 100%)" : s.type==="sub" ? "linear-gradient(90deg,rgba(3,12,30,.9) 0%,rgba(6,24,55,.6) 60%,rgba(6,24,55,.4) 100%)" : s.type==="cover" ? "linear-gradient(180deg,rgba(3,12,30,.5) 0%,rgba(3,12,30,.08) 42%,rgba(3,12,30,.25) 100%)" : `rgba(0,0,0,${L.dim})`;
  const pg = document.createElement("div");
  pg.className = "wp" + (still ? " still" : "") + (land ? "" : " tall") + (s ? " t-"+s.type : " t-black");
  pg.style.cssText = `width:${VW}px;height:${H}px;transform:scaleX(${(1/k).toFixed(5)});--u:${u.toFixed(3)}px;` + (s ? `--ink:${designed || imgData ? "#FFFFFF" : L.ink};--acc:${L.accent};--rule:${L.rule};font-family:${L.font.replace(/"/g,"'")};font-size:${u.toFixed(3)}px` : "");
  if(B) pg.dataset.maxf = B.maxF * (s.size||1);
  const cd = Math.round(sh*.5);
  pg.innerHTML = `<div class="wp-bg" style="background:${bg}"></div>${imgData ? `<div class="wp-img" style="background-image:url('${imgData}')"></div><div class="wp-dim" style="background:${dim}"></div>` : ""}${s && !imgData && (designed || L.dark) ? `<div class="wp-glow"></div>` : ""}
  <div class="wp-safe" style="left:${x0}px;top:${y0}px;width:${sw}px;height:${sh}px">${s ? `<div class="wp-box ${B.align}"><div class="wp-fit">${B.html}</div></div>${webLogo(s, L, st)}` : ""}${Rx.cal ? `<div class="wp-test"><i class="h"></i><i class="v"></i><b style="width:${cd}px;height:${cd}px"></b><em>Esta moldura deve aparecer inteira · o círculo deve aparecer redondo</em></div>` : ""}</div>`;
  const old = [...sc.querySelectorAll(".wp")];
  sc.insertBefore(pg, sc.firstChild);
  webFit(pg);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(()=>{ if(pg.isConnected) webFit(pg); });
  old.forEach(o=>{ if(still) o.remove(); else { o.classList.add("out"); setTimeout(()=>o.remove(), 520); } });
  if(!sc.querySelector(".hint")) sc.insertAdjacentHTML("beforeend", `<span class="hint" data-exit title="Sair do telão">${Rx.code}</span>`);
}
/* painel de calibração: setas escolhem e ajustam; fica salvo neste computador */
function webCalStep(d){
  const c = webCal(), key = WCAL[Rx.cal.i][0];
  if(d===0){ c[key] = key==="wall" ? "auto" : key==="size" ? 100 : 0; }
  else if(key==="wall"){ const ks = WEB_WALLS.map(x=>x[0]); c.wall = ks[(Math.max(0, ks.indexOf(c.wall)) + (d>0?1:-1) + ks.length) % ks.length]; }
  else if(key==="size") c.size = Math.max(50, Math.min(180, (c.size||100) + d*5));
  else if(key==="k") c.k = Math.max(-50, Math.min(100, (c.k||0) + d));
  else c[key] = Math.max(0, Math.min(25, Math.round(((c[key]||0) + d*.5)*2)/2));
  LS.set("pp.webcal", c);
}
function webCalDraw(){
  const p = $("#screen .wcal"); if(!p || !Rx.cal) return;
  const c = webCal(), W = window.innerWidth, H = window.innerHeight, fs = !!(document.fullscreenElement || document.webkitFullscreenElement);
  const val = key => key==="wall" ? (WEB_WALLS.find(x=>x[0]===c.wall) || WEB_WALLS[0])[1] : key==="size" ? (c.size||100)+"%" : key==="k" ? ((c.k||0)>0?"+":"")+(c.k||0)+"%" : (c[key]||0)+"%";
  let multi = false; try{ multi = !!(window.screen && screen.isExtended); }catch(e){}
  p.innerHTML = `<div class="wcal-h"><b>Calibrar esta tela</b><span>Esta janela: <b>${W} × ${H}</b> px · proporção ${(W/Math.max(1,H)).toFixed(2)} : 1 · monitor ${screen.width} × ${screen.height} · tela cheia: ${fs?"sim":"não (aperte F)"}</span></div>
  <div class="wcal-g">${WCAL.map(([key,l],i)=>`<button type="button" class="wcal-i ${i===Rx.cal.i?"on":""}" data-ci="${i}"><small>${l}</small><b>${esc(val(key))}</b></button>`).join("")}</div>
  <div class="wcal-f"><span><kbd>←</kbd> <kbd>→</kbd> escolhe o item · <kbd>↑</kbd> <kbd>↓</kbd> ajusta · <kbd>0</kbd> zera o item · <kbd>C</kbd> ou <kbd>Enter</kbd> conclui</span><span><button type="button" data-cd="-1" aria-label="Diminuir">−</button><button type="button" data-cd="1" aria-label="Aumentar">+</button><button type="button" data-cr="1">Zerar tudo</button><button type="button" data-cx="1" class="ok">Concluir</button></span></div>
  <p>A moldura amarela precisa aparecer inteira na parede: se um lado estiver cortado, aumente a borda daquele lado. O círculo precisa aparecer redondo: se estiver achatado ou esticado, escolha o <b>formato real da parede</b> (para o telão de dois projetores, 3480×1080) ou use o ajuste fino.${multi ? " Este computador tem mais de um monitor: a tela cheia do navegador ocupa só o monitor em que a janela está." : ""} Se a parede é 3480×1080 e a janela acima mostra perto de 1920×1080, o navegador está em um só projetor ou o programa de blend está esticando a imagem.</p>`;
}
function webCalOpen(on){
  const sc = $("#screen"); if(!sc) return;
  if(!on){ Rx.cal = null; const p = sc.querySelector(".wcal"); if(p) p.remove(); sc.classList.remove("cal"); drawWeb(true); rxMsg("Calibração salva neste computador", 1800); return; }
  if(!Rx.st) return rxMsg("Abra o Palco primeiro: a calibração aparece sobre o slide.", 2600);
  Rx.cal = {i:0}; sc.classList.add("cal");
  const p = document.createElement("div"); p.className = "wcal"; sc.appendChild(p);
  p.addEventListener("click", e=>{
    e.stopPropagation();
    if(e.target.closest("[data-cx]")) return webCalOpen(false);
    const it = e.target.closest("[data-ci]"); if(it) Rx.cal.i = +it.dataset.ci;
    const d = e.target.closest("[data-cd]"); if(d) webCalStep(+d.dataset.cd);
    if(e.target.closest("[data-cr]")) LS.set("pp.webcal", {});
    webCalDraw(); drawWeb(true);
  });
  webCalDraw(); drawWeb(true);
}
/* teclas do telão em página web; devolve true quando tratou a tecla */
function webKeys(e){
  const k = e.key;
  if(Rx.cal){
    if(k==="ArrowLeft" || k==="ArrowRight"){ Rx.cal.i = (Rx.cal.i + (k==="ArrowRight"?1:-1) + WCAL.length) % WCAL.length; webCalDraw(); }
    else if(["ArrowUp","ArrowDown","+","=","-","_"].includes(k)){ webCalStep(k==="ArrowUp" || k==="+" || k==="=" ? 1 : -1); webCalDraw(); drawWeb(true); }
    else if(k==="0"){ webCalStep(0); webCalDraw(); drawWeb(true); }
    else if(k==="c" || k==="C" || k==="Enter" || k==="Escape") webCalOpen(false);
    else return false;
    e.preventDefault(); return true;
  }
  if(k==="c" || k==="C"){ webCalOpen(true); return true; }
  if(["+","=","-","_","0"].includes(k)){
    const c = webCal(), d = k==="0" ? null : (k==="+" || k==="=" ? .5 : -.5);
    ["l","r","t","b"].forEach(x=>{ c[x] = d===null ? 0 : Math.max(0, Math.min(25, (c[x]||0) + d)); });
    LS.set("pp.webcal", c); drawWeb(true); rxMsg(d===null ? "Sem margem: a página ocupa a janela toda" : `Margem: esquerda ${c.l}% · direita ${c.r}% · cima ${c.t}% · baixo ${c.b}%  (C ajusta cada borda)`, 2200);
    return true;
  }
  return false;
}

/* rede de segurança: se nada chegou há 6 s, busca na nuvem; imagens faltando são tentadas de novo */
async function rxPoll(){
  const now = Date.now(); if(!Rx.db || Rx.polling || now - (Rx.pollAt||0) < 3000) return;
  if(now - Rx.last < 6000 && !Rx.miss.size) return;
  Rx.polling = true; Rx.pollAt = now;
  try{
    if(now - Rx.last >= 6000){ const a = await Rx.db.doc("live/"+Rx.code).get(); if(a.exists) applyState(a.data()); if(!Rx.deck){ const b = await Rx.db.doc("livedeck/"+Rx.code).get(); if(b.exists) setDeck(b.data()); } Rx.last = Date.now(); }
    if(Rx.miss.size) loadRxImgs();
  }catch(e){}
  Rx.polling = false;
}
function tickRx(){
  rxPoll();
  const st = Rx.st; if(!st) return;
  const t = st.timer || {acc:0}, el = (t.acc||0) + (t.running ? Date.now()-t.start : 0), f = el/(st.total||1);
  if(Rx.kind==="retorno"){
    const tm = $("#rtimer"); if(tm){ tm.textContent = mmss(el); tm.style.background = f>=1?"#E5484D":f*100>=st.bad?"#C0392B":f*100>=st.warn?"#C08A1E":"#13223A"; tm.style.color = f*100>=st.warn && f*100<st.bad ? "#1A1205" : "#fff"; }
    const c = $("#rclock"); if(c) c.textContent = new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}) + " · restam " + mmss(st.total - el);
    $("#ret").classList.toggle("over", f>=1);
  }
  if(st.mode==="cd"){ const e = $("#screen .cd, #ret .cd"); if(e) e.textContent = mmss(Math.max(0, st.cd-Date.now())); }
}
function joinScreen(kind){
  const d = document.createElement("div"); d.id = "screen"; d.classList.add("showcursor"); document.body.appendChild(d);
  d.innerHTML = `<div class="join"><div style="font:700 22px/1.2 var(--display);color:#7BDCFB">Conectar ${kind==="retorno"?"retorno de palco":kind==="faixa"?"faixa de transmissão":kind==="adaptavel"?"telão adaptável":kind==="pagina"?"telão em página web":"telão"}</div><div>Digite o código de 6 dígitos que o pregador passar</div><input id="jc" inputmode="numeric" maxlength="6" autocomplete="off" aria-label="Código" value="${esc(LS.get("pp.lastcode")||"")}"><button class="btn gold" id="jok" style="justify-self:center">Conectar</button><button class="btn ghost" data-exit style="justify-self:center;color:#7F8DA0">Abrir o PresenterPro completo</button></div>`;
  const go = ()=>{ const v = $("#jc").value.replace(/\D/g,""); if(v.length===6){ LS.set("pp.lastcode", v); location.hash = kind+"-"+v; } else toast("O código tem 6 dígitos.", true); };
  $("#jok").onclick = go; $("#jc").onkeydown = e=>{ if(e.key==="Enter") go(); }; setTimeout(()=>$("#jc")?.focus(), 50);
  d.addEventListener("click", e=>{ if(e.target.closest("[data-exit]")){ location.hash = ""; stopRx(); render(); } });
}

/* ---------- tela Projeção ---------- */
Views.projetar = el => {
  const code = liveCode(), url = ARTIFACT_URL ? ARTIFACT_URL+"#telao-"+code : "";
  el.innerHTML = `<div class="vhead"><div><h1>Telão e projeção</h1><p>O aparelho do pregador vira o Palco; outras telas recebem tudo em tempo real pelo código.</p></div><button class="btn gold" id="pjStart">${ic("play")}Abrir o Palco</button></div>
  <div class="grid g2">
    <div class="card"><div class="eyebrow">Seu código de projeção</div><div style="font:700 52px/1.1 var(--display);letter-spacing:.16em;margin:8px 0">${code}</div>
      <p class="muted small">O código é fixo: configure o computador do telão uma vez e use em todos os cultos.</p>
      <div class="row"><button class="btn" id="pjNew">Gerar outro código</button></div>${url?`<div id="pjqr" style="background:#fff;padding:10px;border-radius:10px;width:max-content;margin-top:12px"></div>`:""}</div>
    <div class="card"><h3>Usar este aparelho como…</h3>
      <div class="grid" style="gap:8px">
        <button class="btn" data-rx="telao" style="justify-content:flex-start;padding:12px;white-space:normal;text-align:left">${ic("cast")}<span><b>Telão</b> · tela limpa para o público</span></button>
        <button class="btn" data-rx="adaptavel" style="justify-content:flex-start;padding:12px;white-space:normal;text-align:left">${ic("cast")}<span><b>Telão adaptável</b> · preenche a tela toda, sem faixa preta, em qualquer resolução</span></button>
        <button class="btn" data-rx="pagina" style="justify-content:flex-start;padding:12px;white-space:normal;text-align:left;border-color:var(--rosa);background:var(--rosa-cl)">${ic("cast")}<span><b>Telão em página web</b> <span class="chip" style="margin-left:4px">novo</span> · cada slide é uma página que se ajusta à janela, em qualquer projetor; com calibração da parede (tecla C)</span></button>
        <button class="btn" data-rx="retorno" style="justify-content:flex-start;padding:12px;white-space:normal;text-align:left">${ic("clock")}<span><b>Retorno de palco</b> · relógio, slide atual e próximo</span></button>
        <button class="btn" data-rx="faixa" style="justify-content:flex-start;padding:12px;white-space:normal;text-align:left">${ic("slides")}<span><b>Faixa para transmissão</b> · fundo verde para o OBS ou mesa de corte</span></button>
      </div>
      <div class="row" style="margin-top:12px"><input class="in" id="pjCode" placeholder="Outro código" inputmode="numeric" maxlength="6" style="max-width:160px"><select class="in" id="pjKind" style="width:auto"><option value="telao">Telão</option><option value="adaptavel">Telão adaptável</option><option value="pagina">Telão em página web</option><option value="retorno">Retorno</option><option value="faixa">Faixa</option></select><button class="btn pri" id="pjGo">Conectar</button></div>
    </div>
    <div class="card" style="grid-column:1/-1"><h3>Links diretos (abrem só a tela de projeção)</h3><p class="muted small" style="margin:0 0 10px">Salve nos favoritos do computador do projetor ou mande para quem opera a mídia. A pessoa abre o link e digita o código que você passar na hora.</p>
      <div class="grid" style="gap:8px">${[["telao","Telão"],["adaptavel","Telão adaptável"],["pagina","Telão em página web"],["retorno","Retorno de palco"],["faixa","Faixa para transmissão"]].map(([k,l])=>`<div class="row" style="flex-wrap:nowrap"><b style="min-width:190px">${l}</b><input class="in" readonly value="${ARTIFACT_URL}#${k}" style="flex:1;min-width:0;font-size:13px"><button class="btn sm" data-copy="${ARTIFACT_URL}#${k}">${ic("copy")}Copiar</button></div>`).join("")}</div></div>
    <div class="card"><h3>Como ligar no culto</h3><ol class="small" style="margin:0;padding-left:18px;line-height:1.7">
      <li>No computador do projetor, abra o link do telão${url?" (ou leia o QR Code)":""} num navegador que esteja em <b>uma conta Claude</b>. Qualquer conta serve: pode ser uma gratuita, criada só para esse computador; não precisa ser a sua. <b>Sem conta nenhuma o telão não recebe o Palco</b> (é regra do Claude para páginas abertas por visitante).</li>
      <li><b>Teste de 10 segundos antes do culto:</b> com o link aberto, a tela do telão tem de mostrar <b>“Conectado”</b> em verde. Se mostrar o aviso amarelo, falta entrar numa conta naquele navegador.</li>
      <li>Escolha <b>Telão</b> neste painel e clique na tela ou aperte <b>F</b> para tela cheia. A imagem se ajusta sozinha à tela, inteira, sem cortar as bordas. Se a parede cortar as bordas, aperte <b>+</b> para dar margem (<b>−</b> diminui, <b>0</b> zera); o ajuste fica salvo nesse computador.</li><li><b>Telão adaptável</b>: o fundo ocupa a tela inteira, sem faixa preta, e o texto se organiza na proporção da tela (3480×1080, 16:9, 4:3…). No computador do telão: <b>F</b> tela cheia, <b>M</b> alterna entre formato automático e o do sermão, <b>+ / −</b> margem do texto.</li><li><b>Telão em página web</b>: não usa proporção fixa. Cada slide vira uma página que ocupa a janela inteira e o texto se ajusta sozinho. No computador do telão: <b>F</b> tela cheia e <b>C</b> abre a calibração (margem de cada borda, tamanho do texto e o formato real da parede, para quando o projetor estica a imagem). Fica salvo naquele computador.</li><li>O telão não depende do Drive nem da biblioteca: ele mostra exatamente o que está no Palco, pelo código.</li>
      <li>No celular ou tablet, toque em <b>Pregar agora</b>. Cada toque em <b>Próximo</b> troca o slide no telão.</li>
      <li>Para usar no mesmo computador, abra o PresenterPro em outra aba e escolha <b>Telão</b>; arraste a aba para o projetor.</li></ol></div>
    <div class="card"><h3>Atalhos no Palco</h3><div class="small" style="display:grid;grid-template-columns:auto 1fr;gap:4px 14px"><b>→ / Espaço / PageDown</b><span>próximo (funciona com passador de slides)</span><b>← / PageUp</b><span>anterior</span><b>B</b><span>tela preta</span><b>L</b><span>logo</span><b>T</b><span>iniciar/pausar cronômetro</span><b>F</b><span>tela cheia</span></div>
      <p class="muted small" style="margin:10px 0 0">Integração com o Holyrics: exporte os slides em PPTX ou texto (tela Slides) e importe no Holyrics.</p></div>
  </div>`;
  if(url && window.QRCode){ try{ new QRCode($("#pjqr"), {text:url, width:150, height:150, colorDark:"#111111", colorLight:"#ffffff"}); }catch(e){} }
  $("#pjStart").onclick = pickAndStart;
  el.addEventListener("click", async e=>{ const c = e.target.closest("[data-copy]"); if(!c) return; try{ await navigator.clipboard.writeText(c.dataset.copy); toast("Link copiado."); }catch(_){ const i = c.previousElementSibling; i.select(); toast("Selecione e copie o link.", true); } });
  $("#pjNew").onclick = async ()=>{ if(await confirmBox("Gerar outro código? O telão precisará do novo código.", "Gerar")){ S.lib.settings = Object.assign(settings(), {liveCode:""}); liveCode(); render(); } };
  $$("[data-rx]",el).forEach(b=>b.onclick=()=>{ location.hash = b.dataset.rx+"-"+code; });
  $("#pjGo").onclick = ()=>{ const v = $("#pjCode").value.replace(/\D/g,""); if(v.length!==6) return toast("O código tem 6 dígitos.", true); location.hash = $("#pjKind").value+"-"+v; };
};

/* ---------- PPTX: leitura ---------- */
async function readPptx(file){
  await loadScript(LIB.jszip);
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const names = Object.keys(zip.files).filter(n=>/^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a,b)=>+a.match(/\d+/)[0] - +b.match(/\d+/)[0]);
  const out = [];
  for(const n of names){
    const xml = new DOMParser().parseFromString(await zip.file(n).async("string"), "application/xml");
    const paras = [...xml.getElementsByTagNameNS("*","p")].map(p=>[...p.getElementsByTagNameNS("*","t")].map(t=>t.textContent).join("").trim()).filter(Boolean);
    out.push({title: paras[0]||"", text: paras.slice(1).join("\n")});
  }
  return out;
}
function slidesAsText(m){
  const sl = m.slides && m.slides.length ? m.slides : basicDeck(m);
  return sl.map(s=>[s.title, s.subtitle, s.text, s.type==="verse"?s.ref:""].filter(Boolean).join("\n")).filter(Boolean).join("\n\n");
}

/* ---------- desenho em canvas (PDF e PPTX) ---------- */
function dims(fmt, W){ const r = fmt==="4:3" ? 3/4 : fmt==="9:16" ? 16/9 : fmt==="29:9" ? 9/29 : 9/16; return [W, Math.round(W*r)]; }
function loadImg(src){ return new Promise(ok=>{ const i = new Image(); i.onload = ()=>ok(i); i.onerror = ()=>ok(null); i.src = src; }); }
async function paintBg(ctx, W, H, L){
  const a = (L.angle-90) * Math.PI/180, cx = W/2, cy = H/2, len = Math.abs(W*Math.cos(a)) + Math.abs(H*Math.sin(a));
  const g = ctx.createLinearGradient(cx - Math.cos(a)*len/2, cy - Math.sin(a)*len/2, cx + Math.cos(a)*len/2, cy + Math.sin(a)*len/2);
  L.stops.forEach((c,i)=>g.addColorStop(L.stops.length===1?0:i/(L.stops.length-1), c));
  ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  if(L.img && S.imgs[L.img]){ const im = await loadImg(S.imgs[L.img]); if(im){ const k = Math.max(W/im.width, H/im.height); ctx.drawImage(im, (W-im.width*k)/2, (H-im.height*k)/2, im.width*k, im.height*k); ctx.fillStyle = `rgba(0,0,0,${L.dim})`; ctx.fillRect(0,0,W,H); } }
}
function wrap(ctx, text, maxW){
  const out = [];
  String(text||"").split("\n").forEach(par=>{ const words = par.split(/\s+/); let line = ""; words.forEach(w=>{ const t = line ? line+" "+w : w; if(ctx.measureText(t).width > maxW && line){ out.push(line); line = w; } else line = t; }); out.push(line); });
  return out;
}
async function drawSlide(s, fmt, themeKey, W=1920){
  await document.fonts.ready;
  const [w,h] = dims(fmt, W), c = document.createElement("canvas"); c.width = w; c.height = h;
  const ctx = c.getContext("2d"), L = look(s, themeKey), v = fmt==="9:16", cq = w/100, k = (s.size||1) * (fmt==="29:9" ? .56 : 1);
  if(fmt==="29:9" && L.imgU) L.img = L.imgU;
  if(L.ap) await apFontsReady(L.T);
  await paintBg(ctx, w, h, L);
  if(L.ap){ if(!L.own) apDeco(ctx, w, h, s, L, cq); }
  else if(s.type==="opener" || s.type==="sub" || s.type==="cover"){ await drawDesigned(ctx, w, h, s, L, k, fmt); await drawLogo(ctx, w, h, s, L, fmt); return c; }
  const fam = L.font, serif = FONTS.Serif;
  const B = [];
  const add = (text, size, font, color, weight="400", style="normal", gap=2.2, spacing=0) => { if(text) B.push({text, size:size*cq*k, font, color, weight, style, gap:gap*cq, upper: spacing>0}); };
  const sc = v ? 1.55 : 1;
  if(L.ap){
    /* modelo de apostila na exportação: fundo, cores e fontes do modelo, sem as texturas e os rabiscos da tela */
    const T = L.T, ft = T.ft, fb = T.fb, fd = T.fd || T.ft, tw = String(T.tw||700), up = T.up ? 1 : 0, lab = (t, sz=1.7) => add(t, sz*sc, fd, L.accent, "700", "normal", 1.8, 1), kick = s.kick ?? "Mensagem";
    if(s.type==="cover"){ lab(kick); add(s.title, 7*sc, ft, L.ink, tw, "normal", 2.2, up); B.push({rule:true}); add(String(s.subtitle||"").split("|").map(x=>x.trim()).join("  |  "), 1.8*sc, fd, L.ink, "400", "normal", 2.2, 1); }
    else if(s.type==="opener"){ add(String(s.num||1).padStart(2,"0"), 9*sc, ft, L.accent, tw, "normal", 1); lab(s.subtitle || "Tópico "+(s.num||1)); add(s.title, 5.6*sc, ft, L.ink, tw, "normal", 2.2, up); add(s.ref, 2.3*sc, fd, L.accent, "700"); }
    else if(s.type==="sub"){ lab(`Tópico ${String(s.tnum||1).padStart(2,"0")}${s.subtitle?" · "+s.subtitle:""}`); lab(`Subtópico ${s.num||1}${s.total?` de ${s.total}`:""}`, 1.6); add(s.title, 4.6*sc, ft, L.ink, tw, "normal", 2.2, up); }
    else if(s.type==="title"){ add(s.title, 5.6*sc, ft, L.ink, tw, "normal", 2.2, up); B.push({rule:true}); add(s.subtitle, 2.8*sc, fb, L.ink); }
    else if(s.type==="text"){ add(s.title, 4.6*sc, ft, L.ink, tw, "normal", 2.2, up); lab(s.subtitle); add(s.text, 3.5*sc, fb, L.ink); }
    else if(s.type==="verse"){ add(s.text ? "“"+s.text+"”" : "", 3.9*sc, fb, L.ink, "400", T.vi ? "italic" : "normal"); add(s.ref, 2.3*sc, fd, L.accent, "700"); }
    else if(s.type==="key"){ lab(s.title); add(s.text, 5*sc, ft, L.ink, tw, "normal", 2.2, 0); B.push({rule:true}); }
    else if(s.type==="question"){ lab(s.title||"Pense nisto"); add(s.text, 5*sc, ft, L.ink, tw); }
    else { add(s.title, 5.6*sc, ft, L.ink, tw, "normal", 2.2, up); add(s.text, 3.5*sc, fb, L.ink); }
  }
  else if(s.type==="title"){ add(s.title, 6*sc, fam, L.ink, "700"); B.push({rule:true}); add(s.subtitle, 3*sc, fam, L.ink, "400"); }
  else if(s.type==="text"){ add(s.title, 4.8*sc, fam, L.ink, "700"); add(s.subtitle, 2.6*sc, FONTS.Sora, L.accent, "600", "normal", 2.2, 1); add(s.text, 3.6*sc, FONTS.Sans, L.ink); }
  else if(s.type==="verse"){ add(s.text ? "“"+s.text+"”" : "", 4.2*sc, serif, L.ink, "400", "italic"); add(s.ref, 2.6*sc, FONTS.Sora, L.accent, "600", "normal", 2.2, 1); }
  else if(s.type==="key"){ add(s.title, 2.6*sc, FONTS.Sora, L.accent, "600", "normal", 2.2, 1); add(s.text, 5.4*sc, serif, L.ink); B.push({rule:true}); }
  else if(s.type==="question"){ add(s.title||"Pense nisto", 2.6*sc, FONTS.Sora, L.accent, "600", "normal", 2.2, 1); add(s.text, 5.4*sc, fam, L.ink, "600"); }
  else { add(s.title, 6*sc, fam, L.ink, "700"); add(s.text, 3.6*sc, FONTS.Sans, L.ink); }
  const apLeft = L.ap && !L.own && (L.T.al==="left" || s.type==="opener" || s.type==="sub") && (s.align||"center")==="center";
  const padX = (v?9:8)*cq + (L.ap && !L.own && L.pg==="a" && !v ? ({e02:8, e12:4, e15:38, e17:26}[L.ap] || 0)*cq : 0), maxW = w - padX - (v?9:8)*cq, al = apLeft ? "left" : (s.align||"center");
  let total = 0;
  const measure = () => { total = 0; B.forEach(b=>{ if(b.rule){ b.h = .45*cq; total += b.h + 2.2*cq; return; } ctx.font = `${b.style} ${b.weight} ${b.size}px ${b.font}`; b.lines = wrap(ctx, b.upper ? b.text.toUpperCase() : b.text, maxW); b.lh = b.size*1.32; b.h = b.lines.length*b.lh; total += b.h + b.gap; }); total -= 2.2*cq; };
  measure();
  for(let g = 0; g < 8 && L.ap && total > h*.86; g++){ B.forEach(b=>{ if(!b.rule){ b.size *= .9; b.gap *= .9; } }); measure(); }
  let y = Math.max(padX*.6, (h-total)/2);
  ctx.textBaseline = "top";
  B.forEach(b=>{
    if(b.rule){ const rw = 9*cq, x = al==="left"?padX:al==="right"?w-(v?9:8)*cq-rw:(padX + w-(v?9:8)*cq - rw)/2; ctx.fillStyle = L.accent; ctx.fillRect(x, y, rw, b.h); y += b.h + 2.2*cq; return; }
    ctx.font = `${b.style} ${b.weight} ${b.size}px ${b.font}`; ctx.fillStyle = b.color; ctx.textAlign = al;
    const x = al==="left"?padX:al==="right"?w-(v?9:8)*cq:(padX + w-(v?9:8)*cq)/2;
    b.lines.forEach(l=>{ ctx.fillText(l, x, y); y += b.lh; }); y += b.gap;
  });
  await drawLogo(ctx, w, h, s, L, fmt);
  return c;
}

/* um traço de cada modelo na exportação (a tela mostra o desenho completo) */
function apDeco(ctx, w, h, s, L, cq){
  const a = L.pg==="a", k = L.ap, R = (c, x, y, ww, hh) => { ctx.fillStyle = c; ctx.fillRect(x, y, ww, hh); }, C = (c, x, y, r) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI*2); ctx.fill(); };
  ctx.save();
  if(k==="e00"){ [["#FF6A00",0,.34],["#FF0A78",.34,.56],["#0057FF",.56,.8],["#C6FF00",.8,1]].forEach(([c,x0,x1])=>R(c, w*x0, 0, w*(x1-x0), 1.4*cq)); }
  else if(k==="e02" && a){ ctx.strokeStyle = "#C3BF8F"; ctx.lineWidth = Math.max(1, .14*cq); for(let y = 4.4*cq; y < h; y += 4.4*cq){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); } R("#E97F6F", w*.117, 0, .14*cq, h); R("#E97F6F", w*.128, 0, .14*cq, h); }
  else if(k==="e04" && a){ R("#454545", w - 1.4*cq, 0, 1.4*cq, h); }
  else if(k==="e09"){ ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = Math.max(1, .16*cq); ctx.strokeRect(2.2*cq, 2.2*cq, w - 4.4*cq, h - 4.4*cq); ctx.strokeRect(1.6*cq, 1.6*cq, w - 3.2*cq, h - 3.2*cq); }
  else if(k==="e12" && a){ C("#000000", 5*cq, h/2, 29*cq); R("#EAAE40", w - 2.2*cq, 0, 2.2*cq, h); }
  else if(k==="e15" && a){ R("#45AED9", 0, 0, w*.4, h*.34); R("#ED4453", 0, h*.34, w*.4, h*.3); R("#54A54F", 0, h*.64, w*.4, h*.36); }
  else if(k==="e17" && a){ C("#83C6AD", 5*cq, h/2, 23*cq); }
  else if(k==="e19" && a){ [["rgba(189,37,218,.6)",0,.4,.5],["rgba(221,70,44,.55)",.4,1.05,.5],["rgba(6,195,25,.55)",1,1,.45],["rgba(223,224,74,.7)",.58,.52,.35]].forEach(([c,x,y,r])=>{ const g = ctx.createRadialGradient(w*x, h*y, 0, w*x, h*y, w*r); g.addColorStop(0, c); g.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); }); }
  else if(k==="e20" && a){ [["#F1C546",w-4*cq,0],["#FFABF1",w-8*cq,4*cq],["#FFFFFF",w-12*cq,0],["#FFFFFF",w-4*cq,8*cq],["#FFABF1",0,h-4*cq],["#FFFFFF",4*cq,h-8*cq],["#F1C546",8*cq,h-4*cq],["#FFFFFF",0,h-12*cq]].forEach(([c,x,y])=>R(c, x, y, 4*cq, 4*cq)); }
  else if((k==="e01" || k==="e12" || k==="e19") && !a){ R(k==="e01" ? "#00AE91" : k==="e12" ? "#EAAE40" : "#C664D4", 5*cq, h*.2, .6*cq, h*.6); }
  ctx.restore();
}
async function drawLogo(ctx, w, h, s, L, fmt){
  const html = logoFor(s, L, {fmt}); if(!html) return;
  const src = html.match(/src="([^"]+)"/)[1], st = settings(), im = await loadImg(src); if(!im) return;
  const lw = w * ((+st.logoSize||3.4)*(fmt==="29:9"?.55:fmt==="9:16"?1.8:1))/100, lh = lw * im.height/im.width, m = w*.024, pos = st.logoPos||"br";
  ctx.globalAlpha = .94; ctx.drawImage(im, pos.includes("r") ? w-m-lw : m, pos.includes("b") ? h-m-lh : m, lw, lh); ctx.globalAlpha = 1;
}
async function drawDesigned(ctx, w, h, s, L, k, fmt){
  const cq = w/100;
  if(s.type==="sub"){
    if(!L.img){ const g = ctx.createRadialGradient(w*.18, h*.85, 0, w*.18, h*.85, w*.75); g.addColorStop(0, "#123E86"); g.addColorStop(.55, "#061837"); g.addColorStop(1, "#030C1E"); ctx.fillStyle = g; ctx.fillRect(0,0,w,h); }
    else { const g = ctx.createLinearGradient(0,0,w,0); g.addColorStop(0, "rgba(3,12,30,.9)"); g.addColorStop(1, "rgba(6,24,55,.45)"); ctx.fillStyle = g; ctx.fillRect(0,0,w,h); }
    ctx.save(); ctx.font = `800 ${24*k*cq}px Sora, sans-serif`; ctx.textAlign = "right"; ctx.textBaseline = "middle"; ctx.globalAlpha = .5; ctx.fillStyle = "#7BDCFB"; ctx.fillText(String(s.num||1), w - 6*cq, h*.52); ctx.restore();
    const left = 8*cq; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillStyle = "#E9552A"; ctx.fillRect(left, h*.13, 2.6*cq, .22*cq);
    ctx.font = `600 ${1.3*k*cq}px Montserrat, sans-serif`; ctx.fillStyle = "rgba(255,255,255,.78)"; ctx.fillText((`Tópico ${String(s.tnum||1).padStart(2,"0")} · ${s.subtitle||""}`).toUpperCase(), left + 3.6*cq, h*.13 - .55*k*cq);
    ctx.font = `600 ${5*k*cq}px "Cormorant Garamond", Georgia, serif`; const tl = wrap(ctx, s.title, 66*cq), lh = 5*k*cq*1.08, th = tl.length*lh;
    let y = (h - th)/2 + 1.5*cq;
    ctx.font = `700 ${1.35*k*cq}px Montserrat, sans-serif`; ctx.fillStyle = "#7BDCFB"; ctx.fillText((`Subtópico ${s.num||1}${s.total?" de "+s.total:""}`).toUpperCase(), left, y - 3.4*cq);
    ctx.font = `600 ${5*k*cq}px "Cormorant Garamond", Georgia, serif`; ctx.fillStyle = "#FFFFFF"; tl.forEach(l=>{ ctx.fillText(l, left, y); y += lh; });
    if(s.total>1){ for(let i=0;i<s.total;i++){ ctx.fillStyle = i+1===s.num ? "#E9552A" : i+1<s.num ? "rgba(123,220,251,.8)" : "rgba(255,255,255,.25)"; ctx.fillRect(left + i*4.2*cq, h*.84, (i+1===s.num?3.4:2.2)*cq, .35*cq); } }
    return;
  }
  if(s.type==="opener"){
    if(!L.img){ const g = ctx.createRadialGradient(w*.86, h*.24, 0, w*.86, h*.24, w*.7); g.addColorStop(0, "#13428F"); g.addColorStop(.58, "#061837"); g.addColorStop(1, "#030C1E"); ctx.fillStyle = g; ctx.fillRect(0,0,w,h); }
    else { const g = ctx.createLinearGradient(0,0,w,0); g.addColorStop(0, "rgba(3,12,30,.92)"); g.addColorStop(.45, "rgba(6,24,55,.72)"); g.addColorStop(1, "rgba(6,24,55,.35)"); ctx.fillStyle = g; ctx.fillRect(0,0,w,h); }
    const beam = (right, top, bot, a) => { ctx.save(); ctx.globalAlpha = a; const bw = 8.5*cq, x1 = w - right*cq, sk = 46*cq*Math.tan(27*Math.PI/180); const g = ctx.createLinearGradient(0, h-46*cq+8*cq, 0, h+8*cq); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x1-bw+sk/2, h-38*cq); ctx.lineTo(x1+sk/2, h-38*cq); ctx.lineTo(x1-sk/2, h+8*cq); ctx.lineTo(x1-bw-sk/2, h+8*cq); ctx.closePath(); ctx.fill(); ctx.restore(); };
    beam(-2.5, "#F4F7FB", "#55657E", .16); beam(7, "#7BDCFB", "#0B3E9F", .5);
    const ultra = fmt==="29:9", left = ultra ? 22 : 31, lineX = ultra ? 19.5 : 27.2;
    ctx.save(); ctx.font = `800 ${16.5*k*cq}px Sora, sans-serif`; ctx.textBaseline = "middle"; const ng = ctx.createLinearGradient(0, h*.5 - 8*k*cq, 0, h*.5 + 8*k*cq); ng.addColorStop(0, "#FFFFFF"); ng.addColorStop(.58, "#7BDCFB"); ng.addColorStop(1, "#3B85F7"); ctx.fillStyle = ng; ctx.fillText(String(s.num||1).padStart(2,"0"), (ultra?5:4.5)*cq, h*.5); ctx.restore();
    const lg = ctx.createLinearGradient(0, h*.24, 0, h*.76); lg.addColorStop(0, "#E9552A"); lg.addColorStop(1, "rgba(233,85,42,.15)"); ctx.fillStyle = lg; ctx.fillRect(lineX*cq, h*.24, .26*cq, h*.52);
    const maxW = w - (left+6)*cq; ctx.textBaseline = "top"; ctx.textAlign = "left";
    ctx.font = `600 ${1.45*k*cq}px Montserrat, sans-serif`; const kick = (s.subtitle||"").toUpperCase().split("").join(String.fromCharCode(8202)); const kh = 1.45*k*cq;
    ctx.font = `600 ${5.6*k*cq}px "Cormorant Garamond", Georgia, serif`; const tl = wrap(ctx, s.title, Math.min(maxW, 58*cq)), th = tl.length*5.6*k*cq*1.04;
    const total = kh + 1.8*cq + th + (s.ref ? 2.2*cq + 1.55*k*cq : 0); let y = (h-total)/2;
    ctx.font = `600 ${1.45*k*cq}px Montserrat, sans-serif`; ctx.fillStyle = "#7BDCFB"; ctx.fillText(kick, left*cq, y); y += kh + 1.8*cq;
    ctx.font = `600 ${5.6*k*cq}px "Cormorant Garamond", Georgia, serif`; ctx.fillStyle = "#FFFFFF"; tl.forEach(l=>{ ctx.fillText(l, left*cq, y); y += 5.6*k*cq*1.04; });
    if(s.ref){ y += 2.2*cq; ctx.fillStyle = "#E9552A"; ctx.fillRect(left*cq, y - .3*cq, .18*cq, 2.2*cq); ctx.font = `500 ${1.55*k*cq}px Montserrat, sans-serif`; ctx.fillStyle = "rgba(255,255,255,.86)"; ctx.fillText(s.ref.toUpperCase(), left*cq + 1.6*cq, y); }
  } else {
    const g = ctx.createLinearGradient(0,0,0,h); g.addColorStop(0, "rgba(3,12,30,.5)"); g.addColorStop(.42, "rgba(3,12,30,.08)"); g.addColorStop(1, "rgba(3,12,30,.25)"); ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
    const fsz = 7.4*k*cq, top = (fmt==="29:9" ? 4.5 : 13)*cq; ctx.font = `700 ${fsz}px Cinzel, "Cormorant Garamond", serif`; ctx.textAlign = "center"; ctx.textBaseline = "top";
    const lines = wrap(ctx, s.title, w*.84); let y = top;
    lines.forEach(l=>{ const gr = ctx.createLinearGradient(0, y, 0, y+fsz); (s.tone==="prata" ? ["#FFFFFF","#DDE7F5","#8EA0BB","#E8EFF8","#FFFFFF"] : ["#FFF6D2","#F6D27A","#C38A35","#F9DE93","#FFF3C9"]).forEach((c,i,a)=>gr.addColorStop(i/(a.length-1), c)); ctx.save(); ctx.shadowColor = "rgba(0,0,0,.65)"; ctx.shadowBlur = .9*cq; ctx.shadowOffsetY = .35*cq; ctx.fillStyle = gr; ctx.fillText(l, w/2, y); ctx.restore(); y += fsz*1.02; });
    const sig = s.subtitle; if(sig){ y += 1.8*cq; ctx.font = `500 ${1.55*k*cq}px Montserrat, sans-serif`; ctx.fillStyle = "#F3EAD8"; ctx.shadowColor = "rgba(0,0,0,.7)"; ctx.shadowBlur = .6*cq; ctx.fillText(sig, w/2, y); ctx.shadowBlur = 0; }
  }
}

/* ---------- exportações ---------- */
async function exportSlidesPDF(m){
  const sl = expandParts(m.slides && m.slides.length ? m.slides : basicDeck(m));
  toast("Gerando PDF dos slides…");
  try{
    await loadScript(LIB.jspdf);
    const [w,h] = dims(m.format, 1600), pdf = new jspdf.jsPDF({orientation: w>h?"landscape":"portrait", unit:"px", format:[w,h], hotfixes:["px_scaling"]});
    for(let i=0;i<sl.length;i++){ const c = await drawSlide(sl[i], m.format, m.theme, 1600); if(i) pdf.addPage([w,h], w>h?"landscape":"portrait"); pdf.addImage(c.toDataURL("image/jpeg",.88), "JPEG", 0, 0, w, h); }
    await download(slug(m.title)+"-slides.pdf", pdf.output("blob"), "o PDF");
  }catch(e){ toast(e.message||"Não consegui gerar o PDF.", true); }
}
async function exportPPTX(m){
  const sl = expandParts(m.slides && m.slides.length ? m.slides : basicDeck(m));
  toast("Gerando PowerPoint…");
  try{
    await loadScript(LIB.pptx);
    const p = new PptxGenJS(), [W,H] = m.format==="4:3" ? [10,7.5] : m.format==="9:16" ? [5.625,10] : m.format==="29:9" ? [13.333,4.138] : [10,5.625];
    p.defineLayout({name:"PP", width:W, height:H}); p.layout = "PP"; p.title = m.title; p.author = settings().church;
    const pt = W*72/100;
    for(const s of sl){
      const L = look(s, m.theme), bgc = document.createElement("canvas"), [cw,ch] = dims(m.format, 1280); bgc.width = cw; bgc.height = ch;
      await paintBg(bgc.getContext("2d"), cw, ch, L);
      const slide = p.addSlide();
      if(L.ap || s.type==="opener" || s.type==="sub" || s.type==="cover"){ const full = await drawSlide(s, m.format, m.theme, 1600); slide.background = {data: full.toDataURL("image/jpeg",.88)}; const tpo = m.topics[s.topic]; const nts = (s.topic<0 ? [m.proposition, m.intro] : tpo ? [tpo.title, tpo.obs, tpo.app, tpo.notes] : [m.conclusion, m.appeal]).map(plainText).filter(Boolean).join("\n\n"); if(nts) slide.addNotes(nts); continue; }
      slide.background = {data: bgc.toDataURL("image/jpeg",.85)};
      const ink = L.ink.replace("#",""), acc = L.accent.replace("#",""), k = s.size||1, align = s.align||"center", x = W*.08, w = W*.84;
      const face = {Sora:"Sora", Serif:"Source Serif 4", Sans:"Source Sans 3", Playfair:"Playfair Display", Montserrat:"Montserrat"}[s.font] || "Sora";
      const runs = [];
      const r = (text, size, o={}) => { if(text) runs.push({text, options:Object.assign({fontSize:Math.round(size*pt*k*(m.format==="9:16"?1.55:1)), color:ink, fontFace:face, breakLine:true, paraSpaceAfter:8}, o)}); };
      if(s.type==="title"){ r(s.title, 6, {bold:true}); r(s.subtitle, 3); }
      else if(s.type==="text"){ r(s.title, 4.8, {bold:true}); r(s.subtitle, 2.6, {color:acc, bold:true}); r(s.text, 3.6, {fontFace:"Source Sans 3"}); }
      else if(s.type==="verse"){ r(s.text?"“"+s.text+"”":"", 4.2, {italic:true, fontFace:"Source Serif 4"}); r(s.ref, 2.6, {color:acc, bold:true}); }
      else if(s.type==="key"||s.type==="question"){ r(s.title||(s.type==="question"?"Pense nisto":""), 2.6, {color:acc, bold:true}); r(s.text, 5.4, {fontFace:s.type==="key"?"Source Serif 4":face}); }
      else { r(s.title, 6, {bold:true}); r(s.text, 3.6); }
      if(runs.length) slide.addText(runs, {x, y:H*.08, w, h:H*.84, align, valign:"middle", fit:"shrink"});
      const tp = m.topics[s.topic];
      const notes = (s.topic<0 ? [m.proposition, m.intro] : tp ? [tp.title, tp.obs, tp.app, tp.illus, ...(tp.subs||[]).flatMap(x=>["• "+x.text, x.obs, x.app, x.illus]), tp.notes] : [m.conclusion, m.appeal]).map(plainText).filter(Boolean).join("\n\n");
      if(notes) slide.addNotes(notes);
    }
    const blob = await p.write({outputType:"blob"});
    await download(slug(m.title)+".pptx", blob, "o PowerPoint");
  }catch(e){ console.warn(e); toast(e.message||"Não consegui gerar o PowerPoint.", true); }
}
async function exportOutlinePDF(m){
  toast("Gerando esboço em PDF…");
  try{
    await loadScript(LIB.jspdf);
    const pdf = new jspdf.jsPDF({unit:"pt", format:"a4"}), W = 595, M = 54, CW = W - M*2; let y = M;
    const navy = [20,40,62], gold = [156,123,69], ink = [35,40,48], mute = [110,116,126];
    const need = h => { if(y + h > 842 - M){ pdf.addPage(); y = M; } };
    const para = (text, size=11, color=ink, style="normal", font="helvetica", gap=6) => { text = plainText(text); if(!text) return; pdf.setFont(font, style); pdf.setFontSize(size); pdf.setTextColor(...color); pdf.splitTextToSize(String(text), CW).forEach(l=>{ need(size*1.35); pdf.text(l, M, y); y += size*1.35; }); y += gap; };
    pdf.setFillColor(...navy); pdf.rect(0,0,W,6,"F");
    para(settings().church.toUpperCase(), 8.5, gold, "bold", "helvetica", 4);
    para(m.title, 22, navy, "bold", "helvetica", 4);
    para([m.baseText, m.series ? "Série: "+m.series : "", m.duration+" min"].filter(Boolean).join("  ·  "), 10, mute, "normal", "helvetica", 10);
    if(m.baseTextBody) para(m.baseTextBody, 11, ink, "italic", "times", 10);
    if(m.proposition){ para("PROPOSIÇÃO", 8.5, gold, "bold", "helvetica", 2); para(m.proposition, 12, navy, "bold", "helvetica", 10); }
    if(m.intro){ para("INTRODUÇÃO", 8.5, gold, "bold", "helvetica", 2); para(m.intro); }
    m.topics.forEach((t,i)=>{
      need(60); y += 6; pdf.setDrawColor(...gold); pdf.setLineWidth(.8); pdf.line(M, y, M+40, y); y += 14;
      para(`${i+1}. ${t.title}`, 14, navy, "bold", "helvetica", 4);
      if(t.verse) para(t.verse + (t.verseText ? " — " + t.verseText : ""), 10.5, ink, "italic", "times", 6);
      [["Observação",t.obs],["Aplicação",t.app],["Ilustração",t.illus]].forEach(([l,v])=>{ if(v && plainText(v).trim()){ para(l.toUpperCase(), 8, gold, "bold", "helvetica", 1); para(v, 11, ink, "normal"); } });
      (t.subs||[]).forEach((x,j)=>{ para(`${String.fromCharCode(97+j)}) ${x.text}`, 11.5, navy, "bold", "helvetica", 3); [["Observação",x.obs],["Aplicação",x.app],["Ilustração",x.illus]].forEach(([l,v])=>{ if(v && plainText(v).trim()){ para(l.toUpperCase(), 7.5, gold, "bold", "helvetica", 1); para(v, 11, ink, "normal"); } }); });
      if(t.key){ para("FRASE-CHAVE", 8, gold, "bold", "helvetica", 1); para(t.key, 11, ink, "bold"); }
    });
    if(m.conclusion){ y += 6; para("CONCLUSÃO", 8.5, gold, "bold", "helvetica", 2); para(m.conclusion); }
    if(m.appeal){ para("APELO", 8.5, gold, "bold", "helvetica", 2); para(m.appeal); }
    const n = pdf.getNumberOfPages(); for(let i=1;i<=n;i++){ pdf.setPage(i); pdf.setFont("helvetica","normal"); pdf.setFontSize(8); pdf.setTextColor(...mute); pdf.text(`PresenterPro · ${m.title} · ${i}/${n}`, M, 842-28); }
    await download(slug(m.title)+"-esboco.pdf", pdf.output("blob"), "o PDF");
  }catch(e){ toast(e.message||"Não consegui gerar o PDF.", true); }
}

return {themeOptions, pjTexts, isAp, isLive:()=>Live.on, redraw:()=>{ if(Live.on) drawStage(); }, projectText:t=>{ if(Live.on) projectText(t); }, projectVerse:(ref,text)=>{ const r = Bible.parseRef(ref); if(r && r.v1) projectVerseRef(r, text, ref); else projectText(text); toast("No telão."); }, versesOf, pickVerses, splitPhrases, THEMES, PRESETS, FORMATS, newSlide, basicDeck, startStage, pickAndStart, routeFromHash, readPptx, slidesAsText, exportOutlinePDF, exportSlidesPDF, exportPPTX, frame, drawSlide};
})();
const startStage = id => Present.startStage(id);
