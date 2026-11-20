/* PresenterPro · Estudo bíblico: original + Strong, referências cruzadas, comparação e notas de estudo */
(function(){
const LKEY = "pp.lexpt", LKEY2 = "pp.lexpt2", GKEY = "pp.glpt";
const ptCache = () => LS.get(LKEY) || {};
/* guarda neste aparelho as traduções já feitas (as mais antigas saem quando passa do limite) */
function capPut(key, k, v, max){ const all = LS.get(key) || {}; delete all[k]; all[k] = v; const ks = Object.keys(all); if(ks.length > max) ks.slice(0, ks.length - max).forEach(x=>{ delete all[x]; }); LS.set(key, all); }
let aiPause = 0, aiDenied = false;
const aiOk = () => !!Caps.ai && !aiDenied && Date.now() > aiPause;
const lexWait = {};
/* verbete do Strong em português: uma chamada por palavra tocada, depois fica guardado */
function lexPt(n, e){
  if(lexWait[n]) return lexWait[n];
  return lexWait[n] = (async ()=>{
    try{
      const p = await ask(`Traduza para o português do Brasil o verbete do dicionário Strong abaixo, com fidelidade, sem acrescentar, explicar nem resumir.
Mantenha exatamente como estão: os números de Strong (como H1234 e G5678), as palavras em hebraico e em grego, as transliterações e os sinais (×, +, -, parênteses).
No campo "usos" vem a lista de palavras em inglês com que a Bíblia King James traduz esta palavra: traduza cada item da lista para o português, na mesma ordem.
Verbete ${n} — lema ${e[0]} (${e[1]||""})
definicao: ${e[3]||""}
usos: ${e[4]||""}
origem: ${e[5]||""}
Responda só com JSON: {"definicao":"","usos":"","origem":""} (deixe "" o campo que veio vazio).`, {json:true, tier:"quick"});
      const o = {definicao:String(p.definicao||""), usos:String(p.usos||""), origem:String(p.origem||"")};
      if(!o.definicao && !o.usos && !o.origem) return null;
      capPut(LKEY2, n, o, 2500);
      return o;
    }catch(err){
      if(err && err.code==="rate_limited") aiPause = Date.now() + 60000;
      if(err && err.code==="not_granted") aiDenied = true;
      return null;
    }finally{ delete lexWait[n]; }
  })();
}
const TABS = [["orig","Original e Strong"],["xref","Referências cruzadas"],["cmp","Comparar versões"],["ia","Estudo com IA"]];

function open(ref, opts={}){
  const r = {b:ref.b, c:ref.c, v:ref.v1 || 1};
  modal(`<div class="row" style="justify-content:space-between;gap:10px;margin-bottom:6px">
      <div><div class="eyebrow">Estudo do versículo</div><h2 id="stRef" style="margin:2px 0 0"></h2></div>
      <div class="row" style="gap:6px"><button class="iconbtn" id="stPrev" title="Versículo anterior">${ic("left")}</button><button class="iconbtn" id="stNext" title="Próximo versículo">${ic("right")}</button><button class="btn" data-close>Fechar</button></div>
    </div>
    <p id="stTxt" class="st-verse"></p>
    <div class="st-tabs" role="tablist">${TABS.map(([k,l],i)=>`<button role="tab" class="st-tab ${i?"":"on"}" data-t="${k}">${l}</button>`).join("")}</div>
    <div id="stBody" class="st-body"></div>
    <p class="muted small" style="margin-top:10px">Fontes livres: ${Bible.SOURCES.map(s=>esc(s[0])+" — "+esc(s[1])).join(" · ")}.</p>`, (md)=>{
    let tab = "orig", verseTxt = "", glo = null, sel = null, run = 0, pickN = 0;
    const ver = () => (Bible.VERSIONS[settings().ver] ? settings().ver : "blivre");
    async function head(){
      $("#stRef",md).textContent = Bible.refLabel({b:r.b,c:r.c,v1:r.v}, true) + " · " + Bible.VERSIONS[ver()].short;
      const at = `${r.b}.${r.c}.${r.v}`; let t = "";
      try{ t = await Bible.getText({b:r.b,c:r.c,v1:r.v,v2:r.v}, ver()); }catch(_){ }
      if(at !== `${r.b}.${r.c}.${r.v}`) return;
      verseTxt = t; paintVerse();
    }
    function go(d){ const d0 = r.v + d; if(d0 < 1) return; Bible.load(ver()).then(B=>{ const n = (B[r.b][r.c-1]||[]).length; if(d0 > n) return; r.v = d0; head(); body(); }); }
    $("#stPrev",md).onclick = ()=>go(-1); $("#stNext",md).onclick = ()=>go(1);
    $(".st-tabs",md).onclick = e=>{ const t = e.target.closest("[data-t]"); if(!t) return; tab = t.dataset.t; $$(".st-tab",md).forEach(x=>x.classList.toggle("on", x===t)); body(); };
    const B = () => $("#stBody",md);
    async function body(){
      const my = ++run;
      B().innerHTML = `<span class="spin"></span>`;
      if(tab!=="orig") paintVerse();
      try{
        if(tab==="orig") await orig(my);
        if(tab==="xref") await xref();
        if(tab==="cmp") await cmp();
        if(tab==="ia") ia();
      }catch(e){ B().innerHTML = `<div class="empty">Não consegui carregar este recurso agora. Verifique a conexão e tente de novo.</div>`; }
    }
    async function orig(my){
      const words = await Bible.inter(r.b, r.c, r.v);
      if(my !== run) return;
      const heb = r.b < 39;
      if(!words.length){ B().innerHTML = `<div class="empty">Sem texto original para este versículo.</div>`; return; }
      const key = `${ver()}:${r.b}.${r.c}.${r.v}`;
      glo = (LS.get(GKEY) || {})[key] || null; sel = null; pickN++;
      const gl = (w,i) => (glo && glo[i] && glo[i].pt) || w[4] || w[2] || "";
      B().innerHTML = `<p class="muted small" id="glNote" style="margin:0 0 8px"></p>
        <div class="il ${heb?"rtl":""}">${words.map((w,i)=>`<button class="ilw" data-i="${i}" aria-pressed="false"><span class="ilo" ${heb?'dir="rtl" lang="he"':'lang="grc"'}>${esc(w[0])}</span><span class="ilt">${esc(w[3]||"")}</span><span class="ilg">${esc(gl(w,i))}</span><span class="ils">${esc(w[1]||"")}</span></button>`).join("")}</div>
        <div id="lexBox"></div>`;
      const src = heb ? "em inglês" : "em espanhol ou inglês";
      const note = st => {
        const el = $("#glNote",md); if(!el) return;
        el.innerHTML = `${heb?"Hebraico (Texto Massorético de Leningrado)":"Grego (NA28 / Textus Receptus)"} com o número de Strong de cada palavra. Toque numa palavra: ela fica amarela, é marcada no versículo acima e abre no dicionário abaixo. ` + ({
          pt:`<b>Glosas em português</b>, traduzidas pela IA a partir da glosa ${src} — confira.`,
          load:`<span class="spin"></span> Traduzindo as glosas para o português…`,
          noai:`As glosas aparecem ${src} porque a tradução para o português usa a IA do Claude, que não está liberada nesta visualização.`,
          fail:`Não consegui traduzir as glosas agora; elas ficaram ${src}. <button class="btn sm" id="glRetry">Tentar de novo</button>`
        })[st];
        const rt = $("#glRetry",md); if(rt) rt.onclick = ()=>{ aiPause = 0; note("load"); glossPt(words, key, my, heb, note, true); };
      };
      const pick = i => { sel = i; const k = ++pickN; $$(".ilw",md).forEach((x,j)=>{ x.classList.toggle("on", j===i); x.setAttribute("aria-pressed", String(j===i)); }); paintVerse(); lexCard(words[i], i, k); };
      $(".il",md).onclick = e=>{ const b = e.target.closest(".ilw"); if(b) pick(+b.dataset.i); };
      const first = words.findIndex(w=>w[1] && !/^[HG]9\d{3}$/.test(w[1]) && !/^(G3588|G2532|G1161)$/.test(w[1]));
      if(glo) note("pt"); else if(!aiOk()) note(Caps.ai && !aiDenied ? "fail" : "noai"); else { note("load"); glossPt(words, key, my, heb, note); }
      if(first >= 0) pick(first);
    }
    /* glosas em português + em que trecho do versículo cada palavra aparece (uma chamada por versículo, guardada neste aparelho) */
    async function glossPt(words, key, my, heb, note, now){
      if(!now) await new Promise(ok=>setTimeout(ok, 500));   // folheando versículos depressa não chama a IA a cada passo
      if(my !== run) return;
      try{
        const res = await ask(`Você traduz glosas interlineares da Bíblia para o português do Brasil.
Versículo: ${Bible.refLabel({b:r.b,c:r.c,v1:r.v}, true)}
Texto do versículo (${Bible.VERSIONS[ver()].short}): «${verseTxt}»
Palavras do ${heb?"hebraico":"grego"}, na ordem do original, com a transliteração e a glosa literal ${heb?"em inglês":"em inglês e em espanhol"}:
${words.map((w,i)=>`${i+1}. ${w[0]} | ${w[3]||""} | ${w[2]||""}${w[4]?" | "+w[4]:""}`).join("\n")}
Para cada palavra devolva:
- "i": o número da palavra na lista;
- "pt": a glosa literal em português do Brasil, curta (1 a 5 palavras), fiel à glosa dada e sem interpretar. Mantenha os sinais [ ] e < >. A glosa <obj.> fica <obj.> (marca do objeto direto, sem tradução);
- "no": o trecho do texto do versículo acima que traduz essa palavra, copiado exatamente como está no texto (mesmas letras e acentos) e o mais curto possível. Use "" quando a palavra não aparece traduzida no texto;
- "oc": quando esse trecho aparece mais de uma vez no texto, o número da ocorrência certa (1 = a primeira). Senão, 1.
Responda só com JSON, sem comentários: {"w":[{"i":1,"pt":"","no":"","oc":1}]} com exatamente ${words.length} itens.`, {json:true, tier:"quick"});
        const arr = res && Array.isArray(res.w) ? res.w : [];
        const g = words.map(()=>null);
        arr.forEach((x,k)=>{ if(!x) return; const i = (Number.isInteger(+x.i) && +x.i >= 1 && +x.i <= words.length) ? +x.i - 1 : k; if(i < words.length && !g[i]) g[i] = {pt:String(x.pt||"").slice(0,90), no:String(x.no||"").slice(0,120), oc:Math.max(1, +x.oc || 1)}; });
        if(g.filter(x=>x && x.pt).length < Math.ceil(words.length * .6)) throw {code:"bad_json"};
        const out = g.map(x=>x || {pt:"", no:"", oc:1});
        capPut(GKEY, key, out, 400);
        if(my !== run) return;
        glo = out;
        $$(".ilw .ilg",md).forEach((el,i)=>{ if(out[i] && out[i].pt) el.textContent = out[i].pt; });
        note("pt"); paintVerse();
        if(sel != null) selHead(words[sel], sel);
      }catch(e){
        if(e && e.code==="rate_limited") aiPause = Date.now() + 60000;
        if(e && e.code==="not_granted") aiDenied = true;
        if(my === run) note(e && (e.code==="not_granted" || e.code==="no_ai") ? "noai" : "fail");
      }
    }
    /* marca no versículo em português o trecho que corresponde à palavra em estudo */
    function paintVerse(){
      const el = $("#stTxt",md); if(!el) return;
      const g = tab==="orig" && glo && sel != null ? glo[sel] : null, hit = g ? String(g.no||"").trim() : "";
      let at = -1;
      if(hit && verseTxt){
        const want = g.oc || 1; let n = 0;
        try{ const re = new RegExp("(?<![\\p{L}\\p{N}])" + hit.replace(/[.*+?^${}()|[\]\\]/g,"\\$&") + "(?![\\p{L}\\p{N}])", "giu"); let m; while((m = re.exec(verseTxt))){ at = m.index; if(++n >= want) break; if(!m[0].length) re.lastIndex++; } }
        catch(_){ const T = verseTxt.toLowerCase(), h = hit.toLowerCase(); let from = 0; while(n < want){ const j = T.indexOf(h, from); if(j < 0) break; at = j; from = j + h.length; n++; } }
      }
      if(at < 0){ el.textContent = verseTxt; return; }
      el.innerHTML = esc(verseTxt.slice(0, at)) + `<mark class="st-hit">${esc(verseTxt.slice(at, at + hit.length))}</mark>` + esc(verseTxt.slice(at + hit.length));
    }
    const selHTML = (w, i) => { const g = glo && glo[i], pt = (g && g.pt) || w[4] || w[2] || ""; return `<span class="lex-tag">Palavra em estudo</span><span class="lex-l" ${r.b<39?'dir="rtl" lang="he"':'lang="grc"'}>${esc(w[0])}</span>${w[3]?`<i class="muted">${esc(w[3])}</i>`:""}${pt?`<b class="lex-g">${esc(pt)}</b>`:""}${g && g.no?`<span class="lex-in">no versículo: <mark class="st-hit">${esc(g.no)}</mark></span>`:""}`; };
    function selHead(w, i){ const el = $("#lexSel",md); if(el) el.innerHTML = selHTML(w, i); }
    const enDefs = e => `${e[3]?`<dt>Definição (Strong)</dt><dd lang="en">${esc(e[3])}</dd>`:""}${e[4]?`<dt>Como a KJV traduz</dt><dd lang="en">${esc(e[4])}</dd>`:""}${e[5]?`<dt>Origem</dt><dd lang="en">${esc(e[5])}</dd>`:""}`;
    function defsHTML(e, p, st){
      if(p) return `<dl class="lex-d">${p.definicao?`<dt>Definição (Strong)</dt><dd>${esc(p.definicao)}</dd>`:""}${p.usos?`<dt>Como a Bíblia King James traduz esta palavra</dt><dd>${esc(p.usos)}</dd>`:""}${p.origem?`<dt>Origem</dt><dd>${esc(p.origem)}</dd>`:""}</dl>
        <p class="muted small" style="margin:8px 0 0">Verbete traduzido do inglês pela IA — confira.</p>
        <details class="lex-en"><summary>Ver o verbete original em inglês</summary><dl class="lex-d">${enDefs(e)}</dl></details>`;
      const msg = {load:`<span class="spin"></span> Traduzindo o verbete para o português…`,
        noai:`O verbete está em inglês porque a tradução usa a IA do Claude, que não está liberada nesta visualização.`,
        fail:`Não consegui traduzir o verbete agora; ele ficou em inglês. <button class="btn sm" data-lx="tr">Tentar de novo</button>`}[st] || "";
      return `${msg?`<p class="lex-st muted">${msg}</p>`:""}<dl class="lex-d">${enDefs(e)}</dl>`;
    }
    async function lexCard(w, i, k){
      const box = $("#lexBox",md), n = w[1];
      const top = `<div class="lex-sel" id="lexSel">${selHTML(w, i)}</div>`;
      if(!n){ box.innerHTML = `<div class="lex">${top}<p class="muted" style="margin:0">Esta palavra não tem número de Strong.</p></div>`; return; }
      const e = await Bible.lex(n);
      if(k !== pickN) return;
      if(!e){ box.innerHTML = `<div class="lex">${top}<p style="margin:0"><b>${esc(n)}</b> <span class="muted">— partícula ou prefixo gramatical sem verbete próprio no Strong.</span></p></div>`; return; }
      const ex = ptCache()[n];
      box.innerHTML = `<div class="lex">${top}
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><div><span class="lex-n">${esc(n)}</span> <span class="lex-l" ${n[0]==="H"?'dir="rtl"':""}>${esc(e[0])}</span> <span class="muted">${esc(e[1])}${e[2]?" · "+esc(e[2]):""}</span></div>
        <div class="row" style="gap:6px"><button class="btn sm" data-lx="occ">${ic("search")}Onde aparece</button><button class="btn sm pri" data-lx="pt">${ic("spark")}${ex?"Ver a explicação":"Explicar para a pregação (IA)"}</button></div></div>
        <div id="lexDef"></div>
        <div id="lexPt">${ex?ptHTML(ex):""}</div>
        <div id="lexOcc"></div>
      </div>`;
      const paint = (p, st) => { const el = $("#lexDef",md); if(el && k === pickN) el.innerHTML = defsHTML(e, p, st); };
      const tr = async force => {
        const have = (LS.get(LKEY2) || {})[n];
        if(have) return paint(have, "");
        if(force) aiPause = 0;
        if(!aiOk()) return paint(null, Caps.ai && !aiDenied ? "fail" : "noai");
        paint(null, "load");
        const p = await lexPt(n, e);
        paint(p, p ? "" : (!Caps.ai || aiDenied ? "noai" : "fail"));
      };
      box.onclick = async ev=>{
        const a = ev.target.closest("[data-lx]"); if(!a) return;
        if(a.dataset.lx==="pt") await toPt(n, e, w);
        if(a.dataset.lx==="occ") await occ(n);
        if(a.dataset.lx==="tr") tr(true);
      };
      tr();
    }
    const ptHTML = p => `<div class="lex-pt"><div class="eyebrow">Explicação para a pregação · gerada por IA a partir do Strong — confira</div><p><b>${esc(p.sentido||"")}</b></p>${p.nuance?`<p>${esc(p.nuance)}</p>`:""}${p.pregacao?`<p class="lex-hint">${esc(p.pregacao)}</p>`:""}</div>`;
    async function toPt(n, e, w){
      const box = $("#lexPt",md), have = ptCache()[n];
      if(have){ box.innerHTML = ptHTML(have); return; }
      box.innerHTML = `<span class="spin"></span> Preparando a explicação…`;
      try{
        const p = await ask(`Você é um professor de línguas bíblicas. Traduza e explique para um pregador brasileiro o verbete do dicionário Strong abaixo. Não invente informação que não esteja no verbete ou no consenso léxico; seja sóbrio.
Verbete ${n}: lema "${e[0]}" (${e[1]}). Definição: ${e[3]}. Usos na KJV: ${e[4]}. Origem: ${e[5]}.
Palavra no versículo ${Bible.refLabel({b:r.b,c:r.c,v1:r.v})}: "${w[0]}" (glosa: ${w[2]}).
Responda só em JSON: {"sentido":"significado essencial em 1 frase","nuance":"nuances e campo de sentido em 2-3 frases","pregacao":"uma frase de como esse sentido ilumina a pregação deste versículo"}`, {json:true});
        const all = ptCache(); all[n] = p; LS.set(LKEY, all);
        box.innerHTML = ptHTML(p);
      }catch(err){ box.innerHTML = `<p class="muted small">${esc(err.message || "A IA não respondeu agora.")}</p>`; }
    }
    async function occ(n){
      const box = $("#lexOcc",md); box.innerHTML = `<span class="spin"></span> Procurando ocorrências…`;
      const ot = n[0]==="H", from = ot ? 0 : 39, to = ot ? 39 : 66, hits = [];
      for(let b=from; b<to && hits.length<60; b++){
        let d; try{ d = await (await fetch(`inter/${b}.json`)).json(); }catch(_){ continue; }
        d.forEach((ch,ci)=>ch.forEach((vs,vi)=>{ if(hits.length<60 && vs.some(x=>x[1]===n)) hits.push({b,c:ci+1,v1:vi+1}); }));
      }
      box.innerHTML = `<div class="eyebrow" style="margin-top:10px">${hits.length>=60?"Primeiras 60":hits.length} ocorrências de ${esc(n)}</div><div class="xr-chips">${hits.map(h=>`<button class="chip" data-oc="${h.b}.${h.c}.${h.v1}">${Bible.refLabel(h)}</button>`).join("")}</div>`;
      box.onclick = ev=>{ const g = ev.target.closest("[data-oc]"); if(!g) return; const [b,c,v] = g.dataset.oc.split(".").map(Number); r.b=b; r.c=c; r.v=v; head(); body(); };
    }
    async function xref(){
      const list = await Bible.xrefs(r.b, r.c, r.v);
      if(!list.length){ B().innerHTML = `<div class="empty">Nenhuma referência cruzada registrada para este versículo.</div>`; return; }
      const rows = await Promise.all(list.map(async x=>{ let t = ""; try{ t = await Bible.getText({b:x.b,c:x.c,v1:x.v1,v2:x.cross?x.v1:x.v2}, ver()); }catch(_){ } return {x, t}; }));
      B().innerHTML = `<p class="muted small" style="margin:0 0 8px">As mais votadas da base OpenBible.info / Treasury of Scripture Knowledge, da mais forte para a mais fraca.</p>
        <div class="xr">${rows.map(({x,t},i)=>`<div class="xr-r"><div class="row" style="justify-content:space-between;gap:8px"><b>${Bible.refLabel(x)}${x.cross?" ss.":""}</b><span class="row" style="gap:4px"><button class="btn sm" data-x="go" data-i="${i}">Estudar</button>${opts.onInsert?`<button class="btn sm" data-x="ins" data-i="${i}">${ic("plus")}Inserir</button>`:""}<button class="btn sm" data-x="cp" data-i="${i}">${ic("copy")}</button></span></div><p>${esc(t)}</p></div>`).join("")}</div>`;
      B().onclick = async e=>{ const a = e.target.closest("[data-x]"); if(!a) return; const {x,t} = rows[+a.dataset.i];
        if(a.dataset.x==="go"){ r.b=x.b; r.c=x.c; r.v=x.v1; tab="orig"; $$(".st-tab",md).forEach(y=>y.classList.toggle("on", y.dataset.t==="orig")); head(); body(); }
        if(a.dataset.x==="ins") { opts.onInsert(Bible.refLabel(x), t); toast("Referência inserida."); }
        if(a.dataset.x==="cp"){ try{ await navigator.clipboard.writeText(`${t} (${Bible.refLabel(x)})`); toast("Copiado."); }catch(_){ toast("Não foi possível copiar aqui.", true); } } };
    }
    async function cmp(){
      const keys = Object.keys(Bible.VERSIONS);
      const rows = await Promise.all(keys.map(async k=>{ try{ return [k, await Bible.getText({b:r.b,c:r.c,v1:r.v,v2:r.v}, k)]; }catch(_){ return [k, ""]; } }));
      const words = await Bible.inter(r.b, r.c, r.v).catch(()=>[]);
      B().innerHTML = `<div class="cmp">${rows.map(([k,t])=>`<div class="cmp-r"><span class="cmp-v">${Bible.VERSIONS[k].short}</span><p ${Bible.VERSIONS[k].lang==="en"?'lang="en"':""}>${esc(t||"—")}</p></div>`).join("")}
        ${words.length?`<div class="cmp-r"><span class="cmp-v">${r.b<39?"Hebraico":"Grego"}</span><p ${r.b<39?'dir="rtl" lang="he"':""} class="cmp-o">${esc(words.map(w=>w[0]).join(" "))}</p></div>`:""}</div>`;
    }
    function ia(){
      const k = `${r.b}.${r.c}.${r.v}`, saved = (S.lib.studies||{})[k];
      B().innerHTML = `<p class="muted small" style="margin:0 0 8px">Nota de estudo montada pela IA com base no texto original, no Strong e nas referências cruzadas deste versículo. Use como ponto de partida e confira.</p>
        <div class="row" style="gap:6px;margin-bottom:10px"><button class="btn pri" id="iaGo">${ic("spark")}${saved?"Gerar de novo":"Gerar nota de estudo"}</button>${saved&&opts.onInsert?`<button class="btn" id="iaIns">${ic("plus")}Inserir no tópico</button>`:""}</div>
        <div id="iaOut">${saved?noteHTML(saved):""}</div>`;
      $("#iaGo",md).onclick = gen;
      const ins = $("#iaIns",md); if(ins) ins.onclick = ()=>{ opts.onInsert(Bible.refLabel({b:r.b,c:r.c,v1:r.v}), noteText(saved)); toast("Nota inserida."); };
    }
    const noteHTML = n => `<div class="note-ia">${[["Contexto","contexto"],["Palavras-chave no original","palavras"],["Explicação","explicacao"],["Ligações com outras passagens","ligacoes"],["Aplicação para a pregação","aplicacao"],["Frase de impacto","frase"]].map(([l,f])=>{ const v = n[f]; if(!v || (Array.isArray(v)&&!v.length)) return ""; return `<h4>${l}</h4>${Array.isArray(v)?`<ul>${v.map(x=>`<li>${esc(typeof x==="string"?x:(x.termo?`${x.termo} (${x.strong||""}): ${x.sentido||""}`:JSON.stringify(x)))}</li>`).join("")}</ul>`:`<p>${esc(v)}</p>`}`; }).join("")}</div>`;
    const noteText = n => [n.contexto, (n.palavras||[]).map(x=>typeof x==="string"?x:`${x.termo} (${x.strong}): ${x.sentido}`).join("; "), n.explicacao, n.aplicacao, n.frase].filter(Boolean).join("\n\n");
    async function gen(){
      const out = $("#iaOut",md); out.innerHTML = `<span class="spin"></span> Estudando o versículo…`;
      try{
        const ref = Bible.refLabel({b:r.b,c:r.c,v1:r.v}, true), txt = await Bible.getText({b:r.b,c:r.c,v1:r.v,v2:r.v}, ver());
        const words = await Bible.inter(r.b, r.c, r.v).catch(()=>[]);
        const lexs = [];
        for(const w of words){ if(!w[1] || /^[HG]9\d{3}$/.test(w[1]) || lexs.find(x=>x.n===w[1])) continue; const e = await Bible.lex(w[1]); if(e) lexs.push({n:w[1], w:w[0], g:w[2], d:e[3]}); if(lexs.length>=12) break; }
        const xs = (await Bible.xrefs(r.b, r.c, r.v)).slice(0,6).map(x=>Bible.refLabel(x));
        const n = await ask(`Você é um professor de Bíblia e homilética, de tradição evangélica, escrevendo uma nota de estudo para um pastor brasileiro preparar uma pregação. Seja fiel ao texto, sóbrio e específico; não invente dados históricos duvidosos.
Versículo: ${ref}
Texto (${Bible.VERSIONS[ver()].short}): ${txt}
Palavras do original com Strong: ${lexs.map(x=>`${x.w} ${x.n} [${x.g}] = ${x.d}`).join(" | ")}
Referências cruzadas mais fortes: ${xs.join(", ")}
Responda só em JSON, em português do Brasil: {"contexto":"2-3 frases sobre contexto literário e histórico","palavras":[{"termo":"palavra original transliterada","strong":"H/G nº","sentido":"o que ela traz ao texto"}],"explicacao":"3-5 frases explicando o versículo","ligacoes":["Ref — como se conecta"],"aplicacao":["2-3 aplicações pastorais concretas"],"frase":"uma frase forte para usar no púlpito"}`, {json:true});
        S.lib.studies = S.lib.studies || {}; S.lib.studies[`${r.b}.${r.c}.${r.v}`] = n; save("lib");
        ia();
      }catch(err){ out.innerHTML = `<p class="muted small">${esc(err.message || "A IA não respondeu agora.")}</p>`; }
    }
    head(); body();
  }, "wide");
}
window.Study = {open};
})();
