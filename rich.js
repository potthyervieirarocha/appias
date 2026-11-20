/* PresenterPro · editor rico, referências bíblicas em hiperlink, subtópicos, frases e Modelo Confrontador */
"use strict";
const Rich = (()=>{

/* ---------- conversão e limpeza ---------- */
const ALLOWED = new Set(["B","STRONG","I","EM","U","S","STRIKE","MARK","SPAN","FONT","UL","OL","LI","P","DIV","BR","H3","H4","A","BLOCKQUOTE","SUB","SUP"]);
const DROP = new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","SVG","MATH","TEMPLATE","IMG","VIDEO","AUDIO","INPUT","BUTTON","SELECT","TEXTAREA","FORM"]);
const STYLE_OK = /^(color|background-color|background|text-align|font-weight|font-style|text-decoration|text-decoration-line)$/;
const isHTML = v => /<\/?[a-z][\s\S]*?>/i.test(String(v||""));
function toHTML(v){ v = String(v||""); if(!v) return ""; if(isHTML(v)) return v; return esc(v).replace(/\n/g,"<br>"); }
function sanitize(html){
  if(!html) return "";
  const doc = new DOMParser().parseFromString(`<div id="r">${html}</div>`, "text/html");
  const root = doc.getElementById("r");
  (function walk(el){
    [...el.childNodes].forEach(n=>{
      if(n.nodeType===3) return;
      if(n.nodeType!==1){ n.remove(); return; }
      if(DROP.has(n.tagName)){ n.remove(); return; }
      walk(n);
      if(!ALLOWED.has(n.tagName)){ n.replaceWith(...n.childNodes); return; }
      [...n.attributes].forEach(a=>{
        const nm = a.name.toLowerCase();
        if(nm==="style"){ const keep = a.value.split(";").map(x=>x.trim()).filter(x=>{ const [p,v] = x.split(":"); return p && v && STYLE_OK.test(p.trim().toLowerCase()) && !/url\(|expression/i.test(v); }).join(";"); keep ? n.setAttribute("style", keep) : n.removeAttribute("style"); }
        else if(nm==="class"){ if(n.tagName==="A" && a.value.includes("bref")) n.setAttribute("class","bref"); else if(/^(P|DIV|LI|H3|H4|BLOCKQUOTE|SPAN)$/.test(n.tagName) && /(^|\s)(ck|pj)(\s|$)/.test(a.value)){ const c = ["ck","pj"].filter(x=>(x==="pj" || n.tagName!=="SPAN") && new RegExp("(^|\\s)"+x+"(\\s|$)").test(a.value)).join(" "); c ? n.setAttribute("class", c) : n.removeAttribute("class"); } else n.removeAttribute("class"); }
        else if(nm==="data-ref" && n.tagName==="A"){}
        else if(nm==="size" && n.tagName==="FONT"){}
        else if(nm==="color" && n.tagName==="FONT"){}
        else n.removeAttribute(a.name);
      });
      if(n.tagName==="A"){ if(!n.classList.contains("bref")) n.replaceWith(...n.childNodes); else n.setAttribute("href","#"); }
    });
  })(root);
  return root.innerHTML;
}
function plain(v){
  v = String(v||""); if(!isHTML(v)) return v;
  const d = new DOMParser().parseFromString(`<div>${v.replace(/<br\s*\/?>/gi,"\n").replace(/<\/(p|div|li|h3|h4|blockquote)>/gi,"\n$&")}</div>`, "text/html");
  d.querySelectorAll("li").forEach(li=>li.prepend("• "));
  return d.body.textContent.replace(/\n{3,}/g,"\n\n").trim();
}

/* ---------- referências bíblicas em hiperlink ---------- */
const REF_RE = /(^|[^\p{L}\p{N}])((?:[1-3]|I{1,3})\s?[\p{L}]{1,}\.?|[\p{L}]{2,}\.?)\s+(\d{1,3})\s*[:.]\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?/gu;
function findRefs(text){
  const out = []; let m; REF_RE.lastIndex = 0;
  while((m = REF_RE.exec(text))){
    const raw = m[0].slice(m[1].length), start = m.index + m[1].length;
    const r = Bible.parseRef(`${m[2]} ${m[3]}:${m[4]}${m[5]?"-"+m[5]:""}`);
    if(r && r.v1 && r.c <= Bible.chapters(r.b)) out.push({start, end:start+raw.length, raw, ref:Bible.refLabel(r)});
  }
  return out;
}
function linkify(html){
  if(!html) return "";
  const doc = new DOMParser().parseFromString(`<div id="r">${toHTML(html)}</div>`, "text/html"), root = doc.getElementById("r");
  const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  while(walker.nextNode()){ const n = walker.currentNode; if(!n.parentElement.closest("a")) nodes.push(n); }
  nodes.forEach(n=>{
    const refs = findRefs(n.nodeValue); if(!refs.length) return;
    const frag = doc.createDocumentFragment(); let pos = 0;
    refs.forEach(r=>{ frag.append(n.nodeValue.slice(pos, r.start)); const a = doc.createElement("a"); a.className = "bref"; a.href = "#"; a.dataset.ref = r.ref; a.textContent = r.raw; frag.append(a); pos = r.end; });
    frag.append(n.nodeValue.slice(pos)); n.replaceWith(frag);
  });
  return root.innerHTML;
}
/* Espaçamento igual no editor e no Palco: no máximo UMA linha em branco seguida, e nada sobrando no começo nem no fim do campo. */
function tidy(html){
  html = String(html||""); if(!html || !/<(br|p|div|li|ul|ol|h3|h4|blockquote)\b/i.test(html)) return html;
  const doc = new DOMParser().parseFromString(`<div id="r">${html}</div>`, "text/html"), root = doc.getElementById("r");
  const isBr = n => !!n && n.nodeType===1 && n.tagName==="BR";
  const isWs = n => !!n && n.nodeType===3 && !n.nodeValue.replace(/[\s​]/g,"");
  const BL = /^(P|DIV|LI|H3|H4|BLOCKQUOTE)$/;
  const hasTxt = n => !!n.textContent.replace(/[\s ​]/g,"");
  const empty = n => n.nodeType===1 && BL.test(n.tagName) && !hasTxt(n) && !n.querySelector("ul,ol");
  const cutTail = b => { for(let n = b.lastChild; n && (isBr(n) || isWs(n)); n = b.lastChild) n.remove(); };
  // 1) três ou mais quebras de linha seguidas viram duas (uma linha em branco)
  root.querySelectorAll("br").forEach(br=>{ let k = 1, p = br.previousSibling; while(p && (isBr(p) || isWs(p))){ if(isBr(p)) k++; p = p.previousSibling; } if(k > 2) br.remove(); });
  // 2) dentro de cada bloco com texto: nada de quebra no começo; uma quebra sozinha no fim não aparece, então sai
  [root, ...root.querySelectorAll("p,div,li,h3,h4,blockquote")].forEach(b=>{
    if(!hasTxt(b)) return;
    while(b.firstChild && (isBr(b.firstChild) || isWs(b.firstChild))) b.firstChild.remove();
    let brs = 0; for(let n = b.lastChild; n && (isBr(n) || isWs(n)); n = n.previousSibling) if(isBr(n)) brs++;
    if(brs===1 || b===root) cutTail(b);
  });
  // 3) marcadores vazios somem; blocos vazios seguidos viram uma linha em branco só
  root.querySelectorAll("li").forEach(li=>{ if(empty(li)) li.remove(); });
  root.querySelectorAll("ul,ol").forEach(l=>{ if(!l.children.length) l.remove(); });
  [...root.children].forEach(n=>{ if(!empty(n)) return; const p = n.previousElementSibling; if(!p || empty(p)) n.remove(); else n.innerHTML = "<br>"; });
  // 4) nada em branco pendurado no fim
  for(let n = root.lastChild; n && ((n.nodeType===1 && (empty(n) || isBr(n))) || isWs(n)); n = root.lastChild) n.remove();
  let last = root.lastElementChild; if(last && /^(UL|OL)$/.test(last.tagName)) last = last.lastElementChild;
  if(last && BL.test(last.tagName) && hasTxt(last) && !/^(UL|OL)$/.test((last.lastElementChild||{}).tagName||"")) cutTail(last);
  return root.innerHTML;
}
const out = v => linkify(tidy(sanitize(toHTML(v))));   // para exibir (Palco)
const edit = v => tidy(sanitize(toHTML(v)));           // para editar

/* janela da referência */
let pop = null;
async function refPopup(ref, anchor){
  closePop();
  const r = Bible.parseRef(ref); if(!r) return;
  pop = document.createElement("div"); pop.className = "refpop"; pop.setAttribute("role","dialog");
  pop.innerHTML = `<div class="row" style="justify-content:space-between;gap:8px"><b>${esc(Bible.refLabel(r, true))}</b><button class="iconbtn" data-rp="x" aria-label="Fechar">${ic("x")}</button></div><div class="refpop-t"><span class="spin"></span></div><div class="row" style="gap:6px;margin-top:8px"><select class="in sm" data-rp="ver" style="width:auto;padding:4px 8px">${Object.entries(Bible.VERSIONS).map(([k,v])=>`<option value="${k}" ${k===settings().ver?"selected":""}>${v.short}</option>`).join("")}</select>${(Present.isLive && Present.isLive())?`<button class="btn sm gold" data-rp="proj">${ic("cast")}Projetar no telão</button>`:""}<button class="btn sm" data-rp="copy">${ic("copy")}Copiar</button><button class="btn sm" data-rp="open">${ic("bible")}Capítulo</button><button class="btn sm" data-rp="study">Estudar</button></div><div class="refpop-x"></div>`;
  document.body.appendChild(pop);
  const place = ()=>{ const b = anchor.getBoundingClientRect(), w = Math.min(420, innerWidth-20); pop.style.width = w+"px"; let x = Math.min(Math.max(10, b.left), innerWidth - w - 10), y = b.bottom + 8; if(y + pop.offsetHeight > innerHeight - 10) y = Math.max(10, b.top - pop.offsetHeight - 8); pop.style.left = x+"px"; pop.style.top = y+"px"; };
  let ver = settings().ver, text = "";
  const load = async ()=>{ $(".refpop-t",pop).innerHTML = `<span class="spin"></span>`; try{ text = await Bible.getText(r, ver); $(".refpop-t",pop).textContent = text; }catch(e){ $(".refpop-t",pop).textContent = "Não consegui carregar o texto agora."; } place(); };
  place(); await load();
  if(r.v1) Bible.xrefs(r.b, r.c, r.v1).then(xs=>{ if(!pop || !xs.length) return; $(".refpop-x",pop).innerHTML = `<div class="eyebrow" style="margin-top:10px">Referências cruzadas</div><div class="xr-chips">${xs.slice(0,6).map(x=>`<button class="chip" data-rp="xr" data-xr="${x.b}.${x.c}.${x.v1}">${Bible.refLabel(x)}</button>`).join("")}</div>`; place(); }).catch(()=>{});
  pop.onclick = async e=>{
    const b = e.target.closest("[data-rp]"); if(!b) return;
    const a = b.dataset.rp;
    if(a==="x") closePop();
    if(a==="copy"){ try{ await navigator.clipboard.writeText(`${text} (${Bible.refLabel(r)} ${Bible.VERSIONS[ver].short})`); toast("Copiado."); }catch(_){ toast("Não foi possível copiar aqui.", true); } }
    if(a==="open"){ closePop(); openBibleModal({ref:r, onInsert:null}); }
    if(a==="study"){ closePop(); Study.open(r); }
    if(a==="xr"){ const [bb,cc,vv] = b.dataset.xr.split(".").map(Number); refPopup(Bible.refLabel({b:bb,c:cc,v1:vv}), anchor); }
    if(a==="proj"){ Present.projectVerse(Bible.refLabel(r, true), text); closePop(); }
  };
  $("[data-rp=ver]",pop).onchange = e=>{ ver = e.target.value; load(); };
}
function closePop(){ if(pop){ pop.remove(); pop = null; } }
document.addEventListener("click", e=>{
  const a = e.target.closest("a.bref");
  if(a){ e.preventDefault(); refPopup(a.dataset.ref || a.textContent, a); return; }
  if(pop && !e.target.closest(".refpop")) closePop();
});
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closePop(); });

/* ---------- barra de formatação (estilo Word) ---------- */
let active = null, range = null;
document.addEventListener("focusin", e=>{ const r = e.target.closest && e.target.closest("[data-rich]"); if(r) active = r; });
document.addEventListener("selectionchange", ()=>{ const s = getSelection(); if(s.rangeCount && active && active.contains(s.anchorNode)) range = s.getRangeAt(0).cloneRange(); refreshState(); });
function restore(){ if(!active) return false; active.focus({preventScroll:true}); if(range){ const s = getSelection(); s.removeAllRanges(); s.addRange(range); } return true; }
const HL = [["#FFE500","Amarelo"],["#C6FF00","Verde-limão"],["#9DBEFF","Azul"],["#FF9CC6","Rosa"],["#FFB57A","Laranja"]];   // marca-textos Stabilo do Atlas Vivo
const TC = [["#111111","Preto"],["#0057FF","Azul"],["#FF6A00","Laranja"],["#FF0A78","Rosa"],["#7A00E6","Roxo"],["#00A83A","Verde"],["#E60000","Vermelho"]];
function toolbarHTML(){
  const b = (cmd, label, icon, extra="") => `<button type="button" class="tb" data-cmd="${cmd}" title="${label}" aria-label="${label}" ${extra}>${icon}</button>`;
  return `<div class="rtb" role="toolbar" aria-label="Formatação de texto">
    ${b("undo","Desfazer (Ctrl+Z)","↶")}${b("redo","Refazer (Ctrl+Y)","↷")}<span class="sep"></span>
    <select class="tbsel" data-cmd="block" title="Estilo do parágrafo" aria-label="Estilo do parágrafo"><option value="p">Normal</option><option value="h3">Título</option><option value="h4">Subtítulo</option><option value="blockquote">Citação</option></select>
    <select class="tbsel" data-cmd="size" title="Tamanho da letra" aria-label="Tamanho da letra"><option value="">Tamanho</option><option value="2">Pequeno</option><option value="3">Normal</option><option value="5">Grande</option><option value="6">Muito grande</option></select><span class="sep"></span>
    ${b("bold","Negrito (Ctrl+B)","<b>N</b>")}${b("italic","Itálico (Ctrl+I)","<i>I</i>")}${b("underline","Sublinhado (Ctrl+U)","<u>S</u>")}${b("strikeThrough","Tachado","<s>T</s>")}${b("superscript","Sobrescrito","x²")}${b("upper","TODAS MAIÚSCULAS: o trecho selecionado ou, sem seleção, a linha do cursor","AA")}${b("lower","todas minúsculas: o trecho selecionado ou, sem seleção, a linha do cursor","aa")}<span class="sep"></span>
    <span class="tbgrp" title="Marca-texto"><span class="tbl">Marca-texto</span>${HL.map(([c,n])=>`<button type="button" class="sw" data-cmd="hilite" data-v="${c}" title="Marca-texto ${n}" aria-label="Marca-texto ${n}" style="background:${c}"></button>`).join("")}<button type="button" class="sw none" data-cmd="hilite" data-v="transparent" title="Tirar marca-texto" aria-label="Tirar marca-texto">⌀</button></span>
    <span class="tbgrp" title="Cor da letra"><span class="tbl">Cor</span>${TC.map(([c,n])=>`<button type="button" class="sw" data-cmd="color" data-v="${c}" title="Letra ${n}" aria-label="Letra ${n}" style="background:${c}"></button>`).join("")}</span><span class="sep"></span>
    ${b("checklist","Checklist no Palco: marca a linha do cursor (ou as linhas selecionadas) para tocar quando já falou","☑ Checklist",'data-wide="1"')}${b("telao","Telão: a linha onde está o cursor (ou só o trecho que você selecionar) entra como slide. Toque de novo para tirar.","📽 Telão",'data-wide="1"')}<span class="sep"></span>${b("insertUnorderedList","Lista com marcadores","•≡")}${b("insertOrderedList","Lista numerada","1≡")}${b("outdent","Diminuir recuo","⇤")}${b("indent","Aumentar recuo","⇥")}<span class="sep"></span>
    ${b("justifyLeft","Alinhar à esquerda","⯇")}${b("justifyCenter","Centralizar","≡")}${b("justifyRight","Alinhar à direita","⯈")}${b("justifyFull","Justificar","☰")}<span class="sep"></span>
    ${b("removeFormat","Limpar formatação","Tx")}${b("bible","Inserir passagem bíblica",ic("bible"))}${b("linkrefs","Transformar referências em links",ic("eye"))}${b("expand","Abrir em janela grande",ic("slides"))}
  </div>`;
}
function exec(cmd, val){
  if(!restore()) return toast("Clique primeiro dentro de um campo de texto.");
  try{ document.execCommand("styleWithCSS", false, cmd==="hilite"||cmd==="color"); }catch(_){}
  if(cmd==="hilite"){ document.execCommand("hiliteColor", false, val) || document.execCommand("backColor", false, val); }
  else if(cmd==="color") document.execCommand("foreColor", false, val);
  else if(cmd==="block") document.execCommand("formatBlock", false, val);
  else if(cmd==="size"){ if(val) document.execCommand("fontSize", false, val); }
  else if(cmd==="removeFormat"){ document.execCommand("removeFormat"); document.execCommand("formatBlock", false, "p"); try{ document.execCommand("hiliteColor", false, "transparent"); }catch(_){} }
  else document.execCommand(cmd, false, val||null);
  fire(active);
}
/* ---- uma linha por bloco: assim dá para marcar UMA frase (telão ou checklist) sem levar o parágrafo inteiro junto ---- */
const BLK = /^(P|DIV|H3|H4|BLOCKQUOTE|UL|OL)$/;
const hasInk = n => !!(n.textContent||"").replace(/[\s ​]/g,"");
function unwrapBlocks(el){   // um DIV que só embrulha outros blocos some; os filhos sobem
  for(let g = 0; g < 300; g++){
    const w = [...el.querySelectorAll("div,p")].find(n => !n.closest("li,blockquote") && [...n.children].some(c=>BLK.test(c.tagName)));
    if(!w) break;
    const frag = document.createDocumentFragment(); let run = null;
    [...w.childNodes].forEach(c=>{
      if(c.nodeType===1 && BLK.test(c.tagName)){ run = null; frag.appendChild(c); return; }
      if(!run){ if((c.nodeType===3 && !c.nodeValue.trim()) || (c.nodeType===1 && c.tagName==="BR")){ c.remove(); return; } run = document.createElement("div"); frag.appendChild(run); }
      run.appendChild(c);
    });
    w.replaceWith(frag);
  }
}
function wrapLoose(el){      // texto solto direto no campo ganha o seu bloco
  let run = null;
  [...el.childNodes].forEach(c=>{
    if(c.nodeType===1 && BLK.test(c.tagName)){ run = null; return; }
    if(!run){ if(c.nodeType===3 && !c.nodeValue.trim()) return; run = document.createElement("div"); c.before(run); }
    run.appendChild(c);
  });
}
function splitLines(b, cls){ // um bloco com quebras de linha vira um bloco por linha (a formatação é partida junto)
  if(!/^(P|DIV|H3|H4)$/.test(b.tagName) || !hasInk(b) || !b.querySelector("br")) return [];
  b.classList.remove(cls); if(!b.className) b.removeAttribute("class");   // um bloco de várias linhas marcado inteiro foi engano: recomeça desmarcado
  const parts = [];
  for(let g = 0; g < 400; g++){
    const br = b.querySelector("br"); if(!br) break;
    const r = document.createRange(); r.setStart(b, 0); r.setEndBefore(br);
    const nb = b.cloneNode(false); nb.appendChild(r.extractContents());
    const rest = b.querySelector("br"); if(rest) rest.remove();
    if(!hasInk(nb) && !nb.querySelector("[data-mk]")){ nb.innerHTML = "<br>"; nb.removeAttribute("class"); }
    b.before(nb); parts.push(nb);
  }
  if(!hasInk(b) && !b.querySelector("[data-mk]")) b.remove(); else parts.push(b);
  return parts;
}
/* as linhas que não foram marcadas voltam a ficar juntas, como estavam: só a linha marcada ganha bloco próprio */
function rejoinLines(parts, hit){
  let run = [];
  const flush = () => {
    while(run.length && !hasInk(run[0])) run.shift();
    while(run.length && !hasInk(run[run.length-1])) run.pop();
    const a = run[0];
    run.slice(1).forEach(p=>{ a.appendChild(document.createElement("br")); if(hasInk(p)) a.append(...p.childNodes); p.remove(); });
    run = [];
  };
  parts.forEach(p=>{ if(hit.includes(p)) flush(); else run.push(p); });
  flush();
}
/* marca/desmarca as linhas tocadas pela seleção: "pj" = aparece no telão; "ck" = checklist no Palco */
function toggleCk(cls="ck"){
  if(!restore()) return toast("Clique primeiro dentro de um campo de texto.");
  const el = active, sel = getSelection(); if(!sel.rangeCount) return;
  const r0 = sel.getRangeAt(0); if(!el.contains(r0.commonAncestorContainer)) return toast("Clique primeiro dentro de um campo de texto.");
  const collapsed = r0.collapsed, nm = cls==="pj" ? "para o telão" : "como checklist no Palco";
  // marcadores invisíveis guardam o lugar da seleção enquanto as linhas são reorganizadas
  const mk = () => { const s = document.createElement("span"); s.setAttribute("data-mk", "1"); return s; };
  const m1 = mk(), m2 = mk();
  const re = r0.cloneRange(); re.collapse(false); re.insertNode(m2);
  const rs = r0.cloneRange(); rs.collapse(true); rs.insertNode(m1);
  const between = () => { const r = document.createRange(); r.setStartAfter(m1); r.setEndBefore(m2); return r; };
  let groups = [], hit = [];
  const finish = msg => {
    groups.forEach(g=>rejoinLines(g, hit));
    const fin = between(); m1.remove(); m2.remove(); el.normalize();
    try{ sel.removeAllRanges(); sel.addRange(fin); range = fin.cloneRange(); }catch(_){}
    fire(el); if(msg) toast(msg);
  };
  // trecho já marcado dentro de uma linha: tocar de novo desmarca
  const inSpan = cls==="pj" && m1.parentElement && m1.parentElement.closest("span.pj");
  if(inSpan && el.contains(inSpan)){ inSpan.replaceWith(...inSpan.childNodes); return finish("Tirado do telão."); }
  unwrapBlocks(el); wrapLoose(el);
  groups = [...el.children].filter(n=>between().intersectsNode(n)).map(n=>splitLines(n, cls));
  const blocks = []; [...el.children].forEach(n=>{ if(/^(UL|OL)$/.test(n.tagName)) blocks.push(...n.children); else if(/^(P|DIV|H3|H4|BLOCKQUOTE)$/.test(n.tagName)) blocks.push(n); });
  const iA = blocks.findIndex(b=>b.contains(m1)); let iZ = blocks.findIndex(b=>b.contains(m2));
  if(iA < 0 || iZ < 0) return finish("Selecione o texto que deve ser marcado.");
  if(iZ > iA){ const pre = document.createRange(); pre.setStart(blocks[iZ], 0); pre.setEndBefore(m2); if(!pre.toString().trim()) iZ--; }   // seleção que só encosta no começo da linha seguinte não a leva junto
  hit = blocks.slice(iA, iZ + 1).filter(b=>hasInk(b));
  if(!hit.length) return finish("Selecione o texto que deve ser marcado.");
  // só um trecho de uma linha selecionado: vai para o telão só esse trecho
  if(cls==="pj" && !collapsed && hit.length===1 && !hit[0].classList.contains("pj")){
    const rr = between(), part = rr.toString().replace(/\s+/g," ").trim(), whole = (hit[0].textContent||"").replace(/\s+/g," ").trim();
    if(part && part !== whole){
      const sp = document.createElement("span"); sp.className = "pj"; sp.appendChild(rr.extractContents());
      sp.querySelectorAll("span.pj").forEach(x=>x.replaceWith(...x.childNodes));
      rr.insertNode(sp); m1.remove(); m2.remove(); sp.before(m1); sp.after(m2);
      return finish("Só o trecho selecionado vai para o telão.");
    }
  }
  const on = !hit.every(b=>b.classList.contains(cls));
  hit.forEach(b=>{ b.classList.toggle(cls, on); if(!b.className) b.removeAttribute("class"); if(on && cls==="pj") b.querySelectorAll("span.pj").forEach(x=>x.replaceWith(...x.childNodes)); });
  finish(on ? `${hit.length} ${hit.length>1?"linhas marcadas":"linha marcada"} ${nm}.` : (cls==="pj" ? "Tirado do telão." : "Checklist removido."));
}
/* ---- MAIÚSCULAS / minúsculas: troca a caixa do trecho selecionado (ou da linha do cursor) letra por letra, dentro dos próprios textos:
   grifos, cores, checklist, telão e a estrutura das linhas não mudam. As referências bíblicas (links) ficam como estão: "Jo 3:16" não vira "JO 3:16".
   O botão ↶ (ou Ctrl+Z) logo em seguida desfaz a troca. ---- */
let lastCase = null;
function changeCase(up){
  if(!restore()) return toast("Clique primeiro dentro de um campo de texto.");
  const el = active, sel = getSelection();
  if(!sel.rangeCount || !el.contains(sel.anchorNode)) return toast("Clique primeiro dentro de um campo de texto.");
  const keep = sel.getRangeAt(0), back = [keep.startContainer, keep.startOffset, keep.endContainer, keep.endOffset];   // para devolver a seleção (ou o cursor) depois
  if(sel.isCollapsed){ try{ sel.modify("move", "backward", "paragraphboundary"); sel.modify("extend", "forward", "paragraphboundary"); }catch(_){} }
  if(sel.isCollapsed){   // navegador sem esse recurso, ou linha vazia: o bloco onde está o cursor
    let blk = sel.anchorNode; while(blk && blk!==el && !(blk.nodeType===1 && /^(P|DIV|LI|H3|H4|BLOCKQUOTE)$/.test(blk.tagName))) blk = blk.parentNode;
    const r0 = document.createRange(); r0.selectNodeContents(blk || el); sel.removeAllRanges(); sel.addRange(r0);
  }
  const r = sel.getRangeAt(0), sc = r.startContainer, so = r.startOffset, ec = r.endContainer, eo = r.endOffset;
  const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), items = []; let any = false;
  while(tw.nextNode()){
    const n = tw.currentNode; if(!r.intersectsNode(n)) continue;
    const t = n.nodeValue, a = n===sc ? so : 0, z = n===ec ? eo : t.length; if(z <= a) continue;
    any = true; if(n.parentElement && n.parentElement.closest("a")) continue;
    const mid = t.slice(a, z), out = up ? mid.toLocaleUpperCase("pt-BR") : mid.toLocaleLowerCase("pt-BR");
    if(out !== mid) items.push({n, old:t, val:t.slice(0, a) + out + t.slice(z)});
  }
  items.forEach(i=>{ i.n.nodeValue = i.val; });
  caseSel(back);
  if(!any) return toast("Selecione o texto que quer mudar.");
  if(!items.length) return;
  fire(el);
  lastCase = {el, items, back, after: el.innerHTML};
}
function caseSel(b){   // trocar o texto de um nó zera a seleção do navegador: repõe no mesmo lugar
  try{ const lim = (n, o) => Math.min(o, n.nodeType===3 ? n.nodeValue.length : n.childNodes.length), nr = document.createRange(); nr.setStart(b[0], lim(b[0], b[1])); nr.setEnd(b[2], lim(b[2], b[3])); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(nr); range = nr.cloneRange(); }catch(_){}
}
function undoCase(){
  const c = lastCase; if(!c || c.el !== active || !c.el.isConnected || c.el.innerHTML !== c.after) return false;
  lastCase = null; c.items.forEach(i=>{ if(i.n.isConnected) i.n.nodeValue = i.old; }); caseSel(c.back); fire(c.el); return true;
}
document.addEventListener("keydown", e=>{
  if(!lastCase || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey || String(e.key).toLowerCase() !== "z") return;
  const f = e.target.closest && e.target.closest("[data-rich]"); if(f && f === lastCase.el && undoCase()) e.preventDefault();
}, true);
function fire(el){ if(el) el.dispatchEvent(new Event("input", {bubbles:true})); }
function insertHTML(html){ if(!restore()) return false; document.execCommand("insertHTML", false, html); fire(active); return true; }
document.addEventListener("mousedown", e=>{ if(e.target.closest(".rtb button")) e.preventDefault(); });
document.addEventListener("click", e=>{
  const t = e.target.closest(".rtb [data-cmd]"); if(!t || t.tagName==="SELECT") return;
  const cmd = t.dataset.cmd;
  if(cmd==="bible"){ const el = active; if(!el) return toast("Clique primeiro dentro de um campo de texto."); const saved = range; openBibleModal({ref:null, onInsert:(ref, text)=>{ active = el; range = saved; insertHTML(` <a class="bref" href="#" data-ref="${esc(ref)}">${esc(ref)}</a> — “${esc(text)}” `); }}); return; }
  if(cmd==="linkrefs"){ if(!active) return toast("Clique primeiro dentro de um campo de texto."); active.innerHTML = linkify(sanitize(active.innerHTML)); fire(active); toast("Referências transformadas em links."); return; }
  if(cmd==="expand"){ expand(active); return; }
  if(cmd==="checklist"){ toggleCk("ck"); return; }
  if(cmd==="telao"){ toggleCk("pj"); return; }
  if(cmd==="upper" || cmd==="lower"){ changeCase(cmd==="upper"); return; }
  if(cmd==="undo" && undoCase()) return;
  exec(cmd, t.dataset.v);
});
document.addEventListener("change", e=>{ const s = e.target.closest(".rtb select[data-cmd]"); if(!s) return; exec(s.dataset.cmd, s.value); if(s.dataset.cmd==="size") s.value = ""; });
function refreshState(){
  document.querySelectorAll(".rtb [data-cmd]").forEach(b=>{ const c = b.dataset.cmd; if(["bold","italic","underline","strikeThrough","insertUnorderedList","insertOrderedList"].includes(c)){ let on = false; try{ on = active && document.queryCommandState(c); }catch(_){} b.classList.toggle("on", !!on); } });
}
/* colar do Word sem trazer lixo */
document.addEventListener("paste", e=>{
  const el = e.target.closest && e.target.closest("[data-rich]"); if(!el) return;
  const html = e.clipboardData.getData("text/html"), txt = e.clipboardData.getData("text/plain");
  e.preventDefault();
  document.execCommand("insertHTML", false, html ? sanitize(html.replace(/<!--[\s\S]*?-->/g,"").replace(/class="?Mso[^"\s>]*"?/g,"")) : toHTML(txt));
  fire(el);
});
/* atalhos */
document.addEventListener("keydown", e=>{
  if(!(e.ctrlKey||e.metaKey) || !e.target.closest || !e.target.closest("[data-rich]")) return;
  const k = e.key.toLowerCase();
  if(k==="h"){ e.preventDefault(); exec("hilite", HL[0][0]); }
});
/* links automáticos ao sair do campo */
document.addEventListener("focusout", e=>{
  const el = e.target.closest && e.target.closest("[data-rich]"); if(!el) return;
  /* indo para a barra de formatação ou para uma janela: não mexe no texto agora, para não perder o ponto onde o cursor estava */
  const to = e.relatedTarget; if(to && to.closest && to.closest(".rtb, .modal-bg, .refpop")) return;
  const before = el.innerHTML, after = linkify(tidy(sanitize(before)));
  if(after !== before && !el.contains(document.activeElement)){ el.innerHTML = after; fire(el); }
});
function field(k, val, attrs="", ph="", cls=""){ return `<div class="rich ${cls}" contenteditable="true" spellcheck="true" data-rich data-k="${k}" ${attrs} data-ph="${esc(ph)}">${edit(val)}</div>`; }
function expand(el){
  if(!el) return toast("Clique primeiro dentro de um campo de texto.");
  const lbl = (el.closest(".f") && el.closest(".f").firstChild && el.closest(".f").firstChild.textContent || "Texto").trim();
  modal(`<div class="row" style="justify-content:space-between;margin-bottom:8px"><h2>${esc(lbl)}</h2><button class="btn pri" data-close>Concluir</button></div>${toolbarHTML()}<div class="rich big" contenteditable="true" data-rich id="bigEd">${el.innerHTML}</div>`, (md)=>{
    const big = $("#bigEd", md); big.focus(); active = big;
    big.addEventListener("input", ()=>{ el.innerHTML = big.innerHTML; fire(el); });
  }, "wide");
}

/* ---------- subtópicos (cada um com as suas anotações) ---------- */
const subHas = s => [s.obs, s.app, s.illus].some(v=>plain(v).trim());
function subsHTML(t, i){
  const subs = t.subs || [];
  const gen = [t.obs, t.app, t.illus].some(v=>plain(v).trim()), own = subs.some(subHas);
  return `<div class="full subs"><div class="row" style="justify-content:space-between"><span class="f-l">Subtópicos <span class="muted small">(cada um tem a sua observação e a sua aplicação; no Palco, as anotações trocam quando você passa de um subtópico para o outro)</span></span><span class="row" style="gap:4px">${subs.length && gen ? `<button class="btn sm ${own?"ghost":"gold"}" type="button" data-tm="subdist" data-i="${i}" title="Reparte a observação, a aplicação e a ilustração do tópico entre os subtópicos">${ic("down")}Distribuir as anotações do tópico</button>` : ""}<button class="btn sm ghost" type="button" data-tm="subai" data-i="${i}">${ic("spark")}Extrair das anotações</button></span></div>
    <div class="sublist">${subs.map((s,j)=>{ const open = s.open!==false, at = `data-t="${i}" data-s="${j}"`, il = s.illusOn || plain(s.illus).trim();
      return `<div class="subcard ${open?"":"shut"}"><div class="subrow"><span class="subn">${String.fromCharCode(97+j)})</span><input class="in" data-sub="${i}:${j}" value="${esc(s.text)}" placeholder="Subtópico"><button class="iconbtn ${s.screen===false?"":"on"}" type="button" data-tm="subscr" data-i="${i}" data-j="${j}" title="${s.screen===false?"Não aparece como slide (toque para mostrar)":"Aparece como slide no telão (toque para esconder)"}" style="${s.screen===false?"opacity:.4":"color:var(--azul)"}">${ic("cast")}</button><button class="iconbtn" type="button" data-tm="subup" data-i="${i}" data-j="${j}" title="Subir">${ic("up")}</button><button class="iconbtn" type="button" data-tm="subdel" data-i="${i}" data-j="${j}" title="Excluir">${ic("trash")}</button><button class="iconbtn subchev" type="button" data-tm="subtog" data-i="${i}" data-j="${j}" title="${open?"Recolher as anotações deste subtópico":"Abrir as anotações deste subtópico"}" aria-expanded="${open}">${ic("chev")}</button></div>
      ${open ? `<div class="subnotes"><div class="f">Observação deste subtópico${field("obs", s.obs, at, "O que o texto ensina neste ponto", "sm")}</div><div class="f">Aplicação deste subtópico${field("app", s.app, at, "Como isso se aplica hoje", "sm")}</div>${il ? `<div class="f full">Ilustração deste subtópico${field("illus", s.illus, at, "História, exemplo, imagem", "sm")}</div>` : `<div class="full"><button class="btn sm ghost" type="button" data-tm="subillus" data-i="${i}" data-j="${j}">${ic("plus")}Ilustração deste subtópico</button></div>`}</div>` : (subHas(s) ? `<div class="muted small subhint">Tem anotações. Toque na seta para abrir.</div>` : "")}</div>`; }).join("")}</div>
    <button class="btn sm" type="button" data-tm="subadd" data-i="${i}">${ic("plus")}Subtópico</button></div>`;
}
/* reparte as anotações do tópico: cada parágrafo ou marcador vai para o subtópico escolhido */
function blocksOf(html){
  html = edit(html); if(!plain(html).trim()) return [];
  const doc = new DOMParser().parseFromString(`<div id="r">${html}</div>`, "text/html"), root = doc.getElementById("r"), list = [];
  let inline = "";
  const flush = ()=>{ if(inline.replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").trim()) list.push({html:`<p>${inline}</p>`}); inline = ""; };
  [...root.childNodes].forEach(n=>{
    if(n.nodeType===1 && /^(UL|OL)$/.test(n.tagName)){ flush(); const tag = n.tagName.toLowerCase(); [...n.children].forEach(li=>{ if(li.textContent.trim()) list.push({html:`<${tag}>${li.outerHTML}</${tag}>`, list:tag}); }); }
    else if(n.nodeType===1 && /^(P|DIV|H3|H4|BLOCKQUOTE)$/.test(n.tagName)){ flush(); if(n.textContent.trim()) list.push({html:n.outerHTML}); }
    else inline += n.nodeType===1 ? n.outerHTML : esc(n.textContent);
  });
  flush();
  return list.map(b=>Object.assign(b, {text: plain(b.html).replace(/^•\s*/,"").replace(/\s+/g," ").trim()}));
}
function joinBlocks(bs){
  let h = "";
  bs.forEach(b=>{ const end = b.list ? `</${b.list}>` : ""; if(end && h.endsWith(end)) h = h.slice(0, -end.length) + b.html.slice(b.list.length+2); else h += b.html; });
  return h;
}
function distributeModal(m, ti){
  const t = m.topics[ti], subs = t.subs || [];
  if(!subs.length) return toast("Crie os subtópicos primeiro.");
  const data = [["obs","Observação"],["app","Aplicação"],["illus","Ilustração"]].map(([k,l])=>({k, l, bs:blocksOf(t[k])})).filter(x=>x.bs.length);
  if(!data.length) return toast("Não há observação, aplicação ou ilustração no tópico para distribuir.");
  // palpite: se a quantidade de trechos é igual à de subtópicos, um para cada, na ordem; senão fica no geral para você escolher
  data.forEach(d=>d.bs.forEach((b,n)=>{ b.to = d.bs.length===subs.length ? n : -1; }));
  const opts = sel => `<option value="-1" ${sel<0?"selected":""}>Geral do tópico</option>` + subs.map((s,j)=>`<option value="${j}" ${sel===j?"selected":""}>${String.fromCharCode(97+j)}) ${esc(String(s.text||"").slice(0,48))}</option>`).join("");
  modal(`<h2>Distribuir as anotações pelos subtópicos</h2><p class="muted small">Escolha para qual subtópico vai cada trecho. O que ficar em “Geral do tópico” continua no tópico e aparece no Palco antes do primeiro subtópico. Uma versão da mensagem é guardada antes, para você poder voltar atrás.</p>
  ${data.map((d,a)=>`<div class="eyebrow" style="margin:14px 0 6px">${d.l}</div><div class="grid" style="gap:6px">${d.bs.map((b,n)=>`<div class="distrow"><div class="disttxt">${esc(b.text.slice(0,240))}${b.text.length>240?"…":""}</div><select class="in" data-d="${a}:${n}" aria-label="Destino deste trecho">${opts(b.to)}</select></div>`).join("")}</div>`).join("")}
  <div class="acts"><button class="btn" data-close>Cancelar</button><button class="btn pri" id="distOk">Distribuir</button></div>`, (md, close)=>{
    $("#distOk", md).onclick = ()=>{
      $$("[data-d]", md).forEach(s=>{ const [a,n] = s.dataset.d.split(":").map(Number); data[a].bs[n].to = +s.value; });
      pushVersion(m, true);
      let moved = 0;
      data.forEach(d=>{
        subs.forEach((s,j)=>{ const mine = d.bs.filter(b=>b.to===j); if(!mine.length) return; s[d.k] = (plain(s[d.k]).trim() ? edit(s[d.k]) : "") + joinBlocks(mine); s.open = true; if(d.k==="illus") s.illusOn = true; moved += mine.length; });
        t[d.k] = joinBlocks(d.bs.filter(b=>b.to<0));
      });
      save("msg", m.id); close(); rerender(); toast(moved ? `${moved} trecho(s) distribuído(s) pelos subtópicos.` : "Nada foi movido.");
    };
  }, "wide");
}

/* ---------- referências correlacionadas ---------- */
async function relatedModal(m, ti){
  const t = ti>=0 ? m.topics[ti] : null;
  const scope = t ? `TÓPICO: ${t.title}\nVersículo base: ${t.verse}\nAnotações: ${plain(t.obs)} ${plain(t.app)} ${(t.subs||[]).map(x=>`${x.text}: ${plain(x.obs)} ${plain(x.app)}`).join(" ")} ${plain(t.notes)}` : `MENSAGEM: ${m.title}\nTexto-base: ${m.baseText}\nIdeia central: ${plain(m.proposition)}`;
  const md = modal(`<h2>${ic("bible")} Referências relacionadas ${t?`a “${esc(t.title)}”`:"à mensagem"}</h2><p class="muted small">Passagens que tratam do mesmo assunto. O texto vem da Bíblia do app; a IA só sugere onde procurar. Confira o contexto antes de pregar.</p><div id="relOut"><div class="empty"><span class="spin"></span> Procurando referências…</div></div><div class="acts" id="relActs" hidden>${t?`<button class="btn pri" data-ins="refs">Adicionar às referências de apoio (Palco)</button><button class="btn" data-ins="notes">Inserir nas notas privadas</button><button class="btn" data-ins="obs">Inserir na observação</button>`:`<button class="btn" data-ins="intro">Inserir na introdução</button>`}<button class="btn" data-close>Fechar</button></div>`, null, "wide");
  try{
    const d = await ask(`Liste de 8 a 10 referências bíblicas que tratam do mesmo assunto do conteúdo abaixo, de livros variados (AT e NT), incluindo paralelos, fundamentos e exemplos narrativos. Use apenas referências que você tem certeza que existem e dizem isso. Formato da referência: abreviação brasileira, capítulo:versículos (ex.: Jn 1:3, Sl 139:7-10, Hb 5:8-9). Para cada uma, explique em uma frase a ligação com o tema e classifique: "paralelo", "fundamento", "exemplo", "contraste" ou "aplicação".
Responda SOMENTE com JSON: {"refs":[{"ref":"","tipo":"","porque":""}]}
${scope}`, {json:true});
    const list = [];
    for(const x of (d.refs||[])){ const r = Bible.parseRef(x.ref); if(!r || !r.v1) continue; let txt = ""; try{ txt = await Bible.getText(r, settings().ver); }catch(_){} if(!txt) continue; list.push({ref:Bible.refLabel(r), tipo:x.tipo||"", porque:x.porque||"", txt}); }
    if(!list.length) throw {message:"Nenhuma referência válida foi encontrada. Tente de novo."};
    $("#relOut",md).innerHTML = `<div class="grid" style="gap:8px">${list.map((x,k)=>`<label class="card" style="display:flex;gap:10px;cursor:pointer;padding:12px"><input type="checkbox" data-k="${k}" checked style="margin-top:4px"><div><div class="row" style="gap:6px"><a class="bref" href="#" data-ref="${esc(x.ref)}">${esc(x.ref)}</a><span class="chip">${esc(x.tipo)}</span></div><div class="small muted" style="margin:4px 0">${esc(x.porque)}</div><div style="font:italic 15px/1.5 var(--serif)">${esc(x.txt)}</div></div></label>`).join("")}</div>`;
    $("#relActs",md).hidden = false;
    $("#relActs",md).onclick = e=>{ const b = e.target.closest("[data-ins]"); if(!b) return;
      const picked = list.filter((_,k)=>$(`[data-k="${k}"]`,md).checked); if(!picked.length) return toast("Marque ao menos uma referência.");
      if(b.dataset.ins==="refs"){ const cur = String(t.refs||"").split(/[;\n]+/).map(x=>x.trim()).filter(Boolean); picked.forEach(x=>{ if(!cur.includes(x.ref)) cur.push(x.ref); }); t.refs = cur.join("; "); save("msg", m.id); md.close(); rerender(); toast(`${picked.length} referência(s) de apoio adicionada(s).`); return; }
      const html = `<p><b>Referências relacionadas:</b></p><ul>${picked.map(x=>`<li><a class="bref" href="#" data-ref="${esc(x.ref)}">${esc(x.ref)}</a> — ${esc(x.porque)}</li>`).join("")}</ul>`;
      const tgt = b.dataset.ins; if(t){ t[tgt] = (edit(t[tgt]) ? edit(t[tgt]) : "") + html; } else { m[tgt] = (edit(m[tgt])||"") + html; }
      save("msg", m.id); md.close(); rerender(); toast(`${picked.length} referência(s) inserida(s).`); };
  }catch(e){ $("#relOut",md).innerHTML = ""; md.close(); aiErr(e); }
}

/* ---------- frases: Motor de Frases Potthyer (método resumido da skill /motor-de-frases-potthyer) ---------- */
const MOTOR = `MOTOR DE FRASES POTTHYER (Pr. Potthyer Vieira; linha pentecostal clássica: avivamento, discipulado, santidade, liderança, família). Escreva em português do Brasil.
CAMADAS: Axioma = verdade-princípio afirmativa e universal, que não aponta para ninguém. Frase de impacto = o axioma com forma (ritmo, imagem, contraste). Frase de confronto = a frase de impacto apontada para o ouvinte: arranca UMA desculpa específica.
DNA: 1) verdade bíblica por trás; 2) alvo = uma desculpa específica que a pessoa conta a si mesma; 3) virada: começa onde o ouvinte está confortável e termina onde ele não queria estar; 4) lâmina concreta: palavra do cotidiano que rebaixa a prática vazia (dieta, clube, palco, teatro, bate-papo, crachá); 5) peso no fim: a palavra mais forte fica por último; 6) um fôlego: uma ideia só.
GOSTO DO POTTHYER: objeto concreto do cotidiano no começo (agenda, senha do celular, tempo de igreja), nada de abstração teológica no início; UMA imagem só do começo ao fim (o final continua a metáfora do começo); clareza acima de enigma (entende-se na primeira escuta); golpe e virada fundidos em UMA frase. REJEITADO: frase que consola ou massageia o ego; frase educada ou sóbria demais; metáfora esperta sem verdade crua; trocadilho forçado; imagem bíblica obscura como gancho; peça com dois pontos finais.
TOM: confronto, exortação, provocação bíblica e transformação; a verdade nua e crua que tira da inércia. Mira o ego, o orgulho, a inércia e o autoengano; nunca massageia o ego. Pode nomear o caráter (mentiroso, impostor, hipócrita, covarde, morno) SOMENTE quando um texto bíblico sustenta o rótulo (mentiroso 1Jo 2:4; enganar-se Tg 1:22; hipócrita e sepulcro caiado Mt 23:27; morno, nu e cego Ap 3:15-17; lábios × coração Is 29:13; Deus não se deixa escarnecer Gl 6:7).
LÉXICO (prefira as palavras fortes). Rótulos: mentiroso, impostor, hipócrita, covarde, morno, fariseu, fingido, farsante, omisso, frouxo, espectador, plateia, turista, consumidor, figurante, religioso, raso, oco. Verbos de exposição: desmascarar, expor, arrancar, rasgar, quebrar, matar, crucificar, enterrar, derrubar, cortar, confrontar, demolir, sacudir, acordar, podar. Verbos do autoengano: fingir, esconder, encobrir, negociar com o pecado, maquiar, disfarçar, encenar, terceirizar a fé, adiar, justificar, espiritualizar, romantizar, normalizar, tolerar, acariciar o pecado, barganhar, estacionar, colecionar sermões. Rebaixadores: teatro, palco, show, encenação, farsa, fachada, máscara, bate-papo, clube, terapia de grupo, hobby, evento, dieta, rotina, ritual, amuleto, enfeite, figurino, crachá, selfie, vitrine, verniz, casca. Estados: morto, morno, cego, nu, podre, cativeiro, prisão, algema, coleira, anestesiado, adormecido, refém, endurecido, cauterizado, seco, infrutífero, estagnado, dividido. Preço: cruz, sangue, altar, joelho, fogo, poda, morte, renúncia, entrega, arrependimento, quebrantamento, obediência, santidade, verdade, raiz, fruto, caráter, cicatriz.
PARES QUE RIMAM (motivo → preço; no máximo um par por peça): reputação→humilhação; verdade→mediocridade; comportamento→entendimento; conforto→confronto; aparência→essência; tolerância→herança; rotina→ruína; segredo→medo; desculpa→culpa; vaidade→verdade; tradição→transformação; conveniência→obediência; omissão→destruição; negligência→consequência; religiosidade→intimidade; emoção→conversão; fama→lama; posição→submissão.
OS 16 MOLDES: 1 Reinterpretação "Às vezes não é [desculpa], é [verdade]"; 2 Rebaixamento "[Prática] sem [essência] é só [coisa banal]"; 3 Antítese espelhada; 4 Ultimato "Ou A destrói B, ou B destrói A"; 5 Pergunta-espelho; 6 Proibição de rótulo "Não chame de [nome nobre] o que é [nome real]"; 7 Condição prévia "Quem não [A] não está pronto para [B]"; 8 Medida invertida "Não se mede por [óbvio], mas por [real]"; 9 Paradoxo; 10 Redefinição; 11 Contraste de corpo, lugar ou tempo (mão×rosto, domingo×segunda); 12 Som (palavras parecidas que viram o sentido); 13 Comparação de custo "É mais fácil X do que Y"; 14 Desafio prático; 15 Condicional de prioridade; 16 Lema.
FÓRMULA FINAL DA FRASE: UMA frase só (um único ponto final), até cerca de 18 palavras, quanto mais curta melhor; golpe e virada fundidos: uma lei ("Todo altar que você não derruba…"), uma ordem ("Arranque…") ou um chamado ("Seja…"), em "você", seguida do que está em jogo; a imagem ganha nome: fecha com uma palavra de peso moral que nomeia o motivo ou o preço; sem vírgula entre sujeito e verbo.
AXIOMA: lei de legado, sem "você", na mesma imagem da frase: "O que o pai [não renuncia / esconde / vive]… [vira / dá fruto / desenha]… do filho".
REFERÊNCIAS: na frase pronta, frase limpa com TODAS as referências juntas no fim, num único parêntese antes do ponto final, na ordem dos trechos. Ex.: "…se ajoelharem nele (Jz 6:25; 2Rs 17:41; Jr 9:14)." Abreviações brasileiras (Gn, Êx, Sl, Pv, Is, Jr, Ez, Mt, Mc, Lc, Jo, At, Rm, 1Co, Gl, Ef, Fp, Tg, 1Pe, 1Jo, Ap).
GUARDA-CORPOS: fidelidade bíblica acima do efeito; confrontar a falta de fruto sem dizer que a salvação depende de desempenho; o alvo é o ouvinte ("você") e a desculpa dele, nunca pessoa nomeada, grupo, denominação ou líder; filhos e casa = influência e consequência, não culpa herdada (Ez 18:20); nada de prosperidade nem barganha com Deus; não prometer o que Deus não prometeu; use só referências bíblicas que você tem certeza de que existem e dizem isso. Se a frase ficar igual ou muito próxima de uma frase conhecida de outro autor, descarte-a.
NÍVEL (peças aprovadas, só para calibrar; NÃO copiar): "Todo altar que você não derruba abre caminho para seus filhos se ajoelharem nele (Jz 6:25; 2Rs 17:41; Jr 9:14)." · "Arranque com a verdade o que você esconde, antes que a sua casa coma o fruto da mediocridade (Pv 28:13; Ef 4:25; Js 7:21-25; Pv 1:31)." · "Seja parecido com Deus dentro de casa, antes que seus filhos pensem que Deus é parecido com você (Ef 5:1; 1Tm 4:12; Sl 50:21; Rm 2:24)." · "O que o pai não renuncia vira altar na vida do filho (Lc 14:33; Jz 6:25; Êx 20:4-5)." · "Jejum sem arrependimento é só dieta." · "Discipulado sem confronto é só bate-papo." · "O arrependimento não é quando você chora, é quando você muda." · "Não espiritualize o que deve ser resolvido com posicionamento." · "Unção sem caráter é um palco montado para a queda." · "Às vezes não é o silêncio de Deus, é o barulho da sua agenda."`;
function motorCtx(m, t){
  if(!t) return `Mensagem: ${m.title}\nTexto-base: ${m.baseText} ${m.baseTextBody||""}\nIdeia central: ${plain(m.proposition)}\nTópicos: ${m.topics.map(x=>x.title).join("; ")}\nConclusão: ${plain(m.conclusion)}\nApelo: ${plain(m.appeal)}`.slice(0, 7000);
  const subs = (t.subs||[]).filter(s=>s.text).map((s,j)=>`${String.fromCharCode(97+j)}) ${s.text}${subHas(s) ? " — " + [plain(s.obs), plain(s.app)].filter(Boolean).join(" | ") : ""}`).join("\n");
  return `Mensagem: ${m.title}\nTexto-base da mensagem: ${m.baseText}\nIdeia central: ${plain(m.proposition)}\nTÓPICO: ${t.title}\nVersículo do tópico: ${t.verse} ${t.verseText||""}\n${subs?`Subtópicos:\n${subs}\n`:""}Observação: ${plain(t.obs)}\nAplicação: ${plain(t.app)}\nNotas do pregador: ${plain(t.notes)}\nFrase-chave atual: ${t.key||"(nenhuma)"}`.slice(0, 7000);
}
function phrasesModal(m, ti){
  if(!Caps.ai) return toast("A IA só funciona com o PresenterPro aberto no Claude.", true);
  const t = ti>=0 ? m.topics[ti] : null;
  const s = {mode:"guiada", step:0, truth:"", exc:[], A:[], a:null, aOwn:"", B:[], b:null, miss:"", V:[], ax:"", falar:"", noA:[], noB:[]};
  const LBL = {guiada:"Gerar os começos (parte A)", rapido:"Gerar 5 frases e o axioma", lapidar:"Lapidar a frase"};
  const md = modal(`<h2>${ic("spark")} Motor de Frases ${t?`· “${esc(t.title)}”`:"· conclusão e apelo"}</h2>
    <p class="muted small" style="margin:0 0 10px">O método do seu /motor-de-frases-potthyer: primeiro o golpe (parte A); depois a virada (parte B), criada a partir do começo que você escolher; por fim, a fusão numa frase só, com as referências juntas no fim.</p>
    <div class="seg" id="mfMode"><button type="button" class="on" data-mode="guiada">Seleção guiada</button><button type="button" data-mode="rapido">Rápido: 5 frases + axioma</button><button type="button" data-mode="lapidar">Lapidar a minha frase</button></div>
    <label class="f" style="margin-top:10px"><span id="mfIdeaL">Desculpa-alvo, ideia ou rascunho (opcional)</span><textarea class="in" id="mfIdea" rows="2" placeholder="Ex.: “eu oro, então estou bem”"></textarea></label>
    <div class="row" style="margin-top:8px"><label class="small muted" for="mfStake">O que está em jogo</label><select class="in" id="mfStake" style="width:auto"><option value="fam">a família e a casa (padrão do método)</option><option value="livre">o que o tema pedir</option></select><button type="button" class="btn gold" id="mfGo">${ic("spark")}<span id="mfGoL">${LBL.guiada}</span></button></div>
    <div id="mfOut" style="margin-top:14px"></div><div class="acts"><button class="btn" data-close>Fechar</button></div>`, null, "wide");
  const out = $("#mfOut", md), idea = () => $("#mfIdea", md).value.trim();
  const stake = () => $("#mfStake", md).value==="fam" ? "a família (os filhos, a casa): “antes que seus filhos…”, “antes que a sua casa…”" : "o que o tema do tópico pedir (a família, a própria vida do ouvinte ou a igreja)";
  const ctx = () => `\n\nMATERIAL DO PREGADOR\n${motorCtx(m, t)}${idea() && s.mode!=="lapidar" ? `\nIdeia, desculpa-alvo ou rascunho do pregador: ${idea()}` : ""}`;
  const aText = () => (s.aOwn||"").trim() || (s.a!==null && s.A[s.a] ? s.A[s.a].texto : "");
  const aRef = () => (s.aOwn||"").trim() ? "" : (s.a!==null && s.A[s.a] ? s.A[s.a].ref||"" : "");
  const keep = () => { const o = $("#mfAown", md); if(o) s.aOwn = o.value; const q = $("#mfMiss", md); if(q) s.miss = q.value.trim(); };
  const card = (x, k, grp, on) => `<div role="button" tabindex="0" class="mfopt ${on?"on":""}" data-${grp}="${k}" aria-pressed="${on}"><span class="mfn">${k+1}</span><span class="mfb"><span class="mft">${esc(x.texto)}</span><span class="mfr">${linkify(esc(x.ref||""))}${x.porque?` · ${esc(x.porque)}`:""}</span></span></div>`;
  const useBtns = k => (t ? `<button type="button" class="btn sm pri" data-use="key" data-k="${k}">${(t.key||"").trim() ? "Trocar a frase-chave" : "Usar como frase-chave"}</button>${(t.key||"").trim() ? `<button type="button" class="btn sm" data-use="keyadd" data-k="${k}">Acrescentar à frase-chave</button>` : ""}` : `<button type="button" class="btn sm pri" data-use="appeal" data-k="${k}">Pôr no apelo</button><button type="button" class="btn sm" data-use="conclusion" data-k="${k}">Pôr na conclusão</button>`) + (Present.isLive() ? `<button type="button" class="btn sm gold" data-use="proj" data-k="${k}">${ic("cast")}Projetar agora</button>` : "") + `<button type="button" class="btn sm" data-use="copy" data-k="${k}" title="Copiar" aria-label="Copiar">${ic("copy")}</button>`;
  const finals = () => `<div class="eyebrow mfstep">Peça final · uma frase só, referências no fim <span class="muted" style="text-transform:none;letter-spacing:0">(você pode ajustar o texto antes de usar)</span></div><div class="grid" style="gap:8px">${s.V.map((x,k)=>`<div class="card mffin"><textarea class="in mftxt" rows="2" data-v="${k}" aria-label="Frase ${k+1}">${esc(x.texto)}</textarea><div class="row" style="justify-content:space-between;gap:8px;margin-top:6px"><span class="muted small">${[x.molde ? esc(x.molde) : "", x.nota ? `nota ${esc(x.nota)}/10` : "", x.fraco ? `eixo mais fraco: ${esc(x.fraco)}` : ""].filter(Boolean).join(" · ")}</span><span class="row" style="gap:4px">${useBtns(k)}</span></div></div>`).join("")}</div>
    ${s.ax?`<div class="card mfax"><div class="eyebrow">Axioma · lei de legado</div><div class="mfaxt">${esc(s.ax)}</div><div class="row" style="gap:4px;margin-top:6px">${t?`<button type="button" class="btn sm" data-use="axnotes">Guardar nas notas privadas</button>`:""}<button type="button" class="btn sm" data-use="axcopy">${ic("copy")}Copiar</button></div></div>`:""}
    ${s.falar?`<p class="small muted" style="margin:8px 0 0"><b>Para falar:</b> ${linkify(esc(s.falar))}</p>`:""}`;
  function draw(){
    let h = "";
    if(s.mode==="guiada"){
      if(s.step>=1){
        h += `${s.truth?`<div class="mfbase"><b>Verdade-base:</b> ${linkify(esc(s.truth))}</div>`:""}${s.exc.length?`<details class="mfexc"><summary>Mapa de desculpas (${s.exc.length})</summary><ul>${s.exc.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`:""}
        <div class="eyebrow mfstep">Parte A · escolha o começo (o golpe)</div><div class="mfgrid">${s.A.map((x,k)=>card(x, k, "a", s.a===k && !(s.aOwn||"").trim())).join("")}</div>
        <div class="row" style="margin-top:8px"><input class="in" id="mfAown" placeholder="Ou escreva o seu começo" value="${esc(s.aOwn||"")}" style="flex:1;min-width:200px"><button type="button" class="btn sm" id="mfAmore">Outros 4 começos</button><button type="button" class="btn pri" id="mfToB">Criar os finais (parte B) ${ic("right")}</button></div>`;
      }
      if(s.step>=2) h += `<div class="eyebrow mfstep">Parte B · escolha o final (a virada)</div><div class="mfchosen">${esc(aText())} <b>…</b></div><div class="mfgrid">${s.B.map((x,k)=>card(x, k, "b", s.b===k)).join("")}</div>
        <div class="row" style="margin-top:8px"><input class="in" id="mfMiss" placeholder="Nenhum serviu? Diga o que faltou" value="${esc(s.miss||"")}" style="flex:1;min-width:200px"><button type="button" class="btn sm" id="mfBmore">Outra rodada de finais</button><button type="button" class="btn pri" id="mfFuse">Fundir numa frase só ${ic("right")}</button></div>`;
      if(s.step>=3) h += finals();
    } else if(s.V.length) h += (s.diag ? `<div class="mfbase"><b>Diagnóstico:</b> ${esc(s.diag)}</div>` : "") + finals();
    out.innerHTML = h;
    const steps = out.querySelectorAll(".mfstep"), last = steps[steps.length-1]; if(last && (s.step>1 || s.mode!=="guiada")) last.scrollIntoView({block:"start", behavior:"smooth"});
  }
  async function run(btn, label, prompt, apply){
    keep(); busyBtn(btn, true, label);
    try{ const d = await ask(prompt, {json:true}); apply(d); draw(); }
    catch(e){ aiErr(e.code ? e : {message:(e && e.message) || "A IA não respondeu no formato esperado. Tente de novo."}); }
    busyBtn(btn, false);
  }
  const need = (arr, msg) => { const v = (arr||[]).filter(x=>x && x.texto); if(!v.length) throw {message:msg}; return v; };
  const genA = btn => run(btn, "Criando os começos…", `${MOTOR}

TAREFA — SELEÇÃO GUIADA, PARTE A (o golpe). Trabalhe sobre o material do pregador, sem inventar doutrina.
1) Escreva a verdade-base em 1 linha, com a referência bíblica.
2) Liste 5 desculpas reais que as pessoas dizem para fugir dessa verdade (linguagem de gente, não de teologia).
3) Ofereça 4 COMEÇOS diferentes entre si para a frase: só a primeira metade (o golpe), em "você", com objeto ou cena concreta do cotidiano, a mentira chamada pelo nome e o léxico de confronto. Varie a forma: uma lei ("Todo… que você…"), uma ordem ("Arranque…"), um chamado ("Seja…") e outro molde. Cada começo termina ABERTO, pedindo a virada: sem ponto final e sem dizer ainda o que está em jogo. Para cada um, cite o versículo que o sustenta e diga em até 12 palavras por quê.${s.noA.length?`\nComeços já recusados (não repetir nem parafrasear): ${s.noA.slice(-12).join(" | ")}`:""}
Responda SOMENTE com JSON: {"verdade":"","desculpas":[""],"opcoes":[{"texto":"","ref":"","porque":""}]}${ctx()}`, d=>{
    const A = need(d.opcoes, "Não vieram começos. Tente de novo.").slice(0,4);
    Object.assign(s, {step:1, truth:d.verdade||s.truth, exc:Array.isArray(d.desculpas) && d.desculpas.length ? d.desculpas.map(String) : s.exc, A, a:null, aOwn:"", B:[], b:null, V:[], ax:"", falar:""});
  });
  const genB = btn => run(btn, "Criando os finais…", `${MOTOR}

TAREFA — SELEÇÃO GUIADA, PARTE B (a virada). O começo escolhido pelo pregador é: "${aText()}"${aRef()?` (sustentado por ${aRef()})`:""}.
Crie 4 FINAIS NOVOS a partir desse começo, continuando a MESMA imagem, o ritmo e a virada dele, com o peso na última palavra. O final diz o que está em jogo — ${stake()} — e fecha com uma palavra-nome de peso moral (pode usar um par que rima). Um final não é bom só porque repete o assunto do começo: ele precisa completar e elevar a parte A. Começo + final devem caber em UMA frase de até cerca de 18 palavras. Escreva só o final (sem repetir o começo). Para cada um, cite o versículo que o sustenta e diga em até 12 palavras por quê.${s.noB.length?`\nFinais já recusados (não repetir nem parafrasear): ${s.noB.slice(-12).join(" | ")}`:""}${s.miss?`\nO pregador disse que na rodada anterior faltou: ${s.miss}`:""}
Responda SOMENTE com JSON: {"opcoes":[{"texto":"","ref":"","porque":""}]}${ctx()}`, d=>{
    Object.assign(s, {step:2, B:need(d.opcoes, "Não vieram finais. Tente de novo.").slice(0,4), b:null, V:[], ax:"", falar:""});
  });
  const fuse = btn => run(btn, "Fundindo…", `${MOTOR}

TAREFA — FUSÃO E ENTREGA. Começo escolhido: "${aText()}"${aRef()?` (${aRef()})`:""}. Final escolhido: "${s.B[s.b].texto}"${s.B[s.b].ref?` (${s.B[s.b].ref})`:""}.
Entregue 4 versões da peça final, da mais fiel às escolhas até a mais curta. Cada versão é UMA frase só (um único ponto final), em "você", até cerca de 18 palavras, sem vírgula entre sujeito e verbo, com TODAS as referências juntas no fim, num único parêntese antes do ponto final, na ordem dos trechos. Dê a cada uma a nota geral de 0 a 10 (média de seis eixos: Emocional, Impacto, Apelativa, Confrontadora, Inspiradora, Provocativa) e diga qual eixo ficou mais fraco.
Escreva também o AXIOMA da mesma imagem (lei de legado, sem "você", referências no fim no mesmo formato) e uma linha "para_falar" com a história bíblica que sustenta a imagem.
Responda SOMENTE com JSON: {"versoes":[{"texto":"","nota":0,"fraco":""}],"axioma":"","para_falar":""}${ctx()}`, d=>{
    Object.assign(s, {step:3, V:need(d.versoes, "A fusão não veio. Tente de novo.").slice(0,4), ax:String(d.axioma||""), falar:String(d.para_falar||"")});
  });
  const quick = btn => run(btn, "Gerando…", `${MOTOR}

TAREFA — MODO RÁPIDO. A partir do material do pregador, entregue 5 frases de confronto em 5 MOLDES DIFERENTES (diga o molde de cada uma) e 1 axioma. Cada frase é UMA frase só, com as referências juntas no fim num único parêntese antes do ponto final. O que está em jogo, quando couber: ${stake()}. Dê a cada frase a nota geral de 0 a 10 e o eixo mais fraco (Emocional, Impacto, Apelativa, Confrontadora, Inspiradora ou Provocativa).
Responda SOMENTE com JSON: {"versoes":[{"molde":"","texto":"","nota":0,"fraco":""}],"axioma":""}${ctx()}`, d=>{
    Object.assign(s, {V:need(d.versoes, "Não vieram frases. Tente de novo.").slice(0,6), ax:String(d.axioma||""), falar:"", diag:""});
  });
  const polish = btn => run(btn, "Lapidando…", `${MOTOR}

TAREFA — LAPIDAR. Frase crua do pregador: "${idea()}".
Diagnostique em 1 ou 2 linhas: qual molde ela usa e o que a enfraquece (excesso de palavras, abstração, peso no meio, duas ideias). Depois entregue 5 versões melhores, cada uma UMA frase só, com o peso no fim e as referências juntas no fim num único parêntese antes do ponto final. Dê a cada uma a nota geral de 0 a 10 e o eixo mais fraco.
Responda SOMENTE com JSON: {"diagnostico":"","versoes":[{"molde":"","texto":"","nota":0,"fraco":""}]}${ctx()}`, d=>{
    Object.assign(s, {V:need(d.versoes, "Não vieram versões. Tente de novo.").slice(0,5), ax:"", falar:"", diag:String(d.diagnostico||"")});
  });
  $("#mfMode", md).onclick = e=>{ const b = e.target.closest("[data-mode]"); if(!b) return; s.mode = b.dataset.mode; $$("#mfMode button", md).forEach(x=>x.classList.toggle("on", x===b)); $("#mfGoL", md).textContent = LBL[s.mode]; $("#mfIdeaL", md).textContent = s.mode==="lapidar" ? "Cole aqui a frase crua" : "Desculpa-alvo, ideia ou rascunho (opcional)"; Object.assign(s, {step:0, V:[], ax:"", falar:"", diag:""}); draw(); };
  $("#mfGo", md).onclick = e=>{ const b = e.currentTarget; if(s.mode==="guiada"){ s.noA.push(...s.A.map(x=>x.texto)); return genA(b); } if(s.mode==="rapido") return quick(b); if(!idea()) return toast("Cole a frase que você quer lapidar."); polish(b); };
  out.addEventListener("input", e=>{ if(e.target.id==="mfAown"){ s.aOwn = e.target.value; if(s.aOwn.trim()) $$("[data-a]", out).forEach(x=>{ x.classList.remove("on"); x.setAttribute("aria-pressed","false"); }); } });
  out.addEventListener("keydown", e=>{ const o = e.target.closest && e.target.closest(".mfopt"); if(o && (e.key==="Enter" || e.key===" ")){ e.preventDefault(); o.click(); } });
  out.addEventListener("click", async e=>{
    if(e.target.closest("a.bref")) return;
    const pick = (grp, el) => { $$(`[data-${grp}]`, out).forEach(x=>{ x.classList.toggle("on", x===el); x.setAttribute("aria-pressed", x===el); }); };
    const oa = e.target.closest("[data-a]"); if(oa){ s.a = +oa.dataset.a; s.aOwn = ""; const o = $("#mfAown", md); if(o) o.value = ""; pick("a", oa); return; }
    const ob = e.target.closest("[data-b]"); if(ob){ s.b = +ob.dataset.b; pick("b", ob); return; }
    const btn = e.target.closest("button"); if(!btn) return;
    if(btn.id==="mfAmore"){ s.noA.push(...s.A.map(x=>x.texto)); return genA(btn); }
    if(btn.id==="mfToB"){ keep(); if(!aText()) return toast("Escolha um começo ou escreva o seu."); s.noB = []; s.miss = ""; return genB(btn); }
    if(btn.id==="mfBmore"){ keep(); s.noB.push(...s.B.map(x=>x.texto)); return genB(btn); }
    if(btn.id==="mfFuse"){ if(s.b===null) return toast("Escolha um final."); return fuse(btn); }
    const u = btn.dataset.use; if(!u) return;
    const copy = async tx => { try{ await navigator.clipboard.writeText(tx); toast("Copiado."); }catch(_){ toast("Não foi possível copiar aqui.", true); } };
    if(u==="axcopy") return copy(s.ax);
    if(u==="axnotes"){ t.notes = (edit(t.notes)||"") + `<p><b>Axioma:</b> ${esc(s.ax)}</p>`; save("msg", m.id); rerender(); Present.redraw(); btn.textContent = "✓ Guardado"; return toast("Axioma guardado nas notas privadas do tópico."); }
    const tx = ($(`[data-v="${btn.dataset.k}"]`, out) || {}).value; if(!tx || !tx.trim()) return;
    const txt = tx.replace(/\s+/g," ").trim();
    if(u==="copy") return copy(txt);
    if(u==="proj"){ Present.projectText(txt); return toast("No telão. “Tirar do telão” volta aos slides."); }
    if(u==="key") t.key = txt; else if(u==="keyadd") t.key = [String(t.key||"").trim(), txt].filter(Boolean).join("\n");
    else m[u] = (edit(m[u])||"") + `<p><b>${esc(txt)}</b></p>`;
    save("msg", m.id); rerender(); Present.redraw(); btn.textContent = "✓ Feito"; toast(u==="key" || u==="keyadd" ? "Frase-chave do tópico atualizada." : "Frase inserida.");
  });
  return md;
}

/* ---------- Modelo Confrontador (só por clique, só neste app) ---------- */
const CONFRONT = `MODELO CONFRONTADOR 01 (escrita apelativa e confrontativa construída sobre uma contradição).
IDENTIDADE: fala de posicionamento com fundamento, tensão moral e cobrança de coerência. Mostra a distância entre VALOR DECLARADO, CONDUTA OBSERVADA, CONTRADIÇÃO e RESPONSABILIDADE. O confronto vai contra a incoerência entre discurso e prática, nunca contra pessoas como rótulo. A força está na progressão do argumento: cada frase forte nasce do que veio antes e prepara o que vem depois.
AS 23 BATIDAS (manter a ORDEM das funções; uma batida pode ser uma frase ou um bloco):
01 Abrir com fato/cena concreta que contenha incoerência moral (quem fez o quê e por que contradiz o que deveria defender). 02 Negar a finalidade que o público esperava. 03 Revelar quem recebeu o benefício inesperado (o deslocamento de prioridade). 04 Avisar que o caso inicial não esgota o problema. 05 Mostrar a contradição coletiva com TRÊS ações que avançam (verbos diferentes, não três adjetivos). 06 Prometer um fundamento (bíblico, aqui) e uma resposta. 07 Convidar à continuidade, sem decretar o que o público vai sentir. 08 Segundo caso de desvio de função que acrescenta uma dimensão. 09 Aliança ou vínculo incompatível com o valor declarado. 10 Pergunta + TESE por inversão que reorganiza a leitura dos casos. 11 Explicar o mecanismo com imagem concreta (mesa, porta, microfone, altar, agenda). 12 Paradoxo, consequência possível e interpelação ("pode produzir" ≠ "produziu"). 13 Incoerência → incentivo que a mantém → sinais observáveis → comparação com a origem/propósito. 14 Confrontar o silêncio (justificativa aprendida) e ENTREGAR o fundamento prometido, distinguindo o que o texto bíblico diz da aplicação do pregador. 15 Ampliar a escala: o que deveria produzir × o que está produzindo (sem "todo mundo/ninguém" como atalho). 16 Caso extremo relevante + dilema diagnóstico (sem falso dilema). 17 Reclassificar o funcionamento por uma metáfora explicativa e mostrar sua consequência. 18 Mostrar como o erro virou rotina protegida por uma justificativa. 19 Delimitar a intenção da fala com honestidade. 20 Humanidade e autoinclusão do pregador ("nós", "eu"), com o custo principal — sem inventar experiências pessoais. 21 Reconhecer quem deseja mudar e o medo que dificulta agir. 22 Distribuir responsabilidade e propor AÇÃO concreta que preserve o valor ("o que a pessoa consegue fazer depois de ouvir?"). 23 Encerrar com imagem, consequência, gravidade e humildade; em tema espiritual, apelo coerente à humildade e à misericórdia.
FRASES: alternar frase de contexto (o que aconteceu), detalhe (torna visível), interpretação curta (por que importa) e transição (abre a próxima pergunta). Verbos concretos (omitir, autorizar, recusar, proteger, repetir, sustentar) no lugar de abstrações. Substantivos concretos antes de conceitos. Palavra decisiva no fim da frase. Perguntas que movem o raciocínio, sem virar interrogatório. Pronomes: "ele/eles" para o caso, "você" para aproximar, "nós" para responsabilidade, "eu" para posição. Repetição só quando acrescenta ("Primeiro, pediram tempo. Depois, silêncio. Agora, confiança."). Ritmo emocional variado: estranhamento → preocupação → reconhecimento do padrão → clareza → sustentação → custo → humanidade → direção → gravidade e humildade. Uma única tese do início ao fim.
INTEGRIDADE: não inventar fatos, casos reais, números, citações ou experiências do pregador. Cena ilustrativa sem fonte deve ser claramente hipotética ("Imagine…"). Força vem de precisão, não de adjetivos ("O problema foi comunicado. A decisão foi mantida.").`;
const CFIELDS = [["proposition","Proposição"],["intro","Introdução"],["conclusion","Conclusão"],["appeal","Apelo"]];
function confrontModal(m){
  modal(`<h2>${ic("spark")} Modelo Confrontador</h2>
  <p class="muted small" style="margin-top:0">Reescreve o que você anotou numa escrita apelativa e confrontativa, nas 23 batidas do modelo: abre com uma incoerência concreta, amplia por casos, entrega o fundamento bíblico prometido e termina em responsabilidade, ação e humildade. Usa só o seu conteúdo; onde faltar fato, a IA marca a lacuna em vez de inventar. Este modelo só é usado aqui, quando você toca neste botão.</p>
  <div class="grid g2" style="margin:10px 0"><label class="f">O que ajustar<select class="in" id="cfScope"><option value="all">Mensagem inteira</option><option value="frame">Proposição, introdução, conclusão e apelo</option>${m.topics.map((t,i)=>`<option value="t${i}">Tópico ${i+1}: ${esc(t.title.slice(0,40))}</option>`).join("")}</select></label>
  <label class="f">Intensidade<select class="in" id="cfInt"><option value="firme">Firme e pastoral</option><option value="alta" selected>Alta, confrontadora</option><option value="maxima">Máxima, sem perder a precisão</option></select></label></div>
  <div id="cfOut"></div>
  <div class="acts" id="cfActs"><button class="btn" data-close>Cancelar</button><button class="btn gold" id="cfGo">${ic("spark")}Gerar proposta</button></div>`, (md)=>{
    $("#cfGo",md).onclick = async ()=>{
      const scope = $("#cfScope",md).value, b = $("#cfGo",md); busyBtn(b, true, "Reescrevendo…");
      const topicIdx = scope==="all" ? m.topics.map((_,i)=>i) : scope==="frame" ? [] : [+scope.slice(1)];
      const frame = scope==="all" || scope==="frame";
      const src = { title:m.title, baseText:m.baseText, proposition: frame?plain(m.proposition):undefined, intro: frame?plain(m.intro):undefined, conclusion: frame?plain(m.conclusion):undefined, appeal: frame?plain(m.appeal):undefined,
        topics: topicIdx.map(i=>({i, title:m.topics[i].title, verse:m.topics[i].verse, obs:plain(m.topics[i].obs), app:plain(m.topics[i].app), illus:plain(m.topics[i].illus), key:m.topics[i].key, notes:plain(m.topics[i].notes)})) };
      try{
        const d = await ask(`${CONFRONT}

TAREFA: reescreva a pregação abaixo aplicando o MODELO CONFRONTADOR 01 com intensidade "${$("#cfInt",md).value}". Distribua as batidas assim: introdução = batidas 01 a 07 (abre com incoerência concreta, promete o fundamento); tópicos = batidas 08 a 18 em ordem, repartidas entre os tópicos enviados (cada tópico avança o argumento; a tese por inversão (10) e o fundamento prometido (14) precisam aparecer); conclusão = batidas 19 a 22; apelo = batida 23. Se só uma parte foi enviada, aplique as batidas correspondentes a ela.
Preserve as ideias, versículos e frases fortes do pregador; reescreva para fala (texto corrido, parágrafos curtos separados por linha em branco). Mantenha títulos de tópicos e versículos-base; pode ajustar o título para ficar mais incisivo. Não invente fatos nem experiências pessoais; onde o modelo exigir um caso e não houver, use cena explicitamente hipotética ("Imagine…") e registre em "lacunas".
Responda SOMENTE com JSON: {"proposition":"","intro":"","topics":[{"i":0,"title":"","obs":"","app":"","key":"","notes":""}],"conclusion":"","appeal":"","tese":"","mapa":[{"batida":"01-07","onde":"Introdução"}],"lacunas":[""]}
Campos que não foram enviados devem vir vazios.
PREGAÇÃO:
${JSON.stringify(src)}`, {json:true, tier:"complex"});
        busyBtn(b, false);
        const rows = [];
        if(frame) CFIELDS.forEach(([k,l])=>{ if(d[k]) rows.push({k, l, before:plain(m[k]), after:d[k]}); });
        (d.topics||[]).forEach(x=>{ const t = m.topics[x.i]; if(!t) return; [["title","título"],["obs","observação"],["app","aplicação"],["key","frase-chave"],["notes","notas"]].forEach(([k,l])=>{ if(x[k]) rows.push({ti:x.i, k, l:`Tópico ${x.i+1} · ${l}`, before: k==="title"||k==="key" ? t[k] : plain(t[k]), after:x[k]}); }); });
        if(!rows.length) throw {message:"A IA não devolveu alterações. Tente de novo."};
        $("#cfOut",md).innerHTML = `${d.tese?`<div class="card" style="margin-bottom:10px;border-left:4px solid var(--champ)"><span class="eyebrow">Tese da mensagem</span><div style="font:600 17px/1.4 var(--display);margin-top:6px">${esc(d.tese)}</div></div>`:""}
          ${(d.lacunas||[]).filter(Boolean).length?`<div class="card" style="margin-bottom:10px;border-left:4px solid var(--warn)"><b class="small">Lacunas que só você pode preencher</b><ul class="small" style="margin:6px 0 0;padding-left:18px">${d.lacunas.filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}
          ${(d.mapa||[]).length?`<p class="muted small">Batidas: ${d.mapa.map(x=>`${esc(x.batida)} → ${esc(x.onde)}`).join(" · ")}</p>`:""}
          <div class="row" style="justify-content:space-between;margin:6px 0"><b>Compare e escolha o que aplicar</b><span><button class="btn sm ghost" id="cfAll">Marcar todos</button><button class="btn sm ghost" id="cfNone">Desmarcar</button></span></div>
          <div class="grid" style="gap:10px">${rows.map((r,n)=>`<div class="card cfrow"><label class="row" style="gap:8px;cursor:pointer"><input type="checkbox" data-n="${n}" checked><b>${esc(r.l)}</b></label><div class="cfcmp"><div><span class="eyebrow">Antes</span><div class="cfb">${esc(r.before||"—")}</div></div><div><span class="eyebrow">Depois</span><div class="cfa">${esc(r.after)}</div></div></div></div>`).join("")}</div>`;
        $("#cfAll",md).onclick = ()=>$$("[data-n]",md).forEach(x=>x.checked=true);
        $("#cfNone",md).onclick = ()=>$$("[data-n]",md).forEach(x=>x.checked=false);
        $("#cfActs",md).innerHTML = `<button class="btn" data-close>Descartar</button><button class="btn gold" id="cfApply">${ic("check")}Aplicar selecionados</button>`;
        $("#cfApply",md).onclick = ()=>{
          const sel = rows.filter((_,n)=>$(`[data-n="${n}"]`,md).checked); if(!sel.length) return toast("Marque ao menos um item.");
          pushVersion(m, true);
          sel.forEach(r=>{ const html = r.k==="title"||r.k==="key" ? String(r.after) : String(r.after).split(/\n{2,}/).map(p=>`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join(""); if(r.ti!==undefined) m.topics[r.ti][r.k] = r.k==="title"||r.k==="key" ? String(r.after) : linkify(html); else m[r.k] = linkify(html); });
          m.tags = [...new Set([...(m.tags||[]), "confrontador"])];
          save("msg", m.id); md.close(); rerender(); toast(`${sel.length} trecho(s) reescrito(s). A versão anterior ficou em Versões.`);
        };
      }catch(e){ busyBtn(b, false); aiErr(e); }
    };
  }, "wide");
}

/* subtópicos via IA */
async function extractSubs(m, i, btn){
  const t = m.topics[i];
  busyBtn(btn, true, "Lendo…");
  try{
    const d = await ask(`A partir das anotações deste tópico de pregação, liste de 3 a 6 subtópicos curtos (até 8 palavras cada), na ordem em que devem ser falados. Use somente o que está escrito; não invente.
Responda SOMENTE com JSON: {"subs":[""]}
Tópico: ${t.title}
Observação: ${plain(t.obs)}
Aplicação: ${plain(t.app)}
Ilustração: ${plain(t.illus)}
Notas: ${plain(t.notes)}`, {json:true});
    const subs = (d.subs||[]).filter(Boolean).map(x=>({id:uid("st"), text:String(x), obs:"", app:"", illus:""}));
    if(!subs.length) throw {message:"Não encontrei subtópicos nas anotações."};
    t.subs = [...(t.subs||[]), ...subs]; save("msg", m.id); rerender(); toast(`${subs.length} subtópicos criados.`);
  }catch(e){ busyBtn(btn, false); aiErr(e); }
}
function rerender(){ const y = $("#main").scrollTop; render(); $("#main").scrollTop = y; }

return {toHTML, sanitize, tidy, plain, linkify, out, edit, field, toolbarHTML, subsHTML, subHas, distributeModal, relatedModal, phrasesModal, confrontModal, extractSubs, refPopup, isHTML};
})();
const plainText = v => Rich.plain(v);
