/* PresenterPro · núcleo: dados, nuvem, IA, telas de gestão */
"use strict";
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = (p="") => p + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
const clone = o => JSON.parse(JSON.stringify(o));
const fmtDate = (iso, o={day:"2-digit",month:"short",year:"numeric"}) => { try{ return new Date(iso).toLocaleDateString("pt-BR", o); }catch(e){ return iso; } };
const todayISO = () => { const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(()=>fn(...a), ms); }; };

const ICON = {
  home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  msgs:'<path d="M4 4h12l4 4v12H4z"/><path d="M8 10h8M8 14h8M8 18h5"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  slides:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20h10"/>',
  bible:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M12 7v5M9.5 9h5"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  bank:'<path d="M12 3l9 5H3z"/><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/>',
  cast:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  up:'<path d="M12 19V5M6 11l6-6 6 6"/>', down:'<path d="M12 5v14M6 13l6 6 6-6"/>', trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  grip:'<path d="M9 6h.01M9 12h.01M9 18h.01M15 6h.01M15 12h.01M15 18h.01" stroke-width="3"/>',
  chev:'<path d="M6 9l6 6 6-6"/>', left:'<path d="M15 6l-6 6 6 6"/>', right:'<path d="M9 6l6 6-6 6"/>',
  dl:'<path d="M12 4v12M6 10l6 6 6-6M4 20h16"/>', upl:'<path d="M12 20V8M6 14l6-6 6 6M4 4h16"/>', star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
  play:'<path d="M7 4l13 8-13 8z"/>', drive:'<path d="M8 3h8l6 11-4 7H6l-4-7z"/><path d="M8 3l10 18M16 3L6 21M2 14h20"/>', folder:'<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  black:'<rect x="4" y="4" width="16" height="16" rx="2" fill="currentColor"/>', img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/>',
  hist:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>', check:'<path d="M5 12l5 5L20 7"/>', file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>'
};
const ic = (n, cls="") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[n]||""}</svg>`;

/* ================= Estado ================= */
const DEFAULT_SETTINGS = { driveRoot:{id:"1ZvMyZ2FTKIzFr3Lv0T_CujwmrnQJ0VVT", name:"MINISTRAÇÕES", parent:"ESPIRITUALIDADE"}, church:"Pr. Potthyer Vieira", tagline:"Ministério da Palavra", theme:"navy", format:"16:9", warn:50, bad:80, ver:"blivre", liveCode:"", logoImg:"", appTheme:"auto", stageFont:19, logoOn:"all", logoPos:"br", logoSize:3.4, logoDark:"white", logoLight:"color", signature:"Pr. Potthyer Vieira | @potthyervieira", openerBg:"marca", alarms:{eve:true, morning:true, hour:true} };
const S = { msgs:{}, events:{}, lib:{ illus:[], quotes:[], hl:{}, folders:["Domingo","Células","Conferências"], settings:clone(DEFAULT_SETTINGS), updated:0 }, imgs:{} };
const UI = { view:"inicio", cur:null, slideSel:0, filters:{q:"",folder:"",status:"",fav:false}, calMonth:null };
const settings = () => Object.assign(clone(DEFAULT_SETTINGS), S.lib.settings||{});

/* ---------- persistência local ---------- */
const LS = {
  get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } },
  del(k){ try{ localStorage.removeItem(k); }catch(e){} }
};
function loadLocal(){
  const d = LS.get("pp.v1");
  if(d){ S.msgs = d.msgs||{}; S.events = d.events||{}; if(d.lib) S.lib = Object.assign(S.lib, d.lib); }
  try{ for(let i=0;i<localStorage.length;i++){ const k = localStorage.key(i); if(k && k.startsWith("pp.img.")) S.imgs[k.slice(7)] = localStorage.getItem(k); } }catch(e){}
  try{ for(let i=0;i<localStorage.length;i++){ const k = localStorage.key(i); if(k && k.startsWith("pp.st.")){ const v = JSON.parse(localStorage.getItem(k)); if(v && v.id) S.studies[v.id] = v; } } }catch(e){}
}
/* ---------- estudo completo (a fonte da pregação): um documento próprio por mensagem, fora do documento da mensagem ---------- */
S.studies = {};
const STUDY_KEEP = 8, STUDY_OK = LS.get("pp.stok") || {};   // STUDY_OK[id] = carimbo do estudo que a nuvem já confirmou
function studyOf(id){ return S.studies[id] || null; }
function studyPart(id, key){ const s = S.studies[id]; return (s && s.parts && s.parts[key]) || ""; }
function studyHas(id, key){ return !!String(studyPart(id, key)).replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").trim(); }
function studyAny(id){ const s = S.studies[id]; return !!(s && s.parts && Object.keys(s.parts).some(k=>studyHas(id, k))); }
function studySet(id, key, html){
  const has = !!String(html||"").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").trim(), cur = S.studies[id];
  if(has ? !!(cur && cur.parts && cur.parts[key]===html) : !(cur && cur.parts && key in cur.parts)) return;   // nada mudou: não marca o estudo como alterado
  const s = cur || (S.studies[id] = {id, parts:{}, updated:0}); s.parts = s.parts || {};
  if(has) s.parts[key] = html; else delete s.parts[key];
  s.edited = Date.now(); save("study", id);
}
function studyCopy(from, to){ if(!S.studies[from]) return; S.studies[to] = Object.assign(clone(S.studies[from]), {id:to}); delete S.studies[to].sent; save("study", to); }
function studyLocal(id){ try{ if(S.studies[id]) localStorage.setItem("pp.st."+id, JSON.stringify(S.studies[id])); else { localStorage.removeItem("pp.st."+id); delete STUDY_OK[id]; } }catch(e){} studyTidy(); }
function studyMark(id, write){ const s = S.studies[id]; if(!s) return; STUDY_OK[id] = s.updated||0; try{ if(write && localStorage.getItem("pp.st."+id)!==null) localStorage.setItem("pp.st."+id, JSON.stringify(s)); }catch(e){} studyTidy(); }
/* este aparelho guarda os 8 estudos mexidos por último; os outros ficam na nuvem (daqui nunca sai um estudo que a nuvem ainda não confirmou) */
const studyTidy = debounce(()=>{ try{
  const have = []; for(let i=0;i<localStorage.length;i++){ const k = localStorage.key(i); if(k && k.startsWith("pp.st.")) have.push(k.slice(6)); }
  const want = new Set(Object.values(S.studies).sort((a,b)=>(b.updated||0)-(a.updated||0)).slice(0, STUDY_KEEP).map(x=>x.id));
  have.forEach(id=>{ const x = S.studies[id]; if(x && !want.has(id) && (STUDY_OK[id]||-1) >= (x.updated||0)) localStorage.removeItem("pp.st."+id); });
  want.forEach(id=>{ if(!have.includes(id)) localStorage.setItem("pp.st."+id, JSON.stringify(S.studies[id])); });
  Object.keys(STUDY_OK).forEach(id=>{ if(!S.studies[id]) delete STUDY_OK[id]; });
  LS.set("pp.stok", STUDY_OK);
}catch(e){} }, 1500);
function saveLocal(){
  const ok = LS.set("pp.v1", {msgs:S.msgs, events:S.events, lib:S.lib});
  if(!ok) toast("Este aparelho ficou sem espaço local. Seus dados seguem salvos na nuvem.", true);
}

/* ---------- nuvem (db) ---------- */
const Cloud = { db:null, uidv:null, col:null, ready:false, queue:new Map(), busy:new Set(), unsub:null };
const dirty = new Set();
function save(kind, id){
  if(kind==="msg" && S.msgs[id]){ S.msgs[id].updated = Date.now(); delete S.msgs[id].ex; }
  if(kind==="events") S.events._u = Date.now();
  if(kind==="lib") S.lib.updated = Date.now();
  if(kind==="study" && S.studies[id]) S.studies[id].updated = Date.now();
  dirty.add(kind+":"+(id||""));
  flush();
}
const flush = debounce(async ()=>{
  saveLocal();
  setSync("saving");
  const items = [...dirty]; dirty.clear();
  for(const it of items){
    const [kind, id] = it.split(":");
    if(kind==="msg"){ await cloudWrite("m_"+id, S.msgs[id] ? S.msgs[id] : {id, deleted:true, updated:Date.now()});
      if(!S.msgs[id] && S.studies[id]){ delete S.studies[id]; studyLocal(id); await cloudWrite("s_"+id, {id, deleted:true, updated:Date.now()}); } }   // mensagem excluída leva o estudo junto
    else if(kind==="study"){ studyLocal(id); const u = S.studies[id] ? S.studies[id].updated : 0; if(await cloudWrite("s_"+id, S.studies[id] ? S.studies[id] : {id, deleted:true, updated:Date.now()}) && S.studies[id] && S.studies[id].updated===u) studyMark(id); }
    else if(kind==="events") await cloudWrite("events", {items:S.events});
    else if(kind==="lib") await cloudWrite("lib", S.lib);
    else if(kind==="img") await cloudWrite("i_"+id, S.imgs[id] ? {data:S.imgs[id]} : {deleted:true});
  }
  setSync(Cloud.ready ? "ok" : "local");
}, 700);
async function cloudWrite(docId, body){
  if(!Cloud.ready) return;
  // uma escrita por vez por documento
  while(Cloud.busy.has(docId)) await new Promise(r=>setTimeout(r,120));
  Cloud.busy.add(docId);
  try{
    const json = JSON.stringify(body);
    if(json.length > 250000){ if(!docId.startsWith("s_")) toast("Uma mensagem ficou grande demais para a nuvem. Remova versões antigas ou imagens.", true); else if(!Cloud.bigSt){ Cloud.bigSt = true; toast("Este estudo ficou grande demais para a nuvem: ele segue salvo só neste aparelho. Divida o estudo em duas mensagens.", true); } return; }
    await Cloud.col.doc(docId).set(JSON.parse(json));
    return true;
  }catch(e){
    if(e && e.code==="unavailable"){ await new Promise(r=>setTimeout(r,800+Math.random()*800)); try{ await Cloud.col.doc(docId).set(body); }catch(e2){ console.warn(e2); } }
    else if(e && e.code==="quota_exceeded") toast("O espaço na nuvem acabou. Exclua mensagens antigas ou imagens.", true);
    else console.warn("cloud", e);
  }finally{ Cloud.busy.delete(docId); }
}
function mergeDoc(id, d){
  if(!d) return false;
  if(id.startsWith("m_")){
    const mid = id.slice(2), loc = S.msgs[mid];
    if(d.deleted){ if(loc && (loc.updated||0) <= d.updated){ delete S.msgs[mid]; return true; } return false; }
    if(!loc || loc.ex || (d.updated||0) > (loc.updated||0)){ if(UI.view==="editor" && UI.cur===mid && loc && document.activeElement && document.activeElement.closest && document.activeElement.closest("#main")) { S.msgs[mid] = clone(d); toast("Esta mensagem foi atualizada em outro aparelho."); } else S.msgs[mid] = clone(d); return true; }
  }else if(id==="events"){ if((d.items?._u||0) > (S.events._u||0)){ S.events = clone(d.items||{}); return true; } }
  else if(id==="lib"){ if((d.updated||0) > (S.lib.updated||0)){ S.lib = Object.assign(S.lib, clone(d)); return true; } }
  else if(id.startsWith("s_")){
    const sid = id.slice(2), loc = S.studies[sid];
    if(d.deleted){ if(loc && (loc.updated||0) <= (d.updated||0)){ delete S.studies[sid]; studyLocal(sid); return true; } return false; }
    if(!loc || (d.updated||0) > (loc.updated||0)){ S.studies[sid] = clone(d); studyMark(sid, true); return true; }
    if((d.updated||0) === (loc.updated||0)) studyMark(sid);
  }
  else if(id.startsWith("i_")){ const k=id.slice(2); if(d.data && S.imgs[k]!==d.data){ S.imgs[k]=d.data; try{ localStorage.setItem("pp.img."+k, d.data); }catch(e){} return true; } }
  return false;
}
async function initCloud(){
  if(!window.claude || !window.claude.use){ setSync("local"); return; }
  try{
    const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
    if(!db || !user){ setSync("local"); return; }
    const id = await user.id();
    if(!id){ setSync("local"); return; }
    Cloud.db = db; Cloud.uidv = id; Cloud.col = db.collection("data/users/"+id);
    const timer = setTimeout(()=>setSync("slow"), 10000);
    const snap = await Cloud.col.get();
    clearTimeout(timer);
    const cloudIds = new Set();
    let changed = false;
    snap.docs.forEach(doc=>{ cloudIds.add(doc.id); if(mergeDoc(doc.id, doc.data())) changed = true; });
    // se a nuvem tem mensagens, o exemplo some
    if(snap.docs.some(d=>d.id.startsWith("m_") && !d.data().deleted)) for(const k in S.msgs) if(S.msgs[k].ex){ delete S.msgs[k]; changed = true; }
    Cloud.ready = true;
    // envia o que só existe localmente
    for(const k in S.msgs) if(!S.msgs[k].ex && !cloudIds.has("m_"+k)) dirty.add("msg:"+k);
    if(!cloudIds.has("lib") && S.lib.updated) dirty.add("lib:");
    if(!cloudIds.has("events") && Object.keys(S.events).length) dirty.add("events:");
    for(const k in S.imgs) if(!cloudIds.has("i_"+k)) dirty.add("img:"+k);
    for(const k in S.studies) if(!cloudIds.has("s_"+k) && S.msgs[k]) dirty.add("study:"+k);
    if(dirty.size) flush();
    setSync("ok");
    if(changed){ saveLocal(); render(); }
    // tempo real entre aparelhos
    Cloud.unsub = Cloud.col.onSnapshot(qs=>{
      let ch = false;
      qs.docChanges().forEach(c=>{ if(c.type!=="removed" && !c.doc.metadata.hasPendingWrites && mergeDoc(c.doc.id, c.doc.data())) ch = true; });
      if(ch){ saveLocal(); if(!((UI.view==="editor" || UI.view==="estudo") && document.activeElement && document.activeElement.closest("#main"))) render(); }
    }, e=>console.warn("snap", e));
  }catch(e){ console.warn("cloud init", e); setSync("local"); }
}
function setSync(st){
  const dot = $("#syncDot"), t = $("#syncTxt"); if(!dot) return;
  dot.className = "dot " + ({ok:"ok", saving:"warn", slow:"warn"}[st]||"");
  t.textContent = ({ok:"Sincronizado na nuvem", saving:"Salvando…", slow:"Nuvem lenta; salvo aqui", local:"Salvo só neste aparelho"}[st]||"Salvo neste aparelho");
}

/* ---------- capacidades: IA e downloads ---------- */
const Caps = { ai:null, dl:null, aiImages:false, mcp:null, mcpReady:false };
async function initCaps(){
  if(!window.claude || !window.claude.use){ aiStatus(false); return; }
  claude.use("sample").then(async s=>{ Caps.ai = s; aiStatus(!!s); if(s && s.limits){ try{ Caps.aiImages = !!(await s.limits()).images; }catch(e){} } }).catch(()=>aiStatus(false));
  claude.use("downloads").then(d=>{ Caps.dl = d; }).catch(()=>{});
  claude.use("mcp").then(m=>{ Caps.mcp = m; Caps.mcpReady = true; if(UI.view==="drive"||UI.view==="inicio") render(); }).catch(()=>{ Caps.mcpReady = true; });
}
function aiStatus(ok){ const el = $("#aiTxt"); if(el) el.innerHTML = `<span class="dot ${ok?"ok":""}"></span><span>${ok?"IA disponível":"IA indisponível nesta visualização"}</span>`; }
async function ask(prompt, {json=false, images, onText, tier}={}){
  if(!Caps.ai) throw {code:"no_ai", message:"A IA só funciona com o PresenterPro aberto no Claude."};
  const opts = {};
  if(onText) opts.onText = onText;
  if(images && images.length) opts.images = images;
  if(tier) opts.modelTier = tier;
  const r = await Caps.ai(prompt, opts);
  const text = r.text || "";
  if(!json) return text;
  const a = text.indexOf("{"), z = text.lastIndexOf("}");
  if(a < 0 || z < a) throw {code:"bad_json", message:"A IA respondeu fora do formato esperado. Tente de novo."};
  return JSON.parse(text.slice(a, z+1));
}
function aiErr(e){
  const c = e && e.code;
  if(c==="no_ai") toast(e.message, true);
  else if(c==="not_granted") toast("A IA não foi autorizada nesta página.", true);
  else if(c==="rate_limited") toast("Muitas solicitações seguidas. Aguarde um pouco e tente de novo.", true);
  else toast((e && e.message) || "A IA não respondeu. Tente de novo.", true);
}
async function download(filename, data, mimeLabel){
  if(Caps.dl){
    try{ await Caps.dl.save({filename, data}); toast("Arquivo pronto: "+filename); return true; }
    catch(e){ if(e.code==="declined") return false; if(e.code!=="unavailable" && e.code!=="not_granted"){ toast("Não foi possível salvar o arquivo ("+e.code+").", true); return false; } }
  }
  if(typeof data === "string"){
    modal(`<h2>${esc(filename)}</h2><p class="muted small">Downloads não estão disponíveis nesta visualização. Copie o conteúdo abaixo.</p><textarea class="in" style="min-height:300px;font-family:monospace;font-size:12px" readonly>${esc(data)}</textarea><div class="acts"><button class="btn pri" data-copy>Copiar</button><button class="btn" data-close>Fechar</button></div>`, m=>{ $("[data-copy]",m).onclick=async()=>{ try{ await navigator.clipboard.writeText(data); toast("Copiado."); }catch(e){ $("textarea",m).select(); } }; });
  } else toast("Downloads não estão disponíveis nesta visualização. Abra o PresenterPro no Claude para baixar "+(mimeLabel||"o arquivo")+".", true);
  return false;
}
function loadScript(src){
  return new Promise((ok, no)=>{ if($(`script[src="${src}"]`)) return ok(); const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ()=>no(new Error("Biblioteca não carregou: "+src)); document.head.appendChild(s); });
}
const LIB = {
  jspdf:"https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  pptx:"https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js",
  jszip:"https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
  mammoth:"https://cdn.jsdelivr.net/npm/mammoth@1.6.0/mammoth.browser.min.js",
  pdfjs:"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
  pdfjsw:"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"
};

/* ================= Modelos ================= */
function newTopic(t={}){ return Object.assign({id:uid("t"), title:"", verse:"", verseText:"", obs:"", app:"", illus:"", key:"", notes:"", minutes:0, open:true}, t); }
function newMsg(o={}){
  const s = settings();
  return Object.assign({id:uid("m"), title:"Nova mensagem", folder:"", series:"", tags:[], status:"rascunho", fav:false, baseText:"", baseTextBody:"", proposition:"", intro:"", topics:[newTopic({title:"Primeiro tópico"})], conclusion:"", appeal:"", duration:40, slides:[], format:s.format, theme:s.theme, history:[], versions:[], created:Date.now(), updated:Date.now()}, o);
}
function exampleMsg(){
  return newMsg({ id:"exemplo", ex:true, title:"Quem paga a sua omissão?", folder:"Domingo", series:"Corpo de Cristo", tags:["igreja","serviço","liderança"], status:"pronto", baseText:"1Co 12:12-27",
    proposition:"Cada membro do corpo carrega uma parte da obra; quando um se omite, outro paga a conta.",
    intro:"Abrir com a cena de uma equipe em que um falta e outro dobra o turno. Perguntar: quem está pagando pela minha ausência?",
    topics:[
      newTopic({title:"Um corpo, muitos membros", verse:"1Co 12:12", obs:"Paulo usa a imagem do corpo para uma igreja dividida em Corinto.", app:"Ninguém é plateia na igreja; todos são membros.", illus:"O corpo não escolhe quais órgãos funcionam no domingo.", key:"Na igreja não existe plateia, existe corpo.", minutes:10}),
      newTopic({title:"Nenhum membro é dispensável", verse:"1Co 12:21-22", obs:"Os membros que parecem mais fracos são necessários.", app:"Seu dom pequeno aos seus olhos sustenta alguém.", illus:"O dedo mínimo responde por boa parte da força da mão.", key:"O que parece pequeno sustenta o que parece grande.", minutes:12}),
      newTopic({title:"Quando um sofre, todos sofrem", verse:"1Co 12:26", obs:"A dor e a honra são compartilhadas no corpo.", app:"A omissão nunca é neutra: alguém carrega o peso que era seu.", illus:"Pense no colega que cobre o plantão de quem faltou.", key:"Toda omissão transfere um peso.", notes:"Contar o caso do plantão de forma breve. Olhar para os jovens nesta hora.", minutes:12})
    ],
    conclusion:"Retomar a pergunta do início e mostrar Jesus, que lavou os pés e não se omitiu.",
    appeal:"Convidar cada membro a assumir um lugar concreto de serviço nesta semana.", duration:45 });
}

/* ================= UI util ================= */
function toast(t, err){ const el = document.createElement("div"); el.className = "toast"+(err?" err":""); el.textContent = t; $("#toasts").appendChild(el); setTimeout(()=>el.remove(), err?6000:3200); }
function modal(html, onMount, cls=""){
  const bg = document.createElement("div"); bg.className = "modal-bg";
  bg.innerHTML = `<div class="modal ${cls}" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(bg);
  const close = ()=>{ bg.remove(); document.removeEventListener("keydown", onKey); };
  const onKey = e=>{ if(e.key==="Escape") close(); };
  document.addEventListener("keydown", onKey);
  bg.addEventListener("click", e=>{ if(e.target===bg || e.target.closest("[data-close]")) close(); });
  const m = $(".modal", bg); m.close = close;
  if(onMount) onMount(m, close);
  const f = $("input,textarea,select", m); if(f) setTimeout(()=>f.focus(), 30);
  return m;
}
function confirmBox(text, okLabel="Confirmar", cancelLabel="Cancelar"){
  return new Promise(res=>{ modal(`${text.length>90?`<p style="font-size:16px;line-height:1.5;margin:0 0 6px">${esc(text)}</p>`:`<h2>${esc(text)}</h2>`}<div class="acts"><button class="btn" data-close>${esc(cancelLabel)}</button><button class="btn pri" data-ok>${esc(okLabel)}</button></div>`, (m, close)=>{ $("[data-ok]",m).onclick=()=>{ close(); res(true); }; m.parentElement.addEventListener("click", e=>{ if(e.target.closest("[data-close]")||e.target===m.parentElement) res(false); }); }); });
}
function busyBtn(btn, on, label){ if(!btn) return; if(on){ btn._h = btn.innerHTML; btn.disabled = true; btn.innerHTML = `<span class="spin"></span> ${esc(label||"Gerando…")}`; } else { btn.disabled = false; if(btn._h) btn.innerHTML = btn._h; } }

/* ================= Navegação ================= */
const NAV = [
  ["inicio","Painel","home"],["mensagens","Mensagens","msgs"],["editor","Editor","edit"],["estudo","Estudo completo","file"],["slides","Slides","slides"],
  ["drive","Drive · Ministrações","drive"],["biblia","Bíblia","bible"],["agenda","Agenda","cal"],["bancos","Ilustrações e citações","bank"],["projetar","Telão e projeção","cast"],["ajustes","Ajustes","gear"]
];
function renderNav(){
  $("#nav").innerHTML = NAV.map(([k,l,i])=>`<button class="navbtn ${UI.view===k?"on":""}" data-go="${k}">${ic(i)}${l}</button>`).join("");
}
function go(view, id){
  if(id) UI.cur = id;
  UI.view = view; render(); $("#main").scrollTop = 0; $("#side").classList.remove("open");
}
function render(){
  renderNav();
  applyAppTheme();
  const v = Views[UI.view] || Views.inicio;
  $("#main").innerHTML = `<div class="view" id="v-${UI.view}"></div>`;
  v($(".view"));
  atlasTitle(); focusBtns();
  $("#brandSub").textContent = settings().church;
}
/* Atlas Vivo é um visual único, sempre claro (papel branco) */
function applyAppTheme(){ document.documentElement.setAttribute("data-theme", "light"); }
/* Atlas Vivo: a palavra-chave do título da tela (a última) ganha o marca-texto amarelo */
function atlasTitle(){
  const h = $("#main .vhead h1"); if(!h || h.querySelector("mark")) return;
  const tn = [...h.childNodes].filter(n=>n.nodeType===3 && n.nodeValue.trim()).pop(); if(!tn) return;
  const mm = tn.nodeValue.match(/^([\s\S]*?)(\S+)(\s*)$/); if(!mm) return;
  const mk = document.createElement("mark"); mk.textContent = mm[2];
  tn.nodeValue = mm[1]; tn.after(mk, mm[3]);
}
const msgList = () => Object.values(S.msgs).sort((a,b)=>(b.updated||0)-(a.updated||0));
const curMsg = () => S.msgs[UI.cur] || null;

/* ================= Views ================= */
const Views = {};

Views.inicio = el => {
  const ms = msgList(), evs = Object.values(S.events).filter(e=>e && e.date).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
  const up = evs.filter(e=>e.date >= todayISO()).slice(0,4);
  const preached = ms.reduce((n,m)=>n+(m.history||[]).length, 0);
  const books = {};
  ms.forEach(m=>{ const r = Bible.parseRef(m.baseText); if(r){ const n = Bible.BOOKS[r.b][0]; books[n] = (books[n]||0) + 1 + (m.history||[]).length; } });
  const top = Object.entries(books).sort((a,b)=>b[1]-a[1]).slice(0,6), mx = top.length ? top[0][1] : 1;
  const h = new Date().getHours(), greet = h<12?"Bom dia":h<18?"Boa tarde":"Boa noite";
  el.innerHTML = `
  <div class="vhead"><div><div class="eyebrow">${fmtDate(new Date(),{weekday:"long",day:"numeric",month:"long"})}</div><h1>${greet}, ${esc(settings().church.split(" ").slice(0,2).join(" "))}</h1><p>Prepare, organize e pregue com tudo na mesma tela.</p></div>
  <div class="row"><button class="btn" data-a="flor">${ic("spark")}Florescer uma ideia</button><button class="btn" data-a="imp">${ic("upl")}Importar esboço</button><button class="btn pri" data-a="new">${ic("plus")}Nova mensagem</button></div></div>
  <div class="grid g4" style="margin-bottom:14px">
    <div class="card stat"><b>${ms.length}</b><span>mensagens na biblioteca</span></div>
    <div class="card stat"><b>${ms.filter(m=>m.status==="pronto").length}</b><span>prontas para pregar</span></div>
    <div class="card stat"><b>${preached}</b><span>pregações registradas</span></div>
    <div class="card stat"><b>${up.length}</b><span>compromissos à frente</span></div>
  </div>
  <div class="grid g3">
    <div class="card"><h3>Próximas pregações</h3>${up.length ? up.map(e=>{ const d=new Date(e.date+"T12:00"); const m=S.msgs[e.msgId]; return `<div class="list-row"><div class="datebox"><b>${d.getDate()}</b><small>${d.toLocaleDateString("pt-BR",{month:"short"}).replace(".","")}</small></div><div style="flex:1;min-width:0"><b>${esc(e.title||"Pregação")}</b><div class="muted small">${esc(e.time||"")} · ${esc(e.place||e.church||"")}</div>${m?`<div class="small" style="color:var(--gold)">${esc(m.title)}</div>`:""}</div>${m?`<button class="btn sm" data-preach="${m.id}">${ic("play")}Pregar</button>`:""}</div>`; }).join("") : `<p class="muted small">Nenhum compromisso. <a href="#" data-go="agenda">Abrir agenda</a></p>`}</div>
    <div class="card"><h3>Continuar de onde parou</h3>${ms.slice(0,5).map(m=>`<div class="list-row" style="cursor:pointer" data-open="${m.id}"><div style="flex:1;min-width:0"><b>${esc(m.title)}</b><div class="muted small">${esc(m.baseText||"sem texto-base")} · ${fmtDate(m.updated,{day:"2-digit",month:"short"})}</div></div><span class="chip st-${m.status}">${m.status}</span>${m.ex?'<span class="chip ex">Exemplo</span>':""}</div>`).join("") || `<p class="muted small">Sua biblioteca está vazia.</p>`}</div>
    <div class="card"><h3>Do seu Drive</h3><p class="muted small" style="margin:0 0 10px">${Object.values(S.msgs).filter(m=>m.source&&m.source.kind==="drive").length} ministrações já trazidas de ${esc(settings().driveRoot.parent||"")} › ${esc(settings().driveRoot.name)}.</p><button class="btn" data-go="drive">${ic("drive")}Abrir ministrações</button></div>
    <div class="card"><h3>Livros mais pregados</h3>${top.length ? top.map(([n,c])=>`<div class="hbar"><span>${esc(n)}</span><span class="tr"><i style="width:${Math.max(8,c/mx*100)}%"></i></span><em>${c}</em></div>`).join("") : `<p class="muted small">Preencha o texto-base das mensagens para ver este painel.</p>`}</div>
  </div>`;
  el.onclick = e=>{
    const a = e.target.closest("[data-a]"); if(a){ if(a.dataset.a==="new") createMsg(); if(a.dataset.a==="flor") florescerModal(); if(a.dataset.a==="imp") importModal(); }
    const o = e.target.closest("[data-open]"); if(o) go("editor", o.dataset.open);
    const p = e.target.closest("[data-preach]"); if(p) Present.startStage(p.dataset.preach);
  };
};
function createMsg(o){ const m = newMsg(o); S.msgs[m.id] = m; save("msg", m.id); go("editor", m.id); return m; }

Views.mensagens = el => {
  const f = UI.filters, lib = S.lib;
  const folders = [...new Set([...(lib.folders||[]), ...msgList().map(m=>m.folder).filter(Boolean)])];
  const q = Bible.norm2(f.q||"");
  const list = msgList().filter(m=>{
    if(f.folder && m.folder!==f.folder) return false;
    if(f.status && m.status!==f.status) return false;
    if(f.fav && !m.fav) return false;
    if(q){ const blob = Bible.norm2(plainText([m.title,m.baseText,m.series,(m.tags||[]).join(" "),m.proposition,m.intro,m.conclusion,...m.topics.map(t=>[t.title,t.verse,t.obs,t.app,t.illus,t.key,t.notes,(t.subs||[]).map(x=>[x.text,x.obs,x.app,x.illus].join(" ")).join(" ")].join(" "))].join(" "))); if(!blob.includes(q)) return false; }
    return true;
  });
  el.innerHTML = `
  <div class="vhead"><div><h1>Mensagens</h1><p>${msgList().length} mensagens · busca em todo o conteúdo, inclusive tópicos e ilustrações.</p></div>
  <div class="row"><button class="btn" data-a="imp">${ic("upl")}Importar</button><button class="btn" data-a="flor">${ic("spark")}Florescer</button><button class="btn pri" data-a="new">${ic("plus")}Nova mensagem</button></div></div>
  <div class="filters">
    <input class="in" id="fq" placeholder="Buscar título, versículo, tag…" value="${esc(f.q)}" style="flex:1;min-width:220px">
    <select class="in" id="ffolder"><option value="">Todas as pastas</option>${folders.map(x=>`<option ${f.folder===x?"selected":""}>${esc(x)}</option>`).join("")}</select>
    <select class="in" id="fstatus"><option value="">Qualquer status</option>${["rascunho","pronto","pregado"].map(x=>`<option value="${x}" ${f.status===x?"selected":""}>${x}</option>`).join("")}</select>
    <button class="btn ${f.fav?"gold":""}" id="ffav">${ic("star")}Favoritas</button>
    <button class="btn ghost" id="fnewfolder">${ic("plus")}Nova pasta</button>
  </div>
  ${list.length ? `<div class="grid g3">${list.map(m=>`
    <div class="card msgcard" data-open="${m.id}">
      <div class="row" style="justify-content:space-between"><span class="eyebrow">${esc(m.folder||"Sem pasta")}${m.series?" · "+esc(m.series):""}</span>
      <span class="row" style="gap:2px"><button class="iconbtn" title="Favorita" data-fav="${m.id}" style="${m.fav?"color:var(--gold)":""}">${ic("star")}</button><button class="iconbtn" title="Duplicar" data-dup="${m.id}">${ic("copy")}</button><button class="iconbtn" title="Excluir" data-del="${m.id}">${ic("trash")}</button></span></div>
      <h3>${esc(m.title)}</h3>
      ${m.baseText?`<div class="ref">${esc(m.baseText)}</div>`:""}
      ${m.proposition?`<div class="muted small">${esc(plainText(m.proposition).slice(0,140))}</div>`:""}
      <div class="meta"><span class="chip st-${m.status}">${m.status}</span><span class="chip">${m.topics.length} tópicos</span><span class="chip">${m.duration} min</span>${(m.history||[]).length?`<span class="chip">pregada ${(m.history||[]).length}×</span>`:""}${m.ex?'<span class="chip ex">Exemplo</span>':""}${(m.tags||[]).slice(0,3).map(t=>`<span class="chip">#${esc(t)}</span>`).join("")}</div>
    </div>`).join("")}</div>` : `<div class="empty">Nenhuma mensagem encontrada.</div>`}`;
  const upd = debounce(()=>{ f.q = $("#fq").value; render(); setTimeout(()=>{ const i=$("#fq"); if(i){ i.focus(); i.setSelectionRange(i.value.length,i.value.length); } }); }, 300);
  $("#fq").oninput = upd;
  $("#ffolder").onchange = e=>{ f.folder = e.target.value; render(); };
  $("#fstatus").onchange = e=>{ f.status = e.target.value; render(); };
  $("#ffav").onclick = ()=>{ f.fav = !f.fav; render(); };
  $("#fnewfolder").onclick = ()=> modal(`<h2>Nova pasta</h2><label class="f">Nome<input class="in" id="nf"></label><div class="acts"><button class="btn" data-close>Cancelar</button><button class="btn pri" id="nfok">Criar</button></div>`, (m,close)=>{ $("#nfok",m).onclick=()=>{ const v=$("#nf",m).value.trim(); if(v){ S.lib.folders=[...new Set([...(S.lib.folders||[]),v])]; save("lib"); close(); render(); } }; });
  el.onclick = async e=>{
    const a = e.target.closest("[data-a]"); if(a){ if(a.dataset.a==="new") createMsg(); if(a.dataset.a==="flor") florescerModal(); if(a.dataset.a==="imp") importModal(); return; }
    const fv = e.target.closest("[data-fav]"); if(fv){ e.stopPropagation(); const m=S.msgs[fv.dataset.fav]; m.fav=!m.fav; save("msg",m.id); render(); return; }
    const d = e.target.closest("[data-dup]"); if(d){ e.stopPropagation(); const m = clone(S.msgs[d.dataset.dup]); m.id = uid("m"); m.title += " (cópia)"; m.history=[]; m.versions=[]; m.status="rascunho"; m.created=Date.now(); delete m.ex; delete m.studyDoc; S.msgs[m.id]=m; save("msg",m.id); studyCopy(d.dataset.dup, m.id); render(); toast("Mensagem duplicada."); return; }
    const x = e.target.closest("[data-del]"); if(x){ e.stopPropagation(); const m=S.msgs[x.dataset.del]; if(await confirmBox(`Excluir “${m.title}”? Isso não pode ser desfeito.`, "Excluir")){ delete S.msgs[m.id]; if(!m.ex) save("msg", m.id); else saveLocal(); render(); } return; }
    const o = e.target.closest("[data-open]"); if(o) go("editor", o.dataset.open);
  };
};

/* ---------- Editor ---------- */
const TOPIC_FIELDS = [["obs","Observação"],["app","Aplicação"],["illus","Ilustração"],["key","Frase-chave"]];
Views.editor = el => {
  const m = curMsg();
  if(!m){
    el.innerHTML = `<div class="vhead"><h1>Editor</h1></div><div class="empty">Escolha uma mensagem para editar.<div class="row" style="justify-content:center;margin-top:12px"><button class="btn" data-go="mensagens">Abrir biblioteca</button><button class="btn pri" id="nm">${ic("plus")}Nova mensagem</button></div></div>`;
    $("#nm").onclick = ()=>createMsg(); return;
  }
  snapshotIfDue(m);
  const folders = [...new Set([...(S.lib.folders||[]), m.folder].filter(Boolean))];
  el.innerHTML = `
  <div class="vhead" style="align-items:center">
    <div class="row"><span class="chip st-${m.status}">${m.status}</span>${m.ex?'<span class="chip ex">Exemplo: edite à vontade</span>':""}${m.source&&m.source.kind==="drive"?`<a class="chip" href="${esc(m.source.url)}" target="_blank" rel="noopener" title="Original no Google Drive">${ic("drive")}Original no Drive</a>`:""}<span class="muted small" id="savedAt">Salvo automaticamente</span></div>
    <div class="row">
      <button class="btn" data-a="confront" title="Reescrever no Modelo Confrontador">${ic("spark")}Modelo Confrontador</button>
      <button class="btn" data-a="estudo" title="O texto completo de onde saiu este esqueleto: ler, corrigir e gravar no Drive">${ic("file")}Estudo completo${studyAny(m.id)?"":" (vazio)"}</button>
      <button class="btn" data-a="slides">${ic("slides")}Slides</button>
      <button class="btn" data-a="pdf">${ic("dl")}Esboço em PDF</button>
      <button class="btn gold" data-a="preach">${ic("play")}Pregar</button>
    </div>
  </div>
  <div class="ed-grid">
    <div>
      <div class="rtb-wrap">${Rich.toolbarHTML()}</div>
      <input class="ed-title" data-k="title" value="${esc(m.title)}" aria-label="Título da mensagem">
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin:12px 0 16px">
        <label class="f">Texto-base<div class="versefield"><input class="in" data-k="baseText" value="${esc(m.baseText)}" placeholder="Ex.: Jo 3:16-18"><button class="iconbtn" title="Abrir na Bíblia" data-a="basebible">${ic("bible")}</button></div></label>
        <label class="f">Pasta<select class="in" data-k="folder"><option value="">Sem pasta</option>${folders.map(x=>`<option ${m.folder===x?"selected":""}>${esc(x)}</option>`).join("")}</select></label>
        <label class="f">Série<input class="in" data-k="series" value="${esc(m.series)}"></label>
        <label class="f">Status<select class="in" data-k="status">${["rascunho","pronto","pregado"].map(x=>`<option ${m.status===x?"selected":""}>${x}</option>`).join("")}</select></label>
        <label class="f">Duração (min)<input class="in" type="number" min="5" max="240" data-k="duration" value="${m.duration}"></label>
        <label class="f">Tags<input class="in" data-k="tags" value="${esc((m.tags||[]).join(", "))}" placeholder="fé, família"></label>
      </div>
      ${m.baseTextBody?`<div class="versetext" style="margin-bottom:8px">${esc(m.baseTextBody)}</div>${vChips(m.baseTextBody, m.vskip, "base")}`:""}
      <label class="f" style="margin-bottom:14px">Referências de apoio da abertura <span class="muted small">(aparecem em destaque no Palco para ler e projetar)</span><input class="in" data-k="refs" value="${esc(m.refs||"")}" placeholder="Ex.: Jl 2:12-13; Jr 18:1-6"></label>
      <div class="card" style="margin-bottom:14px;display:grid;gap:10px">
        <div class="f">Proposição (a ideia central em uma frase)${Rich.field("proposition", m.proposition, "", "A ideia central em uma frase")}</div>
        <div class="f">Introdução${Rich.field("intro", m.intro, "", "Leitura, contexto, gancho de abertura…")}</div>
      </div>
      <div class="row" style="justify-content:space-between;margin:18px 0 10px"><h2 style="font-size:18px">Tópicos <span class="muted small">(${m.topics.length}) · arraste para reordenar</span></h2><div class="row"><button class="btn sm ghost" data-a="collapse">Recolher todos</button><button class="btn sm" data-a="addtopic">${ic("plus")}Tópico</button></div></div>
      <div id="topics">${m.topics.map((t,i)=>topicHTML(t,i,m)).join("")}</div>
      <button class="btn" data-a="addtopic" style="width:100%;justify-content:center;padding:12px">${ic("plus")}Adicionar tópico</button>
      <div class="card" style="margin-top:16px;display:grid;gap:10px">
        <div class="f">Conclusão${Rich.field("conclusion", m.conclusion, "", "Recapitulação, cura em Cristo…")}</div>
        <div class="f">Apelo${Rich.field("appeal", m.appeal, "", "Chamado à resposta, frase profética…")}</div>
        <div class="row"><button class="btn sm" type="button" data-tm="phr" data-i="-1">${ic("spark")}Motor de Frases para o apelo</button><button class="btn sm" type="button" data-tm="rel" data-i="-1">${ic("bible")}Referências da mensagem</button></div>
      </div>
    </div>
    <aside class="sidepanel">
      <div class="card"><h3>${ic("spark","")} Assistente de preparo</h3><p class="muted small" style="margin:0 0 10px">A IA trabalha sobre o que você escreveu e não substitui seu estudo.</p>
        <div class="aibtns">
          <button class="btn sm" data-ai="review">Revisar sermão</button>
          <button class="btn sm" data-ai="illus">Sugerir ilustrações</button>
          <button class="btn sm" data-ai="xref">Referências cruzadas</button>
          <button class="btn sm" data-ai="cell">Perguntas para célula</button>
          <button class="btn sm" data-ai="reels">Ganchos para Reels</button>
          <button class="btn sm" data-ai="summary">Resumo para legenda</button>
          <button class="btn sm gold" data-a="pulpit" style="grid-column:1/-1;justify-content:center" title="Deixa introdução e observações só com palavras de lembrança, sem perder ideias, referências nem interações">✂ Enxugar para o púlpito</button>
        </div>
        <div id="aiOut" style="margin-top:10px" hidden><div class="ai-out" id="aiText"></div><div class="row" style="margin-top:8px"><button class="btn sm" id="aiCopy">${ic("copy")}Copiar</button><button class="btn sm" id="aiToNotes">Guardar nas notas do 1º tópico</button></div></div>
      </div>
      <div class="card"><h3>Histórico de pregações</h3>
        ${(m.history||[]).length ? (m.history||[]).slice().reverse().map(hh=>`<div class="list-row small"><b>${fmtDate(hh.date+"T12:00")}</b><span class="muted" style="flex:1">${esc(hh.place||"")}</span></div>`).join("") : `<p class="muted small" style="margin:0">Ainda não pregada. Registre para não repetir no mesmo lugar.</p>`}
        <button class="btn sm" data-a="addhist" style="margin-top:8px">${ic("plus")}Registrar pregação</button>
      </div>
      <div class="card"><h3>Versões</h3><p class="muted small" style="margin:0 0 8px">${(m.versions||[]).length} versões guardadas. Uma nova é guardada a cada 10 minutos de edição.</p>
        <div class="row"><button class="btn sm" data-a="snap">${ic("hist")}Guardar versão agora</button><button class="btn sm" data-a="versions">Ver versões</button></div></div>
      <div class="card"><h3>Mais</h3><div class="row"><button class="btn sm" data-a="dupmsg">${ic("copy")}Duplicar</button><button class="btn sm" data-a="txt">${ic("file")}Texto simples</button><button class="btn sm danger" data-a="delmsg">${ic("trash")}Excluir</button></div></div>
    </aside>
  </div>`;
  bindEditor(el, m);
};
/* versículos que entram como slide; os demais ficam disponíveis no Palco */
function vChips(text, skip, key){
  const vs = Present.versesOf(text); if(vs.length<2 || vs[0].n===null) return "";
  skip = skip || [];
  return `<div class="vchips full"><span class="muted small">No telão como slide:</span>${vs.map(v=>`<button type="button" class="vchip ${skip.includes(v.n)?"":"on"}" data-vs="${key}" data-n="${v.n}" title="${esc(v.t.slice(0,120))}">${v.n}</button>`).join("")}<span class="muted small">Toque para tirar ou pôr. Os desmarcados continuam no Palco para projetar se precisar.</span></div>`;
}
function topicHTML(t, i, m){
  return `<div class="topic ${t.open===false?"collapsed":""}" data-i="${i}" draggable="false">
    <div class="topic-h"><span class="grip" title="Arrastar" data-grip>${ic("grip")}</span><span class="num">${i+1}</span>
      <input data-t="${i}" data-k="title" value="${esc(t.title)}" placeholder="Título do tópico">
      <span class="muted small" title="Tempo planejado">${t.minutes?t.minutes+" min":""}${(t.subs||[]).length?` · ${t.subs.length} sub`:""}</span>
      <button class="iconbtn" title="Subir" data-tm="up" data-i="${i}">${ic("up")}</button><button class="iconbtn" title="Descer" data-tm="down" data-i="${i}">${ic("down")}</button>
      <button class="iconbtn" title="Duplicar" data-tm="dup" data-i="${i}">${ic("copy")}</button><button class="iconbtn" title="Excluir" data-tm="del" data-i="${i}">${ic("trash")}</button>
      <button class="iconbtn" title="Abrir/recolher" data-tm="tog" data-i="${i}">${ic("chev")}</button></div>
    <div class="topic-b">
      <label class="f full">Versículo base<div class="versefield"><input class="in" data-t="${i}" data-k="verse" value="${esc(t.verse)}" placeholder="Ex.: Rm 8:28"><button class="btn sm" type="button" data-tm="bible" data-i="${i}">${ic("bible")}Bíblia</button><button class="btn sm" type="button" data-tm="rel" data-i="${i}" title="Passagens que tratam do mesmo assunto">${ic("search")}Relacionadas</button></div></label>
      ${t.verseText?`<div class="versetext full">${esc(t.verseText)}</div>${vChips(t.verseText, t.vskip, i)}`:""}
      <label class="f full">Referências de apoio <span class="muted small">(textos que explicam e confirmam; ficam em destaque no Palco para ler e projetar)</span><input class="in" data-t="${i}" data-k="refs" value="${esc(t.refs||"")}" placeholder="Ex.: Rm 5:8; 1Jo 4:9-10; Jo 3:36"></label>
      ${Rich.subsHTML(t, i)}
      <div class="f">${(t.subs||[]).length?"Observação geral do tópico":"Observação"}${Rich.field("obs", t.obs, `data-t="${i}"`, "O que o texto ensina")}</div>
      <div class="f">${(t.subs||[]).length?"Aplicação geral do tópico":"Aplicação"}${Rich.field("app", t.app, `data-t="${i}"`, "Como isso se aplica hoje")}</div>
      <div class="f full">Ilustração <span class="row" style="display:inline-flex;gap:4px;margin-left:6px"><button class="btn sm ghost" data-tm="pickillus" data-i="${i}" type="button">do banco</button><button class="btn sm ghost" data-tm="saveillus" data-i="${i}" type="button">salvar no banco</button></span>${Rich.field("illus", t.illus, `data-t="${i}"`, "História, exemplo, imagem")}</div>
      <label class="f full">Frase-chave <span class="row" style="display:inline-flex;gap:4px;margin-left:6px"><button class="btn sm ghost" type="button" data-tm="phr" data-i="${i}">${ic("spark")}Motor de Frases: gerar a frase de impacto</button></span><textarea class="in" rows="1" data-t="${i}" data-k="key">${esc(t.key)}</textarea><span class="chkline"><input type="checkbox" data-t="${i}" data-k="keyScreen" ${t.keyScreen!==false?"checked":""}> Mostrar as frases como slide no fim do tópico <span class="muted small">(uma por vez, sem aumentar a contagem; no Palco cada frase também pode ser projetada com um toque)</span></span></label>
      <div class="f full">Notas privadas <span class="muted small">(gerais do tópico: ficam fixas no Palco, só para você)</span>${Rich.field("notes", t.notes, `data-t="${i}"`, "Confrontos, transições, lembretes…")}</div>
      <label class="f">Tempo planejado (min)<input class="in" type="number" min="0" max="120" data-t="${i}" data-k="minutes" value="${t.minutes||""}" placeholder="auto"></label>
    </div></div>`;
}
const markSaved = debounce(()=>{ const s=$("#savedAt"); if(s) s.textContent = "Salvo às "+new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}); }, 400);
function bindEditor(el, m){
  const reRender = ()=>{ const y = $("#main").scrollTop; render(); $("#main").scrollTop = y; };
  el.addEventListener("input", e=>{
    const t = e.target;
    if(t.dataset.sub){ const [a,b] = t.dataset.sub.split(":").map(Number); m.topics[a].subs[b].text = t.value; save("msg", m.id); markSaved(); return; }
    const k = t.dataset.k; if(!k) return;
    let v = t.type==="checkbox" ? t.checked : t.isContentEditable ? t.innerHTML : t.value;
    if(t.dataset.t!==undefined){ const tp = m.topics[+t.dataset.t]; if(t.dataset.s!==undefined){ const sb = (tp.subs||[])[+t.dataset.s]; if(sb) sb[k] = v; } else tp[k] = k==="minutes" ? (+v||0) : v; }
    else if(k==="tags") m.tags = v.split(",").map(s=>s.trim()).filter(Boolean);
    else if(k==="duration") m.duration = Math.max(1, +v||40);
    else m[k] = v;
    save("msg", m.id); markSaved();
  });
  el.addEventListener("change", async e=>{
    const t = e.target, k = t.dataset.k;
    if(k==="verse" && t.dataset.t!==undefined){ const tp = m.topics[+t.dataset.t]; await fillVerse(tp, m); reRender(); }
    if(k==="baseText"){ const r = Bible.parseRef(m.baseText); if(r){ try{ m.baseTextBody = r.v1 ? await Bible.getText(r, settings().ver) : ""; }catch(err){} save("msg",m.id); reRender(); } }
    if(k==="status" || k==="folder") reRender();
  });
  el.addEventListener("click", async e=>{
    const vc = e.target.closest("[data-vs]");
    if(vc){ const k = vc.dataset.vs, n = +vc.dataset.n, o = k==="base" ? m : m.topics[+k]; o.vskip = o.vskip || []; const j = o.vskip.indexOf(n); j>=0 ? o.vskip.splice(j,1) : o.vskip.push(n); save("msg",m.id); vc.classList.toggle("on", j>=0); return; }
    const b = e.target.closest("[data-a],[data-tm],[data-ai]"); if(!b) return;
    const a = b.dataset.a, tm = b.dataset.tm, i = +b.dataset.i;
    if(a==="addtopic"){ m.topics.push(newTopic({title:"Novo tópico"})); save("msg",m.id); reRender(); setTimeout(()=>{ const ins=$$("#topics .topic-h input"); ins[ins.length-1]?.focus(); ins[ins.length-1]?.select(); }, 30); }
    if(a==="collapse"){ const any = m.topics.some(t=>t.open!==false); m.topics.forEach(t=>t.open=!any); save("msg",m.id); reRender(); }
    if(a==="slides") go("slides", m.id);
    if(a==="estudo") go("estudo", m.id);
    if(a==="confront"){ if(!Caps.ai) return toast("A IA não está disponível nesta visualização.", true); Rich.confrontModal(m); }
    if(a==="preach") Present.startStage(m.id);
    if(a==="pdf") Present.exportOutlinePDF(m);
    if(a==="txt") download(slug(m.title)+".txt", outlineText(m));
    if(a==="basebible"){ const r = Bible.parseRef(m.baseText); openBibleModal({ref:r, onInsert:(ref, text)=>{ m.baseText = ref; m.baseTextBody = text; save("msg",m.id); reRender(); }}); }
    if(a==="addhist") histModal(m, reRender);
    if(a==="snap"){ pushVersion(m, true); reRender(); toast("Versão guardada."); }
    if(a==="pulpit") pulpitTrim(m, b, reRender);
    if(a==="versions") versionsModal(m, reRender);
    if(a==="dupmsg"){ const c = clone(m); c.id=uid("m"); c.title+=" (cópia)"; c.history=[]; c.versions=[]; delete c.ex; delete c.studyDoc; S.msgs[c.id]=c; save("msg",c.id); studyCopy(m.id, c.id); go("editor",c.id); }
    if(a==="delmsg"){ if(await confirmBox(`Excluir “${m.title}”?`, "Excluir")){ delete S.msgs[m.id]; save("msg",m.id); UI.cur=null; go("mensagens"); } }
    if(tm){
      if(tm==="up" && i>0){ [m.topics[i-1], m.topics[i]] = [m.topics[i], m.topics[i-1]]; }
      if(tm==="down" && i<m.topics.length-1){ [m.topics[i+1], m.topics[i]] = [m.topics[i], m.topics[i+1]]; }
      if(tm==="dup"){ const c = clone(m.topics[i]); c.id = uid("t"); m.topics.splice(i+1,0,c); }
      if(tm==="del"){ if(!(await confirmBox(`Excluir o tópico “${m.topics[i].title||i+1}”?`, "Excluir"))) return; m.topics.splice(i,1); }
      if(tm==="tog"){ m.topics[i].open = m.topics[i].open===false; }
      if(tm==="bible"){ const tp = m.topics[i]; openBibleModal({ref:Bible.parseRef(tp.verse), onInsert:(ref,text)=>{ tp.verse = ref; tp.verseText = text; save("msg",m.id); reRender(); }}); return; }
      if(tm==="pickillus"){ pickFromBank(m.topics[i], m, reRender); return; }
      if(tm==="phr"){ Rich.phrasesModal(m, i); return; }
      if(tm==="rel"){ if(!Caps.ai) return toast("A IA não está disponível nesta visualização.", true); Rich.relatedModal(m, i); return; }
      if(tm==="subai"){ if(!Caps.ai) return toast("A IA não está disponível nesta visualização.", true); Rich.extractSubs(m, i, b); return; }
      if(tm==="subscr"){ const x = m.topics[i].subs[+b.dataset.j]; x.screen = x.screen===false ? true : false; save("msg",m.id); reRender(); return; }
      if(tm==="subtog"){ const x = m.topics[i].subs[+b.dataset.j]; x.open = x.open===false; save("msg",m.id); reRender(); return; }
      if(tm==="subillus"){ const x = m.topics[i].subs[+b.dataset.j]; x.illusOn = true; save("msg",m.id); reRender(); setTimeout(()=>{ const el = $(`[data-rich][data-k="illus"][data-t="${i}"][data-s="${b.dataset.j}"]`); el && el.focus(); }, 30); return; }
      if(tm==="subdist"){ Rich.distributeModal(m, i); return; }
      if(tm==="subadd"){ const tp = m.topics[i]; tp.subs = tp.subs||[]; tp.subs.push({id:uid("st"), text:"", obs:"", app:"", illus:""}); save("msg",m.id); reRender(); setTimeout(()=>{ const ins = $$(`[data-sub^="${i}:"]`); ins[ins.length-1]?.focus(); }, 30); return; }
      if(tm==="subdel"){ const x = m.topics[i].subs[+b.dataset.j]; if(Rich.subHas(x) && !(await confirmBox(`Excluir o subtópico “${x.text||""}” e as anotações dele?`, "Excluir"))) return; m.topics[i].subs.splice(+b.dataset.j,1); }
      if(tm==="subup"){ const j = +b.dataset.j, a = m.topics[i].subs; if(j>0) [a[j-1],a[j]] = [a[j],a[j-1]]; }
      if(tm==="saveillus"){ const tx = m.topics[i].illus.trim(); if(!tx) return toast("Escreva a ilustração primeiro."); S.lib.illus.unshift({id:uid("i"), text:tx, source:m.title, tags:[]}); save("lib"); toast("Ilustração salva no banco."); return; }
      save("msg",m.id); reRender();
    }
    if(b.dataset.ai) runAssist(b.dataset.ai, m, b);
  });
  el.addEventListener("keydown", e=>{ const t = e.target; if(t.dataset && t.dataset.sub && e.key==="Enter"){ e.preventDefault(); const [a] = t.dataset.sub.split(":").map(Number); const tp = m.topics[a]; tp.subs.push({id:uid("st"), text:"", obs:"", app:"", illus:""}); save("msg",m.id); reRender(); setTimeout(()=>{ const ins = $$(`[data-sub^="${a}:"]`); ins[ins.length-1]?.focus(); }, 30); } });
  // arrastar e soltar
  const box = $("#topics");
  box.addEventListener("pointerdown", e=>{ const g = e.target.closest("[data-grip]"); if(g) g.closest(".topic").draggable = true; });
  let from = -1;
  box.addEventListener("dragstart", e=>{ const t = e.target.closest(".topic"); if(!t) return; from = +t.dataset.i; t.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; try{ e.dataTransfer.setData("text/plain", String(from)); }catch(_){} });
  box.addEventListener("dragover", e=>{ const t = e.target.closest(".topic"); if(!t) return; e.preventDefault(); $$(".topic.over",box).forEach(x=>x.classList.remove("over")); t.classList.add("over"); });
  box.addEventListener("drop", e=>{ e.preventDefault(); const t = e.target.closest(".topic"); if(!t || from<0) return; const to = +t.dataset.i; if(to!==from){ const [x] = m.topics.splice(from,1); m.topics.splice(to,0,x); save("msg",m.id); } from = -1; reRender(); });
  box.addEventListener("dragend", ()=>{ $$(".topic",box).forEach(x=>{ x.classList.remove("dragging","over"); x.draggable=false; }); });
  $("#aiCopy") && ($("#aiCopy").onclick = async ()=>{ try{ await navigator.clipboard.writeText($("#aiText").textContent); toast("Copiado."); }catch(e){ toast("Selecione o texto e copie.", true); } });
  $("#aiToNotes") && ($("#aiToNotes").onclick = ()=>{ if(!m.topics[0]) return; m.topics[0].notes = (m.topics[0].notes ? m.topics[0].notes+"\n\n" : "") + $("#aiText").textContent; save("msg",m.id); toast("Guardado nas notas privadas do 1º tópico."); });
}
async function fillVerse(tp, m){
  const r = Bible.parseRef(tp.verse);
  if(!r){ tp.verseText = ""; save("msg",m.id); return; }
  try{ tp.verse = Bible.refLabel(r); tp.verseText = r.v1 ? await Bible.getText(r, settings().ver) : ""; save("msg",m.id); }catch(e){ toast("Não consegui carregar a Bíblia agora.", true); }
}
function slug(s){ return Bible.norm2(s||"mensagem").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60) || "mensagem"; }
function outlineText(m){
  const L = [];
  L.push(m.title.toUpperCase()); if(m.baseText) L.push("Texto-base: "+m.baseText); if(m.baseTextBody) L.push(m.baseTextBody); if(m.proposition) L.push("Proposição: "+plainText(m.proposition)); L.push("");
  if(m.intro) L.push("INTRODUÇÃO", plainText(m.intro), "");
  m.topics.forEach((t,i)=>{ L.push(`${i+1}. ${t.title}`); if(t.verse) L.push("   Versículo: "+t.verse+(t.verseText?" — "+t.verseText:"")); TOPIC_FIELDS.forEach(([k,l])=>{ if(t[k]) L.push(`   ${l}: ${plainText(t[k])}`); }); (t.subs||[]).forEach((x,j)=>{ L.push(`   ${String.fromCharCode(97+j)}) ${x.text}`); [["obs","Observação"],["app","Aplicação"],["illus","Ilustração"]].forEach(([k,l])=>{ if(plainText(x[k]||"").trim()) L.push(`      ${l}: ${plainText(x[k])}`); }); }); if(t.notes) L.push("   Notas: "+plainText(t.notes)); L.push(""); });
  if(m.conclusion) L.push("CONCLUSÃO", plainText(m.conclusion), ""); if(m.appeal) L.push("APELO", plainText(m.appeal));
  return L.join("\n");
}
function pushVersion(m, force){
  m.versions = m.versions || [];
  const data = JSON.stringify({title:m.title,baseText:m.baseText,proposition:m.proposition,intro:m.intro,topics:m.topics,conclusion:m.conclusion,appeal:m.appeal});
  const last = m.versions[m.versions.length-1];
  if(!force && last && last.data===data) return;
  m.versions.push({at:Date.now(), data});
  while(m.versions.length > 12 || JSON.stringify(m).length > 200000 && m.versions.length > 1) m.versions.shift();
  save("msg", m.id);
}
function snapshotIfDue(m){ if(m.ex) return; const last = (m.versions||[]).slice(-1)[0]; if(!last || Date.now()-last.at > 10*60*1000) pushVersion(m); }
function versionsModal(m, after){
  const vs = (m.versions||[]).slice().reverse();
  modal(`<h2>Versões de “${esc(m.title)}”</h2><p class="muted small">Restaurar substitui o conteúdo atual. A versão atual é guardada antes.</p>${vs.length?vs.map((v,i)=>{ const d=JSON.parse(v.data); return `<div class="list-row"><div style="flex:1"><b>${new Date(v.at).toLocaleString("pt-BR")}</b><div class="muted small">${esc(d.title)} · ${d.topics.length} tópicos</div></div><button class="btn sm" data-r="${vs.length-1-i}">Restaurar</button></div>`; }).join(""):`<p class="muted">Nenhuma versão ainda.</p>`}<div class="acts"><button class="btn" data-close>Fechar</button></div>`, (md,close)=>{
    md.onclick = e=>{ const r = e.target.closest("[data-r]"); if(!r) return; pushVersion(m, true); const d = JSON.parse(m.versions[+r.dataset.r].data); Object.assign(m, d); save("msg",m.id); close(); after(); toast("Versão restaurada."); };
  });
}
function histModal(m, after){
  const evs = Object.values(S.events).filter(e=>e&&e.date).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,20);
  modal(`<h2>Registrar pregação</h2><div class="grid g2"><label class="f">Data<input class="in" type="date" id="hd" value="${todayISO()}"></label><label class="f">Local / igreja<input class="in" id="hp" placeholder="Ex.: Igreja Central, culto de domingo"></label></div>
  ${evs.length?`<p class="muted small">Ou escolha um compromisso da agenda:</p><select class="in" id="he"><option value="">—</option>${evs.map(e=>`<option value="${e.id}">${esc(e.date)} · ${esc(e.title)} · ${esc(e.place||"")}</option>`).join("")}</select>`:""}
  <div class="acts"><button class="btn" data-close>Cancelar</button><button class="btn pri" id="hok">Registrar</button></div>`, (md,close)=>{
    const sel = $("#he",md); if(sel) sel.onchange = ()=>{ const e = S.events[sel.value]; if(e){ $("#hd",md).value = e.date; $("#hp",md).value = [e.church,e.place].filter(Boolean).join(", "); } };
    $("#hok",md).onclick = ()=>{ m.history = m.history||[]; m.history.push({date:$("#hd",md).value, place:$("#hp",md).value, eventId:sel?sel.value:""}); m.status = "pregado"; save("msg",m.id); close(); after(); toast("Pregação registrada."); };
  });
}

/* ---------- IA: Florescer, assistentes, importação ---------- */
const SERMON_SCHEMA = `{"title":"","baseText":"referência bíblica, ex.: Jo 3:16-18","proposition":"","intro":"","topics":[{"title":"","verse":"referência","obs":"geral do tópico","app":"geral do tópico","illus":"","key":"","subs":[{"text":"subtópico curto","obs":"o que pertence a este subtópico","app":"aplicação deste subtópico"}]}],"conclusion":"","appeal":""}`;
function applySermon(m, d){
  if(d.title) m.title = d.title;
  ["baseText","proposition","intro","conclusion","appeal"].forEach(k=>{ if(d[k]) m[k] = String(d[k]); });
  if(Array.isArray(d.topics) && d.topics.length) m.topics = d.topics.map(t=>{ const tp = newTopic({title:t.title||"", verse:t.verse||"", obs:t.obs||"", app:t.app||"", illus:t.illus||"", key:t.key||"", notes:t.notes||""}); const sb = (Array.isArray(t.subs) ? t.subs : []).map(x=>typeof x==="string" ? {text:x} : (x||{})).filter(x=>String(x.text||"").trim()); if(sb.length) tp.subs = sb.map(x=>({id:uid("st"), text:String(x.text).trim(), obs:String(x.obs||""), app:String(x.app||""), illus:String(x.illus||"")})); return tp; });
  return m;
}
async function hydrateVerses(m){
  const ver = settings().ver;
  const r = Bible.parseRef(m.baseText); if(r && r.v1){ try{ m.baseText = Bible.refLabel(r); m.baseTextBody = await Bible.getText(r, ver); }catch(e){} }
  for(const t of m.topics){ const q = Bible.parseRef(t.verse); if(q && q.v1){ try{ t.verse = Bible.refLabel(q); t.verseText = await Bible.getText(q, ver); }catch(e){} } }
}
function florescerModal(){
  modal(`<h2>${ic("spark")} Florescer uma ideia</h2><p class="muted small">Escreva a semente: um versículo, uma frase, uma inquietação. A IA devolve um esboço inicial para você estudar, cortar e reescrever.</p>
  <label class="f">Sua ideia<textarea class="in" id="fi" rows="4" placeholder="Ex.: Pedro andando sobre as águas: o problema não era o vento, era para onde ele olhava."></textarea></label>
  <div class="grid g2" style="margin-top:10px">
    <label class="f">Público<select class="in" id="fp"><option>Igreja em geral</option><option>Jovens</option><option>Casais e famílias</option><option>Líderes</option><option>Célula / pequeno grupo</option><option>Evangelístico</option></select></label>
    <label class="f">Tom<select class="in" id="ft"><option>Expositivo</option><option>Pastoral e acolhedor</option><option>Confrontador</option><option>Avivalista</option><option>Didático</option></select></label>
    <label class="f">Tópicos<select class="in" id="fn"><option>3</option><option>4</option><option>2</option><option>5</option></select></label>
    <label class="f">Duração (min)<input class="in" id="fd" type="number" value="40"></label>
  </div>
  <div class="acts"><button class="btn" data-close>Cancelar</button><button class="btn gold" id="fok">${ic("spark")}Florescer</button></div>`, (md,close)=>{
    $("#fok",md).onclick = async ()=>{
      const idea = $("#fi",md).value.trim(); if(!idea) return toast("Escreva a ideia primeiro.", true);
      const btn = $("#fok",md); busyBtn(btn, true, "Florescendo…");
      try{
        const d = await ask(`Você é um assistente homilético para um pastor evangélico brasileiro. A partir da IDEIA abaixo, monte um esboço inicial de sermão, curto e fiel ao texto bíblico, em português do Brasil.
Público: ${$("#fp",md).value}. Tom: ${$("#ft",md).value}. Número de tópicos: ${$("#fn",md).value}. Duração: ${$("#fd",md).value} minutos.
Regras: o esboço é um ponto de partida para o pregador estudar; não escreva o sermão inteiro. Cada campo tem no máximo 2 frases. Use referências bíblicas reais no formato "Livro cap:vers" com abreviações brasileiras (Gn, Êx, Sl, Mt, Jo, Rm, 1Co...). Ilustrações devem ser simples e verossímeis, sem inventar fatos históricos. A frase-chave é curta e memorável.
Responda SOMENTE com JSON neste formato: ${SERMON_SCHEMA}
IDEIA: """${idea}"""`, {json:true, tier:"default"});
        const m = newMsg({duration:+$("#fd",md).value||40, tags:["florescer"]});
        applySermon(m, d); await hydrateVerses(m);
        m.topics[0] && (m.topics[0].notes = "Semente original: " + idea);
        S.msgs[m.id] = m; save("msg", m.id); close(); go("editor", m.id); toast("Esboço criado. Agora é com você.");
      }catch(e){ aiErr(e); busyBtn(btn,false); }
    };
  });
}
const ASSIST = {
  review:{label:"Revisão do sermão", p:`Revise este esboço de sermão como um professor de homilética experiente e respeitoso. Avalie, com notas de 0 a 10 e comentários objetivos: (1) fidelidade ao texto bíblico e contexto, (2) clareza da proposição, (3) unidade e progressão dos tópicos, (4) força das aplicações, (5) ilustrações, (6) introdução e conclusão, (7) adequação ao tempo previsto. Termine com as 3 mudanças de maior impacto. Seja direto, sem elogios vazios.`},
  illus:{label:"Ilustrações", p:`Para cada tópico deste esboço, sugira 2 ilustrações curtas (cotidiano brasileiro, ciência, história verificável ou experiência pastoral comum). Não invente fatos, datas ou citações atribuídas a pessoas reais. Indique em que momento do tópico usar.`},
  xref:{label:"Referências cruzadas", p:`Para o texto-base e para cada tópico deste esboço, liste de 3 a 5 referências bíblicas cruzadas relevantes (formato Livro cap:vers), com uma linha explicando a conexão. Use só referências que você tem certeza que existem e dizem isso.`},
  cell:{label:"Perguntas para célula", p:`Transforme esta mensagem em um roteiro de célula de 60 minutos: quebra-gelo, leitura, 6 perguntas de discussão (do texto para a vida), um desafio prático para a semana e um motivo de oração.`},
  reels:{label:"Ganchos para Reels", p:`A partir desta mensagem, proponha 5 cortes de vídeo vertical de 40 a 60 segundos para Instagram. Para cada um: gancho dos 3 primeiros segundos, ideia central, frase de encerramento e texto de capa (até 6 palavras). Linguagem pastoral, sem sensacionalismo, sem atacar pessoas ou outras religiões.`},
  summary:{label:"Resumo", p:`Escreva: (a) um resumo de 3 frases da mensagem, (b) uma legenda de Instagram de até 600 caracteres com chamada para comentar, (c) uma mensagem curta para grupo de WhatsApp da igreja convidando para ouvir/rever.`}
};
/* ---------- Enxugar para o púlpito (síntese por ideias) ----------
   Um pedido à IA por campo (introdução, observação de cada tópico e de cada subtópico), em texto simples, com limite de palavras.
   O app confere cada resposta antes de gravar: tamanho, referências bíblicas e rótulos. O que passa do limite é apertado numa segunda passada;
   o que não passa na conferência fica como estava e aparece no resumo final. */
const PULPIT_RULES = `Você vai ENXUGAR anotações de pregação para o pregador bater o olho no púlpito e lembrar. O método é a "síntese por ideias": o menor texto possível sem perder nenhuma ideia. O resultado tem cara de anotação, não de redação.

REGRAS
1. É um lembrete para quem escreveu o texto e já conhece a história, não um resumo para quem vai ler pela primeira vez. De cada cena, argumento ou aplicação fica só o GATILHO: as 2 a 5 palavras que fazem o pregador lembrar do resto. O detalhe que ele lembra sozinho ao ver o gatilho sai.
2. Nenhum ensino se perde: cada ideia do texto continua com o seu gatilho, na ordem original.
3. TODAS as referências bíblicas continuam, escritas do mesmo jeito ("1Sm 2:29", "Lv 7:31-34", "(16:22)"). Ficam também as palavras no original (kābēd, ḥesed, enkrateuomai…), números, idades e datas.
4. Use só as palavras do pregador. Não escreva frase sua, não acrescente ensino, não invente referência.
5. Saem: narração, explicação, apostos, "Repare que", "E o texto diz", conectivos, artigos, verbos de ligação, a segunda forma da mesma ideia e as orientações de palco que o pregador sabe de cor ("Responda só para Deus", "Vire para o irmão e diga", "Pode baixar"). Frases viram cadeias ligadas por " · " (ideias lado a lado) e " → " (causa, consequência, sequência). Use × ≠ = + e algarismos ("quatro vezes" vira "4×").
6. Rótulos: mantenha, na mesma ordem, todos os que existirem (Lá, Aqui, Problema, Princípio, Confirmação, Fecho) e todos os momentos de interação (📖 Leitura, 🙌 Amém, 🤝 Irmão, 🧠 Memória, 💭 Consciência, 🗣 Objeção, ✝️ Cristo, 📣 Declaração, 🎤 HISTÓRIA PESSOAL, [pausa]). Cada rótulo ocupa UMA linha. Não crie rótulo que o texto não tem.
7. Versículo citado por extenso: só o trecho-chave (até umas 8 palavras) entre aspas, em negrito, com "…" onde cortou, seguido da referência.
8. Lá e Aqui: uma linha cada, começando com "○ ", com 3 a 5 gatilhos. No máximo uma ou duas linhas "• " para a imagem mais forte da cena.
9. Problema: 2 a 6 palavras.
10. Princípio: a frase fica INTEIRA, pronta para ser dita, em rosa. A explicação que vem depois dela sai ou vira um gatilho.
11. Confirmação: UMA linha; cada referência seguida de 2 a 5 palavras que lembram o texto, separadas por " · ". Não copie o versículo.
12. Ficam inteiras, prontas para falar: as frases de impacto e declarações que o povo repete (linhas ">> " e a frase entre aspas do 🤝 Irmão) e as perguntas de Memória e de Consciência, com a resposta em negrito. Amém: uma linha curta terminando em "amém!". Pausas e silêncios viram "[pausa 3 s]" ou "[5 s]".
13. Parágrafo corrido de contexto (observação geral de um tópico) vira uma ou duas linhas.
14. Sem linha em branco dentro da observação de um tópico ou subtópico. Na introdução, linha em branco só entre os blocos.
15. Respeite o LIMITE de palavras dado na tarefa. Passar do limite é o erro mais comum: se passou, ainda há detalhe de cena ou explicação para cortar.

FORMATO (texto simples, uma linha por item; nada de HTML nem markdown além disto):
- "○ " no começo da linha = item de checklist (use para Lá: e Aqui:).
- "• " no começo da linha = tópico de lista.
- ">> " no começo da linha = frase de destaque (declaração que o povo repete).
- ==texto== = marca-texto amarelo (palavra de lembrança e rótulos: ==Problema==, ==Princípio==, ==Confirmação==, ==🧠 Memória==, ==💭 Consciência==, ==🙌 Amém==).
- !!texto!! = marca-texto rosa (só o Princípio e frases-chave).
- **texto** = negrito.
No texto de entrada, ==…==, !!…!! e **…** mostram o que o pregador já tinha grifado: preserve esses grifos quando o trecho continuar.

EXEMPLO 1 (observação de um subtópico: 201 palavras viram 80)
Entrada:
“...para tu e eles vos engordardes das melhores de todas as ofertas...” (1Sm 2:29)
○ A lei era clara: o sacerdote recebia o **peito** e a **coxa direita** (Lv 7:31-34), ==mas toda a gordura era do Senhor e queimava primeiro no altar== (Lv 3:16).
• 1Sm 2:13-16
• Os filhos de Eli mandavam ==enfiar um garfo na panela== ➔ Carne crua com a gordura antes de ela subir a Deus
• Para o ==israelita que estava ali com a sua oferta==, era ver o **sacerdote roubar a parte de Deus na frente dele**.
• E Deus não acusa só os filhos. Ele diz “**tu e eles**”. ==O pai comia junto.==
○ Aqui: A gordura do altar, hoje, é **tudo o que era de Deus e virou consumo nosso**:
• O **tempo** de Deus que virou tela, a **força** de Deus que virou **cansaço** de madrugada mal dormida, ==o ministério que virou conforto pessoal.==
==Problema==: **Homens que vivem perto do altar e alimentam o próprio apetite com o que pertence a Deus**.
==Princípio==: !!Deus não divide a glória com o nosso apetite. Ele honra quem o honra!! (1Sm 2:30).
==Memória==: Segundo Lv 3:16, qual era a parte de Deus no sacrifício? A gordura! E quem estava comendo? Tu e eles!

Saída:
**“…tu e eles vos engordardes…”** (1Sm 2:29)
○ Lá: peito + coxa (Lv 7:31-34) · ==gordura = do Senhor== (Lv 3:16)
• ==Garfo na panela== → crua, antes de Deus (1Sm 2:13-16)
• Israelita vê o roubo
• “Tu e eles” → ==o pai comia junto==
○ Aqui: tempo → tela · força → cansaço · ==ministério → conforto==
==Problema==: apetite com o que é de Deus
==Princípio==: !!Deus não divide a glória com o nosso apetite. Ele honra quem o honra!! (1Sm 2:30)
==🧠 Memória==: Parte de Deus? **A gordura!** Quem comia? **Tu e eles!**

EXEMPLO 2 (observação geral de um tópico, contexto corrido: 91 palavras viram 26)
Entrada:
Comece pelo cenário. Neemias era copeiro do rei Artaxerxes, em Susã, a mais de mil quilômetros de Jerusalém. Tinha cargo, salário e segurança. Nenhum judeu do exílio estava tão bem colocado. **Neemias não precisava voltar. Voltou porque o muro caído doía nele.**

Ne 1:3-4: “Os restantes... estão em grande miséria e desprezo; os muros de Jerusalém estão derribados...” Quando ouviu, ele se assentou, chorou e lamentou por alguns dias.

Ne 2:17: meses depois, diante das ruínas, ele diz ao povo: “Vinde, pois, reedifiquemos os muros de Jerusalém.” O choro virou convocação.

Saída:
**Neemias**: copeiro de Artaxerxes · Susã · cargo e segurança → ==voltou porque o muro caído doía nele==
Ne 1:3-4 chorou e lamentou · Ne 2:17 **o choro virou convocação**

EXEMPLO 3 (subtópico com rótulos sem grifo e momentos de interação: 267 palavras viram 104)
Entrada:
“Os carregadores, que por si mesmos tomavam as cargas, cada um com uma das mãos fazia a obra e com a outra segurava a arma.” (Ne 4:17)

Lá: Sambalate e Tobias começam zombando do muro e dizem que até uma raposa o derrubaria (4:1-3). Quando a zombaria não para a obra, eles se juntam a outros povos e combinam atacar Jerusalém de surpresa (4:8). Neemias não escolhe entre orar e vigiar. O texto diz: “nós oramos ao nosso Deus e... pusemos guarda contra eles, de dia e de noite” (4:9). A partir daquele dia, metade dos homens trabalhava e a outra metade segurava lanças, escudos e arcos, e quem carregava peso fazia o serviço com uma mão só. [Pausa 3 s]

Aqui: O homem de hoje quer construir a casa sem vigiar a porta. Ele trabalha, provê, paga a escola e a prestação, mas não ora com os filhos nem sabe o que entra pela tela do quarto deles à noite.

Problema: Homens que constroem muito e guardam pouco.

Princípio: Quem só constrói perde para o inimigo; quem só vigia não termina o muro.

Confirmação: Mt 26:41: “Vigiai e orai, para que não entreis em tentação; o espírito, na verdade, está pronto, mas a carne é fraca.” 1Pe 5:8: “Sede sóbrios e vigilantes. O diabo, vosso adversário, anda em derredor, como leão que ruge procurando alguém para devorar.”

Amém: Se está escrito em Ne 6:15 que o muro ficou pronto em cinquenta e dois dias, a igreja pode dizer amém.

Consciência: Qual porta da sua casa está sem guarda hoje? Responda só para Deus. [Silêncio 5 s]

Saída:
**“…com uma das mãos fazia a obra e com a outra segurava a arma”** (Ne 4:17)
○ Lá: zombaria, raposa (4:1-3) → ataque de surpresa (4:8) · “**oramos e pusemos guarda**” (4:9) · metade obra, metade lança [pausa 3 s]
○ Aqui: ==constrói a casa, não vigia a porta== · não ora com os filhos · tela do quarto
==Problema==: constrói muito, guarda pouco
==Princípio==: !!Quem só constrói perde para o inimigo; quem só vigia não termina o muro.!!
==Confirmação==: Mt 26:41 vigiai e orai · 1Pe 5:8 sóbrios e vigilantes
==🙌 Amém==: muro pronto em 52 dias (Ne 6:15): **amém!**
==💭 Consciência==: **Qual porta da sua casa está sem guarda hoje?** [5 s]

EXEMPLO 4 (introdução, com os grifos que o pregador já tinha: 239 palavras viram 91)
Entrada:
💭 **Pergunta de cena**: Quem aqui já começou uma reforma em casa e parou no meio? Levante a mão. Pode baixar. E quem ainda tem, até hoje, um cômodo sem terminar? Pois é. Esta noite é sobre terminar o que ficou pela metade.

==Eu quero mostrar duas cidades:==
• A **primeira** tem muro, portas e vigia. Os filhos dormem em paz, os velhos sentam na praça, e o inimigo passa longe, porque sabe que ali alguém guarda.
• A **segunda** tem casas bonitas e gente trabalhadora, mas o muro está caído há mais de cem anos. Qualquer um entra, qualquer coisa sai, e ninguém mais estranha, porque todo mundo nasceu vendo o muro no chão.
- A diferença entre as duas não é o dinheiro nem o tamanho. É um homem que decidiu reconstruir.

**HISTÓRIA PESSOAL**

📖 **LEITURA**: Ne 2:17-18. Repare que Neemias não diz “vão reconstruir”. Ele diz “reedifiquemos”. Ele se coloca dentro da obra, com a mão na pedra.

🙌 **AMÉM**: Deus ainda levanta homens que reconstroem o que caiu, diga AMÉM!
>> **Muro caído não é destino; é convocação.**
🤝 **Irmão**: Vire para o homem do seu lado e diga: “**Deus te chamou para reconstruir, não para lamentar.**”

**Três avisos antes de começar, para ninguém sair daqui ferido.** Primeiro: isto não é sobre culpa; é sobre ==responsabilidade==. Segundo: ninguém reconstrói sozinho; Neemias dividiu o muro por famílias, cada uma diante da sua casa. Terceiro: ==a obra é de Deus, mas a colher é sua.==

Saída:
💭 **Reforma parada no meio?** → cômodo sem terminar? Esta noite é sobre **terminar**.

==Duas cidades:==
• **1ª**: muro, portas, vigia · filhos em paz · inimigo longe
• **2ª**: casas bonitas · muro caído há 100+ anos · ninguém estranha
Diferença: **um homem que decidiu reconstruir**

🎤 **HISTÓRIA PESSOAL**

📖 **LEITURA** Ne 2:17-18: não “vão”, mas “**reedifiquemos**” → dentro da obra

🙌 **AMÉM**: Deus ainda levanta homens que reconstroem o que caiu!
>> **Muro caído não é destino; é convocação.**
🤝 **IRMÃO**: “**Deus te chamou para reconstruir, não para lamentar.**”

**3 avisos:** ==responsabilidade==, não culpa · ninguém reconstrói sozinho (famílias) · ==obra de Deus, colher sua==`;

/* HTML do editor → texto com marcas (==amarelo==, !!rosa!!, **negrito**) */
function pulpitMarks(html){
  if(!html) return "";
  const doc = new DOMParser().parseFromString(`<div id="r">${Rich.toHTML(html)}</div>`, "text/html");
  const bg = el => (el.getAttribute && (el.getAttribute("style")||"")).toLowerCase();
  const isBold = el => /^(B|STRONG)$/.test(el.tagName) || /font-weight:\s*(bold|[6-9]00)/.test(bg(el));
  const out = [];
  let line = "";
  const flush = (blank) => { if(line.trim()) out.push(line.replace(/\s+/g," ").trim()); else if(blank && out.length && out[out.length-1]!=="") out.push(""); line = ""; };
  (function walk(n, pre){
    n.childNodes.forEach(c=>{
      if(c.nodeType===3){ line += c.nodeValue.replace(/ /g," "); return; }
      if(c.nodeType!==1) return;
      const t = c.tagName;
      if(t==="BR"){ flush(true); return; }
      if(t==="LI"){ flush(); line = "• "; walk(c); flush(); return; }
      if(/^(DIV|P|H3|H4|BLOCKQUOTE|UL|OL)$/.test(t)){
        flush();
        if(c.classList.contains("ck")) line = "○ ";
        if(c.classList.contains("pj")) line = ">> ";
        walk(c); flush(); return;
      }
      const st = bg(c);
      let a = "", z = "";
      if(/background(-color)?:\s*rgb\(255,\s*229,\s*0\)|#ffe500/.test(st)){ a = "=="; z = "=="; }
      else if(/background(-color)?:\s*rgb\(255,\s*156,\s*198\)/.test(st)){ a = "!!"; z = "!!"; }
      else if(isBold(c)){ a = "**"; z = "**"; }
      const before = line; line = "";
      walk(c);
      const inner = line; line = before;
      line += inner.trim() ? a + inner + z : inner;
    });
  })(doc.getElementById("r"));
  flush();
  return out.join("\n").replace(/\*\*\s*\*\*/g,"").replace(/(==|!!)\*\*(.+?)\*\*\1/g,"$1$2$1").replace(/\n{3,}/g,"\n\n").trim();
}

/* texto com marcas → HTML do editor (com referências em hiperlink) */
function pulpitHTML(text){
  const inl = s => esc(s)
    .replace(/==(.+?)==/g,'<b style="background-color: rgb(255, 229, 0)">$1</b>')
    .replace(/!!(.+?)!!/g,'<b style="background-color: rgb(255, 156, 198)">$1</b>')
    .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
  const L = String(text||"").replace(/\r/g,"").split("\n");
  let h = "", ul = false;
  const close = () => { if(ul){ h += "</ul>"; ul = false; } };
  L.forEach(raw=>{
    const l = raw.trim();
    if(!l){ close(); h += "<div><br></div>"; return; }
    if(/^[•\-*]\s+/.test(l)){ if(!ul){ h += "<ul>"; ul = true; } h += `<li>${inl(l.replace(/^[•\-*]\s+/,""))}</li>`; return; }
    close();
    if(/^○\s*/.test(l)) h += `<div class="ck">${inl(l.replace(/^○\s*/,""))}</div>`;
    else if(/^>>\s*/.test(l)) h += `<div class="pj"><b>${inl(l.replace(/^>>\s*/,""))}</b></div>`;
    else h += `<div>${inl(l)}</div>`;
  });
  close();
  h = h.replace(/^(<div><br><\/div>)+|(<div><br><\/div>)+$/g,"");
  return Rich.linkify(Rich.sanitize(h));
}

/* ----- medidas e conferência ----- */
const PULPIT_LABELS = ["Lá","Aqui","Problema","Princípio","Confirmação","Fecho","Leitura","Amém","Irmão","Memória","Consciência","Objeção","Cristo","Declaração"];
const PULPIT_STOP = ["rate_limited","not_granted","sampling_disabled","not_declared","capability_disabled","capability_removed","session_expired","no_ai"];
const PULPIT_NORETRY = ["refused","empty_completion","truncated","invalid_request","prompt_too_large","transform_error","queue_overflow"];
const pulpitBare = s => String(s||"").replace(/==|!!|\*\*/g,"").replace(/^[ \t]*(○|•|>>|[-➔→])[ \t]*/gm,"");
const pulpitFlat = h => plainText(h||"").replace(/\s+/g," ").trim();
/* palavras como uma pessoa conta: "1Sm 2:29" são duas; "·" e "→" não contam */
const pulpitWords = s => pulpitBare(s).split(/\s+/).filter(t=>/[\p{L}\p{N}]/u.test(t)).length;
/* forma do texto: já está em palavras de lembrança (cadeias com · → × ≠, linhas curtas, sem parágrafo corrido)? */
function pulpitShape(marks){
  const lines = pulpitBare(marks).split("\n").filter(l=>l.trim()), w = pulpitWords(marks);
  if(!w || !lines.length) return {w:0, lean:true};
  const conn = (pulpitBare(marks).match(/[·→➔×≠]|\s[=+]\s/g)||[]).length * 100 / w, wpl = w / lines.length;
  let prose = 0; lines.forEach(l=>{ const n = pulpitWords(l); if(n >= 26 && l.search(/[·→➔×≠]|\s[=+]\s/) < 0) prose += n; });
  return {w, lean: prose < 45 && ((conn >= 3 && wpl <= 18) || wpl <= 9)};
}
const pulpitLean = marks => pulpitShape(marks).lean;
/* limite de palavras para a versão enxuta de um texto por extenso */
const pulpitBudget = w => Math.max(10, Math.round(w * (w < 60 ? .5 : w >= 160 ? .32 : .5 - (w - 60) * .0018)));   // 50% nos textos curtos, descendo até 32% nos longos (a IA costuma passar um pouco do limite)
function pulpitRefs(html){
  const d = new DOMParser().parseFromString(`<div>${Rich.linkify(Rich.toHTML(html||""))}</div>`, "text/html");
  return [...new Set([...d.querySelectorAll("a.bref")].map(a=>a.dataset.ref || a.textContent))];
}
const pulpitRefKey = r => String(r).toLowerCase().replace(/[–—]/g,"-").replace(/\s+/g,"");
/* referências do original que não aparecem na versão enxuta (aceita a forma curta "16:22" quando o livro já foi dito) */
function pulpitMissingRefs(inRefs, outHtml){
  const out = new Set(pulpitRefs(outHtml).map(pulpitRefKey)), txt = Rich.plain(outHtml).replace(/[–—]/g,"-"), flat = pulpitRefKey(txt);
  return inRefs.filter(r=>{ if(out.has(pulpitRefKey(r))) return false; const start = String(r).replace(/[–—]/g,"-").split(" ").pop().split("-")[0]; return !(start.includes(":") ? txt.includes(start) : flat.includes(pulpitRefKey(r))); });
}
function pulpitLabelsIn(marks){
  const t = pulpitBare(marks), found = PULPIT_LABELS.filter(l=>new RegExp(`(^|\\n)[^\\p{L}\\n]{0,8}${l}(?![\\p{L}])[^\\n:]{0,24}:`, "iu").test(t));
  if(/hist[oó]ria pessoal/i.test(t)) found.push("História pessoal");
  return found;
}
const pulpitHasLabel = (marks, l) => l==="História pessoal" ? /hist[oó]ria pessoal/i.test(marks) : new RegExp(`(^|[^\\p{L}])${l}(?![\\p{L}])`, "iu").test(pulpitBare(marks));
/* tira o que a IA às vezes põe em volta da resposta */
function pulpitClean(t){
  t = String(t||"").replace(/\r/g,"").trim();
  t = t.replace(/^```[a-z]*[ \t]*\n?/i,"").replace(/\n?```$/,"").trim();
  t = t.replace(/^<<<[ \t]*TEXTO[ \t]*\n?/i,"").replace(/\n?TEXTO[ \t]*>>>$/i,"").trim();
  t = t.replace(/^(sa[ií]da|texto enxuto|texto apertado|vers[aã]o enxuta|resultado)[^\n:]{0,24}:[ \t]*\n/i,"").trim();
  return t;
}
/* divide um texto muito longo em partes, sempre em fim de linha */
function pulpitSplit(marks, max){
  const parts = []; let cur = [], n = 0;
  marks.split("\n").forEach(l=>{ const w = pulpitWords(l); if(n && n + w > max){ parts.push(cur.join("\n").trim()); cur = []; n = 0; } cur.push(l); n += w; });
  if(cur.join("").trim()) parts.push(cur.join("\n").trim());
  return parts.filter(Boolean);
}
/* pedido 1: texto por extenso → palavras de lembrança, com limite */
const PULPIT_STUDY = `ESTA TAREFA É DIFERENTE: o texto abaixo é o ESTUDO COMPLETO deste trecho da pregação (pode ter várias páginas). Ele continua guardado ao lado do esqueleto, e o pregador abre o estudo no púlpito quando quiser o detalhe. Por isso, aqui as regras 2 e 3 mudam: o esqueleto NÃO carrega tudo, só o fio da exposição.
- Siga a ordem do estudo: o que o texto diz, a cena de lá, a ponte para hoje, o problema, o princípio, a aplicação, a confirmação e o fecho; cada um só entra se o estudo trouxer.
- Se o estudo usa nomes longos para essas partes ("A mente de quem estava lá", "A mente de quem está aqui", "O problema", "O princípio", "A aplicação", "A confirmação", "O fecho do tópico"), escreva os rótulos curtos Lá, Aqui, Problema, Princípio, Aplicação, Confirmação e Fecho. Se o estudo não está dividido assim, não invente rótulo: faça de 3 a 7 linhas "• " com os gatilhos.
- Referências bíblicas: no máximo 6 (a do texto exposto e as que confirmam o princípio), escritas como no estudo; as demais ficam no estudo.
- Os momentos de interação que o estudo tiver (🙌 Amém, 🧠 Memória, 💭 Consciência, 🤝 Irmão, 📣 Declaração…) continuam, uma linha cada.
- Explicação, dado histórico, palavra no original e citação longa ficam no estudo: no esqueleto entra só o gatilho que faz lembrar.
`;
const pulpitPrompt = (m, ctx, text, limit, fb, study) => `${PULPIT_RULES}

TAREFA
Sermão: “${m.title}”${m.baseText?` (${m.baseText})`:""}. Campo: ${ctx}.
LIMITE: o texto abaixo tem ${pulpitWords(text)} palavras; a versão enxuta deve ter no máximo ${limit} palavras.
${study?PULPIT_STUDY:""}${fb||""}${study?"Monte o esqueleto do":"Enxugue o"} texto que está entre as linhas <<<TEXTO e TEXTO>>>, seguindo as regras e o formato dos exemplos. Responda SOMENTE com o texto enxuto, sem comentário antes nem depois.
<<<TEXTO
${text}
TEXTO>>>`;
/* pedido 2: texto que já está em palavras de lembrança, mas passou do limite → apertar */
const pulpitTighten = (m, ctx, text, limit) => `${PULPIT_RULES}

TAREFA
Sermão: “${m.title}”${m.baseText?` (${m.baseText})`:""}. Campo: ${ctx}.
O texto entre as linhas <<<TEXTO e TEXTO>>> JÁ está em palavras de lembrança, mas ainda está longo para o púlpito: tem ${pulpitWords(text)} palavras e o LIMITE é ${limit} palavras.
Aperte: em cada linha fique só com os gatilhos mais fortes. Corte detalhe de cena, citação além do trecho-chave, explicação depois do Princípio e orientação de palco; junte linhas "• " que dizem a mesma cena; reduza a Confirmação a uma linha de "referência + 2 a 5 palavras".
Mantenha todas as linhas de rótulo e de interação, todas as referências bíblicas, os grifos, o Princípio inteiro, as declarações que o povo repete e as perguntas de Memória e de Consciência.
Responda SOMENTE com o texto apertado, no mesmo formato, sem comentário antes nem depois.
<<<TEXTO
${text}
TEXTO>>>`;
async function pulpitAsk(prompt){
  if(!Caps.ai) throw {code:"no_ai"};
  const r = await Caps.ai(prompt, {});
  return {text: pulpitClean(r && r.text), truncated: !!(r && r.truncated)};
}
/* enxuga UM campo. job.mode "full": texto por extenso (pede, confere, aperta se passou do limite);
   job.mode "tight": o campo já estava enxuto e o pregador pediu para apertar mais. Resultado em job.st / job.out */
async function pulpitField(job, m){
  const tight = job.mode==="tight", limit = tight ? Math.round(job.w * .72) : job.cap ? Math.min(pulpitBudget(job.w), job.cap) : pulpitBudget(job.w);
  const one = async (text, squeeze, lim, fb) => {
    const r = await pulpitAsk(squeeze ? pulpitTighten(m, job.label, text, lim) : pulpitPrompt(m, job.label, text, lim, fb, job.study));
    if(!r.truncated) return r.text;
    // resposta cortada no meio: divide em dois e pede de novo
    const halves = pulpitSplit(text, Math.max(60, Math.ceil(pulpitWords(text)/2)));
    if(halves.length < 2) throw {code:"truncated"};
    const hs = [];
    for(const h of halves){ const hl = Math.max(8, Math.round(lim * pulpitWords(h) / Math.max(1, pulpitWords(text)))); const x = await pulpitAsk(squeeze ? pulpitTighten(m, job.label, h, hl) : pulpitPrompt(m, job.label, h, hl, fb, job.study)); if(x.truncated) throw {code:"truncated"}; hs.push(x.text); }
    return hs.join("\n");
  };
  const first = async fb => {   // texto muito longo vai em partes
    if(job.w <= (job.study ? 2600 : 650)) return one(job.marks, false, limit, fb);
    const outs = []; for(const p of pulpitSplit(job.marks, job.study ? 1800 : 420)) outs.push(await one(p, false, job.study ? Math.max(30, Math.round(limit * pulpitWords(p) / job.w)) : pulpitBudget(pulpitWords(p)), fb));
    return outs.join("\n");
  };
  const check = out => {
    const wOut = pulpitWords(out), html = wOut ? pulpitHTML(out) : "", ratio = wOut / job.w;
    const c = {out, html, wOut, ratio, missing: wOut ? pulpitMissingRefs(job.refs, html) : job.refs, lm: job.labels.filter(l=>!pulpitHasLabel(out, l))};
    c.short = !wOut || (job.study ? wOut < Math.min(14, job.w) : (job.w >= 60 && ratio < (tight ? .4 : .08)));
    c.valid = (job.study || !c.lm.length) && !c.short && wOut < job.w;            // pode ser gravado
    c.over = wOut > limit * 1.1;                                   // passou do limite
    return c;
  };
  const feedback = c => `ATENÇÃO: uma primeira versão deste mesmo texto foi recusada. Corrija nesta: ${[
    c.wOut >= job.w ? "o texto voltou do mesmo tamanho; ele precisa virar cadeias de gatilhos" : "",
    c.short ? "ficou curta demais e perdeu ideias; devolva um gatilho para cada ideia do original" : "",
    c.lm.length ? `faltaram os rótulos ${c.lm.join(", ")}` : ""].filter(Boolean).join("; ")}.\n`;
  const cands = []; let err = null;
  const attempt = async fn => { try{ const c = check(await fn()); cands.push(c); return c; }catch(e){ if(PULPIT_STOP.includes(e && e.code)) throw e; err = e; return null; } };
  if(tight){
    await attempt(()=>one(job.marks, true, limit));
  } else {
    let c = await attempt(()=>first(""));
    if(!c && !PULPIT_NORETRY.includes(err && err.code)) c = await attempt(()=>first(""));        // falha passageira: uma nova tentativa
    else if(c && (!c.valid || (job.study && c.lm.length))) c = await attempt(()=>first(feedback(c)));                               // perdeu rótulo, cortou demais ou não encurtou
    if(c && c.valid && c.over) await attempt(()=>one(c.out, true, limit));                          // certo, mas longo: aperta
  }
  const ok = cands.filter(c=>c.valid).sort((a,b)=>(a.lm.length - b.lm.length) || (a.wOut - b.wOut))[0];
  if(!ok){
    if(!cands.length){ job.st = "erro"; job.err = (err && err.code) || "upstream_error"; return; }
    const b = cands[cands.length-1];
    job.st = "igual"; job.why = b.lm.length ? `a IA perdeu ${b.lm.length>1?"os rótulos":"o rótulo"} ${b.lm.join(", ")}` : b.short ? "a IA cortou ideias demais" : "a IA não conseguiu encurtar";
    return;
  }
  if(ok.ratio >= (tight ? .96 : .85)){ job.st = tight ? "ja" : "igual"; job.why = "a IA não conseguiu encurtar"; return; }
  // referência que a IA deixou cair volta numa linha no fim: nenhuma se perde
  if(ok.missing.length && !job.study){ ok.out += `\nRef.: ${ok.missing.join(" · ")}`; ok.html = pulpitHTML(ok.out); ok.wOut = pulpitWords(ok.out); }
  job.st = "ok"; job.out = ok.html; job.wOut = ok.wOut;
}

let PULPIT_BUSY = false;
async function pulpitTrim(m, btn, after, again){
  if(PULPIT_BUSY) return toast("Já estou enxugando um sermão. Aguarde terminar.");
  if(!Caps.ai) return toast("A IA só funciona com o PresenterPro aberto no Claude.", true);
  // campos: introdução + observação de cada tópico e de cada subtópico
  const jobs = [];
  const add = (label, sel, get, set, skey) => {
    const html0 = get() || ""; if(!plainText(html0).trim()) return;
    const marks = pulpitMarks(html0), sh = pulpitShape(marks), w = sh.w;
    jobs.push({label, sel, get, set, skey, html0, marks, w, mode:"full", st: w < 30 ? "curto" : sh.lean ? "ja" : "todo"});
  };
  add("Introdução", `[data-rich][data-k="intro"]`, ()=>m.intro, v=>{ m.intro = v; }, "intro");
  m.topics.forEach((t,i)=>{
    add(`Tópico ${i+1} · observação${(t.subs||[]).length?" geral":""}`, `[data-rich][data-k="obs"][data-t="${i}"]:not([data-s])`, ()=>t.obs, v=>{ t.obs = v; }, "t:"+t.id);
    (t.subs||[]).forEach((s,j)=>add(`Subtópico ${i+1}.${j+1}`, `[data-rich][data-k="obs"][data-t="${i}"][data-s="${j}"]`, ()=>s.obs, v=>{ s.obs = v; }, s.id ? "s:"+s.id : ""));
  });
  if(!jobs.length) return toast("Não há anotações para enxugar.", true);
  let todo = jobs.filter(j=>j.st==="todo");
  if(todo.length){
    if(!again && !(await confirmBox(`Enxugar ${todo.length===1?"1 campo":todo.length+" campos"} deste sermão para o púlpito? A introdução e as observações dos tópicos e subtópicos viram palavras de lembrança, com referências, grifos e momentos de interação. Leva cerca de 1 a 2 minutos e você pode continuar usando o app. A versão atual fica guardada em Versões.`, "Enxugar"))) return;
  } else {
    // tudo já está em palavras de lembrança: o botão oferece apertar mais, em vez de não fazer nada
    todo = jobs.filter(j=>j.st==="ja" && j.w >= 40);
    if(!todo.length) return toast("Este sermão já está enxuto para o púlpito: não há o que cortar na introdução nem nas observações.");
    const tot = todo.reduce((a,j)=>a+j.w, 0);
    if(!(await confirmBox(`Este sermão já está enxuto: a introdução e as observações já estão em palavras de lembrança (${tot} palavras). Quer apertar ainda mais? Corto cerca de um quarto de cada campo e mantenho rótulos, referências, o Princípio inteiro e os momentos de interação. A versão atual fica guardada em Versões e dá para desfazer.`, "Apertar mais", "Deixar como está"))) return;
    todo.forEach(j=>{ j.mode = "tight"; j.st = "todo"; });
  }
  if(PULPIT_BUSY) return;
  PULPIT_BUSY = true;
  pushVersion(m, true);
  const snap = m.versions[m.versions.length-1].data;
  todo.forEach(j=>{ j.refs = pulpitRefs(j.html0); j.labels = pulpitLabelsIn(j.marks); });
  const bar = document.createElement("div"); bar.className = "toast"; bar.id = "pulpitBar"; $("#toasts").appendChild(bar);
  let next = 0, done = 0, stop = "";
  const show = () => { bar.innerHTML = `<span class="spin"></span> Enxugando para o púlpito… ${Math.min(done+1, todo.length)} de ${todo.length}`; const b = $('[data-a="pulpit"]'); if(b){ b.disabled = true; } };
  show();
  const worker = async () => {
    while(!stop && next < todo.length){
      const job = todo[next++];
      try{ await pulpitField(job, m); }
      catch(e){ job.st = "erro"; job.err = (e && e.code) || "upstream_error"; if(PULPIT_STOP.includes(job.err)) stop = job.err; console.warn("pulpit", job.label, e); }
      if(job.st==="ok"){
        if(pulpitFlat(job.get()) !== pulpitFlat(job.html0)){ job.st = "mudou"; }   // o pregador mexeu no campo enquanto a IA trabalhava: não sobrescreve
        else { if(job.mode==="full" && job.skey && !studyHas(m.id, job.skey)) studySet(m.id, job.skey, job.html0);   // o texto longo de antes fica guardado como o Estudo deste trecho
          job.set(job.out); save("msg", m.id); const el = UI.view==="editor" && UI.cur===m.id ? $(job.sel) : null; if(el && document.activeElement!==el){ try{ el.innerHTML = Rich.edit(job.out); }catch(_){ } } }
      }
      done++; if(!stop && done < todo.length) show();
    }
  };
  try{ await Promise.all([worker(), worker()]); }
  finally{ PULPIT_BUSY = false; bar.remove(); }
  todo.forEach(j=>{ if(j.st==="todo") j.st = "pend"; });
  const here = UI.view==="editor" && UI.cur===m.id;
  if(here && after) after();
  if(window.Present && Present.isLive && Present.isLive()){ const n = todo.filter(j=>j.st==="ok").length; toast(n ? `Sermão enxuto para o púlpito (${n} de ${todo.length} campos). A versão anterior está em Versões.` : "Não consegui enxugar agora. Tente de novo depois da pregação.", !n); return; }
  pulpitReport(m, jobs, snap, stop, ()=>{ if(UI.view==="editor" && UI.cur===m.id && after) after(); });
}
/* resumo do que aconteceu, campo por campo, com Desfazer */
function pulpitReport(m, jobs, snap, stop, after, opt={}){
  const ok = jobs.filter(j=>j.st==="ok"), bad = jobs.filter(j=>["erro","igual","pend","mudou"].includes(j.st));
  const wB = ok.reduce((a,j)=>a+j.w, 0), wA = ok.reduce((a,j)=>a+j.wOut, 0);
  const errTxt = c => c==="rate_limited" ? "o Claude pediu uma pausa" : c==="truncated" ? "a resposta veio cortada" : c==="refused" ? "a IA recusou este trecho" : c==="session_expired" ? "a sessão no Claude expirou" : PULPIT_STOP.includes(c) ? "a IA não está liberada nesta página" : "a IA não respondeu";
  const txt = j => j.st==="ok" ? `<b>${j.w} → ${j.wOut} palavras</b>` : j.st==="ja" ? "já estava enxuto" : j.st==="curto" ? "curto, não precisou" : j.st==="igual" ? `ficou como estava: ${esc(j.why)}` : j.st==="mudou" ? "ficou como estava: você editou durante o processo" : j.st==="pend" ? "não chegou a ser feito" : `ficou como estava: ${errTxt(j.err)}`;
  const stopMsg = stop==="rate_limited" ? "O Claude pediu uma pausa (muitos pedidos seguidos ou limite de uso). Espere alguns minutos e toque em “Tentar de novo”: só o que faltou é refeito."
    : stop==="session_expired" ? "Sua sessão no Claude expirou. Entre de novo na conta e toque em “Tentar de novo”."
    : stop ? "A IA não está liberada nesta página. Abra o PresenterPro no Claude e permita o uso da IA." : "";
  modal(`<div class="eyebrow">${esc(opt.title||"Enxugar para o púlpito")}</div>
    <h2 style="margin:2px 0 6px">${ok.length ? `${wB} → ${wA} palavras` : "Nada foi alterado"}</h2>
    <p class="muted small" style="margin:0 0 10px">${ok.length ? `${ok.length===1?"1 campo enxugado":ok.length+" campos enxugados"} (${Math.round((1-wA/Math.max(1,wB))*100)}% a menos). ${opt.title ? "O estudo completo não mudou; títulos, frases-chave, aplicações, ilustrações e notas privadas não foram tocados." : "Títulos, frases-chave, aplicações, ilustrações, notas privadas, conclusão e slides não foram tocados. O texto de antes ficou guardado em Estudo completo."}` : "Nenhum campo pôde ser enxugado desta vez."}${bad.length ? ` <b style="color:var(--vermelho, #C0392B)">${bad.length===1?"1 campo ficou":bad.length+" campos ficaram"} como estava${bad.length===1?"":"m"}.</b>` : ""}</p>
    ${stopMsg ? `<p class="small" style="margin:0 0 10px"><b>${esc(stopMsg)}</b></p>` : ""}
    <div style="max-height:46vh;overflow:auto;border-top:1px solid var(--line, #ddd)">${jobs.map(j=>`<div class="list-row small" style="gap:10px"><span style="flex:0 0 42%;min-width:0;font-weight:600">${esc(j.label)}</span><span class="${j.st==="ok"?"":"muted"}" style="flex:1;min-width:0">${txt(j)}</span></div>`).join("")}</div>
    <div class="acts">${ok.length ? `<button class="btn" type="button" id="plUndo">Desfazer</button>` : ""}${bad.length ? `<button class="btn" type="button" id="plAgain">Tentar de novo</button>` : ""}<button class="btn pri" data-close>${ok.length ? "Ficou bom" : "Fechar"}</button></div>`, (md, close)=>{
    const u = $("#plUndo", md); if(u) u.onclick = ()=>{ Object.assign(m, JSON.parse(snap)); save("msg", m.id); close(); after && after(); toast("Desfeito: o sermão voltou a como estava."); };
    const a = $("#plAgain", md); if(a) a.onclick = ()=>{ close(); opt.again ? opt.again() : pulpitTrim(m, null, after, true); };
  });
}

async function runAssist(kind, m, btn){
  const a = ASSIST[kind]; const out = $("#aiOut"), txt = $("#aiText");
  out.hidden = false; txt.textContent = "Pensando…"; busyBtn(btn, true, "…");
  try{
    await ask(`${a.p}\n\nResponda em português do Brasil, em texto simples com títulos curtos (sem markdown pesado).\n\nESBOÇO:\n${outlineText(m)}\nDuração prevista: ${m.duration} min.`, {onText:({text})=>{ txt.textContent = text; }});
  }catch(e){ txt.textContent = ""; out.hidden = true; aiErr(e); }
  busyBtn(btn, false);
}
function importModal(){
  modal(`<h2>${ic("upl")} Importar esboço</h2><p class="muted small">Fotos do esboço em papel (até 5), PDF, Word (.docx), PowerPoint (.pptx), TXT, Markdown, RTF ou HTML. A IA organiza em tópicos sem inventar conteúdo. <b>Importar como estudo</b> guarda o texto completo (no Word, tópicos em Título 1 e subtópicos em Título 2) e gera o esqueleto enxuto no mesmo passo.</p>
  <input type="file" id="imf" class="in" multiple accept="image/*,.pdf,.docx,.pptx,.txt,.md,.rtf,.html,.htm">
  <label class="f" style="margin-top:10px">Ou cole o texto<textarea class="in" id="imt" rows="6" placeholder="Cole aqui o seu esboço…"></textarea></label>
  <div class="acts"><button class="btn" data-close>Cancelar</button><button class="btn" id="imraw">Importar sem IA</button><button class="btn pri" id="imstd" title="Guarda o texto completo como estudo e gera o esqueleto enxuto">${ic("file")}Importar como estudo</button><button class="btn gold" id="imai">${ic("spark")}Organizar com IA</button></div>`, (md,close)=>{
    $("#imstd",md).onclick = ()=>studyFileImport([...$("#imf",md).files], $("#imt",md).value, $("#imstd",md), close);
    const gather = async ()=>{
      const files = [...$("#imf",md).files]; let text = $("#imt",md).value.trim(); const images = [];
      for(const f of files){
        const ext = (f.name.split(".").pop()||"").toLowerCase();
        if(f.type.startsWith("image/")){ if(images.length<5) images.push(await shrinkImage(f, 1600, .85, true)); }
        else if(ext==="pptx"){ const sl = await Present.readPptx(f); text += "\n\n" + sl.map((s,i)=>`Slide ${i+1}: ${s.title}\n${s.text}`).join("\n\n"); md._pptx = sl; }
        else text += "\n\n" + await readTextFile(f, ext);
      }
      return {text:text.trim(), images};
    };
    $("#imraw",md).onclick = async ()=>{
      const b = $("#imraw",md); busyBtn(b,true,"Lendo…");
      try{ const {text, images} = await gather(); if(images.length && !text) { busyBtn(b,false); return toast("Fotos precisam da IA para serem lidas.", true); } if(!text){ busyBtn(b,false); return toast("Nada para importar.", true); }
        const m = heuristicOutline(text); if(md._pptx && md._pptx[0]) m.title = md._pptx[0].title || m.title; if(md._pptx){ m.slides = md._pptx.map(s=>Present.newSlide({type:"text", title:s.title, text:s.text})); }
        S.msgs[m.id]=m; save("msg",m.id); close(); go("editor",m.id); toast("Importado. Revise os tópicos.");
      }catch(e){ toast(e.message||"Não consegui ler o arquivo.", true); busyBtn(b,false); }
    };
    $("#imai",md).onclick = async ()=>{
      const b = $("#imai",md); busyBtn(b,true,"Organizando…");
      try{
        const {text, images} = await gather();
        if(!text && !images.length){ busyBtn(b,false); return toast("Nada para importar.", true); }
        if(images.length && !Caps.aiImages && Caps.ai) toast("Esta visualização não envia imagens à IA; usando só o texto.", true);
        const d = await ask(`Organize o esboço de sermão abaixo${images.length?" (e nas imagens anexadas, que são fotos de um esboço escrito)":""} no formato JSON indicado. REGRA PRINCIPAL: não invente conteúdo. Use apenas o que está escrito; reorganize, corrija a ortografia e distribua nos campos. Campos sem conteúdo ficam vazios. Referências bíblicas no formato "Livro cap:vers" com abreviações brasileiras.
Responda SOMENTE com JSON: ${SERMON_SCHEMA}
TEXTO:
"""${text.slice(0,24000)}"""`, {json:true, images: Caps.aiImages ? images : undefined, tier:"default"});
        const m = newMsg({tags:["importado"]}); applySermon(m, d); await hydrateVerses(m);
        if(md._pptx) m.slides = md._pptx.map(s=>Present.newSlide({type:"text", title:s.title, text:s.text}));
        S.msgs[m.id]=m; save("msg",m.id); close(); go("editor",m.id); toast("Esboço organizado. Confira com o original.");
      }catch(e){ aiErr(e); busyBtn(b,false); }
    };
  });
}
function heuristicOutline(text){
  const lines = text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  const m = newMsg({title: lines[0] ? lines[0].slice(0,90) : "Mensagem importada", topics:[], tags:["importado"]});
  let cur = null; const intro = [];
  const isHead = s => !/^#\s*T[ÓO]PICO\s*\d+\s*$/i.test(s) && /^(\d+[.)-]|[IVXLC]+[.)-]|[-•*]\s*\d|t[óo]pico\s*\d|#{1,3}\s)/i.test(s);
  lines.slice(1).forEach(s=>{
    if(isHead(s)){ cur = newTopic({title:s.replace(/^(\d+[.)-]|[IVXLC]+[.)-]|#{1,3}|t[óo]pico\s*\d+[:.-]?)\s*/i,"").slice(0,120)}); m.topics.push(cur); }
    else if(cur){ const s2 = s.replace(/^[^\p{L}\p{N}]+/u,""); const r = Bible.parseRef(s2); if(!cur.verse && r && r.v1 && s2.length<40){ cur.verse = Bible.refLabel(r); return; } if(!cur.verse && r && r.v1 && s.length<40) cur.verse = Bible.refLabel(r); else cur.obs = (cur.obs?cur.obs+"\n":"") + s; }
    else intro.push(s);
  });
  m.intro = intro.join("\n");
  if(!m.topics.length) m.topics = [newTopic({title:"Tópico 1", obs:m.intro})], m.intro = "";
  return m;
}
async function readTextFile(f, ext){
  if(ext==="docx"){ await loadScript(LIB.mammoth); const r = await mammoth.extractRawText({arrayBuffer: await f.arrayBuffer()}); return r.value; }
  if(ext==="pdf"){
    await loadScript(LIB.pdfjsw); await loadScript(LIB.pdfjs);
    pdfjsLib.GlobalWorkerOptions.workerSrc = LIB.pdfjsw;
    const doc = await pdfjsLib.getDocument({data: new Uint8Array(await f.arrayBuffer()), disableWorker:true}).promise; let out = "";
    for(let p=1;p<=doc.numPages;p++){ const pg = await doc.getPage(p); const tc = await pg.getTextContent(); let lastY=null; tc.items.forEach(it=>{ const y = it.transform[5]; if(lastY!==null && Math.abs(y-lastY)>2) out += "\n"; out += it.str; lastY = y; }); out += "\n"; }
    return out;
  }
  const raw = await f.text();
  if(ext==="html"||ext==="htm"){ const d = new DOMParser().parseFromString(raw, "text/html"); $$("br,p,div,li,h1,h2,h3,h4",d).forEach(n=>n.append("\n")); return d.body.textContent; }
  if(ext==="rtf") return raw.replace(/\\par[d]?/g,"\n").replace(/\{\\\*[^}]*\}/g,"").replace(/\\'([0-9a-f]{2})/gi,(_,h)=>String.fromCharCode(parseInt(h,16))).replace(/\\[a-z]+-?\d* ?/gi,"").replace(/[{}]/g,"");
  return raw;
}
/* reduz a imagem; se ela tiver transparência (PNG/WebP/GIF/SVG sem fundo), mantém em PNG para não ganhar fundo preto */
function hasAlpha(c){
  try{ const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; for(let i=3;i<d.length;i+=4*7) if(d[i] < 250) return true; }catch(_){}
  return false;
}
function shrinkImage(file, max=1280, q=.75, asBlob=false){
  return new Promise((ok,no)=>{
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = ()=>{
      const k = Math.min(1, max/Math.max(img.width||max, img.height||max)); const c = document.createElement("canvas"); c.width = Math.round((img.width||max)*k); c.height = Math.round((img.height||max)*k);
      c.getContext("2d").drawImage(img,0,0,c.width,c.height); URL.revokeObjectURL(url);
      const canAlpha = /png|webp|gif|svg/i.test(file.type||"") || /\.(png|webp|gif|svg)$/i.test(file.name||"");
      const type = canAlpha && hasAlpha(c) ? "image/png" : "image/jpeg";
      if(asBlob) c.toBlob(b=>ok(b), type, q); else ok(c.toDataURL(type, q));
    };
    img.onerror = ()=>no(new Error("Imagem inválida")); img.src = url;
  });
}
async function storeImage(file, max=1600){ const data = await shrinkImage(file, max, .72); const id = uid("img"); S.imgs[id] = data; try{ localStorage.setItem("pp.img."+id, data); }catch(e){} save("img", id); return id; }

/* ---------- Bíblia (componente) ---------- */
function BibleView(host, opts={}){
  const st = { ver: opts.ver || settings().ver, ver2: null, b: 42, c: 3, sel: new Set(), q:"", results:null };
  if(opts.ref){ st.b = opts.ref.b; st.c = opts.ref.c; if(opts.ref.v1) for(let v=opts.ref.v1; v<=(opts.ref.v2||opts.ref.v1); v++) st.sel.add(v); }
  else { const last = LS.get("pp.bibpos"); if(last){ st.b = last.b; st.c = last.c; } }
  const dark = !!opts.dark;
  async function draw(){
    LS.set("pp.bibpos", {b:st.b, c:st.c});
    const B = Bible.BOOKS, nch = Bible.chapters(st.b);
    host.innerHTML = `<div class="bib">
      <div class="bib-bar">
        <input class="in" id="bq" placeholder="Ir para (Jo 3:16) ou buscar palavra" style="flex:1;min-width:200px" value="${esc(st.q)}">
        <select class="in" id="bb" style="width:auto">${B.map((x,i)=>`<option value="${i}" ${i===st.b?"selected":""}>${x[0]}</option>`).join("")}</select>
        <select class="in" id="bc" style="width:auto">${Array.from({length:nch},(_,i)=>`<option ${i+1===st.c?"selected":""}>${i+1}</option>`).join("")}</select>
        <select class="in" id="bv" style="width:auto">${Object.entries(Bible.VERSIONS).map(([k,v])=>`<option value="${k}" ${k===st.ver?"selected":""}>${v.short}</option>`).join("")}</select>
        <button class="btn ${st.ver2?"gold":""}" id="bcmp" title="Comparar versões">Comparar</button>
        <button class="iconbtn" id="bprev" title="Capítulo anterior">${ic("left")}</button><button class="iconbtn" id="bnext" title="Próximo capítulo">${ic("right")}</button>
      </div>
      <div id="bbody"><div class="bib-text"><span class="spin"></span> Carregando…</div></div>
    </div>`;
    $("#bb",host).onchange = e=>{ st.b = +e.target.value; st.c = 1; st.sel.clear(); st.results=null; draw(); };
    $("#bc",host).onchange = e=>{ st.c = +e.target.value; st.sel.clear(); draw(); };
    $("#bv",host).onchange = e=>{ st.ver = e.target.value; if(st.ver2===st.ver) st.ver2 = Object.keys(Bible.VERSIONS).find(k=>k!==st.ver); draw(); };
    $("#bcmp",host).onclick = ()=>{ st.ver2 = st.ver2 ? null : Object.keys(Bible.VERSIONS).find(k=>k!==st.ver); draw(); };
    $("#bprev",host).onclick = ()=>step(-1); $("#bnext",host).onclick = ()=>step(1);
    $("#bq",host).onkeydown = async e=>{ if(e.key!=="Enter") return; const v = e.target.value.trim(); st.q = v; const r = Bible.parseRef(v);
      if(r && /\d/.test(v)){ st.b = r.b; st.c = Math.min(r.c, Bible.chapters(r.b)); st.sel.clear(); if(r.v1) for(let x=r.v1;x<=(r.v2||r.v1);x++) st.sel.add(x); st.results=null; st.q=""; draw(); }
      else { st.results = await Bible.search(v, st.ver); drawResults(); } };
    if(st.results) return drawResults();
    try{
      const d1 = await Bible.load(st.ver), d2 = st.ver2 ? await Bible.load(st.ver2) : null;
      const col = (d, ver) => `<div>${st.ver2?`<h4>${Bible.VERSIONS[ver].name}</h4>`:""}${(d[st.b][st.c-1]||[]).map((t,i)=>{ const v=i+1, h=S.lib.hl[`${st.b}.${st.c}.${v}`]; return `<span class="vs ${st.sel.has(v)?"sel":""} ${h?"h"+h:""}" data-v="${v}"><sup>${v}</sup>${esc(t)}</span> `; }).join("")}</div>`;
      $("#bbody",host).innerHTML = `<div class="bib-text"><h3 style="font-size:20px;margin-bottom:10px">${Bible.BOOKS[st.b][0]} ${st.c}</h3><div class="bib-cols ${st.ver2?"two":""}">${col(d1,st.ver)}${d2?col(d2,st.ver2):""}</div></div><div id="bsel"></div><p class="muted small" style="margin:8px 2px 0">Texto: ${Bible.VERSIONS[st.ver].lic}${st.ver2?" · "+Bible.VERSIONS[st.ver2].lic:""}. Toque nos versículos para selecionar; deslize para trocar de capítulo.</p>`;
      const bt = $(".bib-text",host);
      bt.onclick = e=>{ const s = e.target.closest(".vs"); if(!s) return; const v = +s.dataset.v; st.sel.has(v) ? st.sel.delete(v) : st.sel.add(v); $$(`.vs[data-v="${v}"]`,host).forEach(x=>x.classList.toggle("sel")); drawSel(); };
      let x0=null; bt.addEventListener("touchstart", e=>{ x0 = e.touches[0].clientX; }, {passive:true});
      bt.addEventListener("touchend", e=>{ if(x0===null) return; const dx = e.changedTouches[0].clientX - x0; if(Math.abs(dx)>70) step(dx<0?1:-1); x0=null; });
      drawSel();
      if(st.sel.size){ const f = $(`.vs.sel`,host); f && f.scrollIntoView({block:"center"}); }
    }catch(e){ $("#bbody",host).innerHTML = `<div class="empty">Não consegui carregar a Bíblia. Verifique a conexão e tente de novo.</div>`; }
  }
  function step(d){ let b = st.b, c = st.c + d; if(c<1){ b = Math.max(0,b-1); c = Bible.chapters(b); } else if(c>Bible.chapters(b)){ b = Math.min(65,b+1); c = 1; } st.b=b; st.c=c; st.sel.clear(); draw(); }
  function selRef(){ const vs = [...st.sel].sort((a,b)=>a-b); if(!vs.length) return null; return {b:st.b, c:st.c, v1:vs[0], v2:vs[vs.length-1]}; }
  async function selText(){ const d = await Bible.load(st.ver); const vs=[...st.sel].sort((a,b)=>a-b); return vs.map(v=> (vs.length>1?v+" ":"") + d[st.b][st.c-1][v-1]).join(" "); }
  function drawSel(){
    const box = $("#bsel",host); if(!box) return;
    if(!st.sel.size){ box.innerHTML = ""; return; }
    const r = selRef();
    box.innerHTML = `<div class="selbar"><b style="font-family:var(--display);margin-right:6px">${Bible.refLabel(r)}</b>
      ${[1,2,3,4].map(h=>`<span class="hl-dot" data-h="${h}" title="Destacar" style="background:${["","#FFE500","#C6FF00","#9DBEFF","#FF9CC6"][h]}"></span>`).join("")}<span class="hl-dot" data-h="0" title="Remover destaque" style="background:transparent"></span>
      <button class="btn sm pri" data-s="study">${ic("bible")}Estudar</button>
      <button class="btn sm" data-s="copy">${ic("copy")}Copiar</button>
      ${opts.onInsert?`<button class="btn sm pri" data-s="ins">${ic("plus")}${esc(opts.insertLabel||"Inserir")}</button>`:""}
      ${opts.onProject?`<button class="btn sm pri" data-s="proj">${ic("cast")}Projetar no telão</button>`:""}
      <button class="btn sm" data-s="clr">Limpar</button></div>`;
    box.onclick = async e=>{
      const h = e.target.closest("[data-h]"); if(h){ st.sel.forEach(v=>{ const k=`${st.b}.${st.c}.${v}`; if(+h.dataset.h) S.lib.hl[k] = +h.dataset.h; else delete S.lib.hl[k]; }); save("lib"); st.sel.clear(); draw(); return; }
      const s = e.target.closest("[data-s]"); if(!s) return;
      const r = selRef(), t = await selText();
      if(s.dataset.s==="copy"){ try{ await navigator.clipboard.writeText(`${t} (${Bible.refLabel(r)} ${Bible.VERSIONS[st.ver].short})`); toast("Copiado."); }catch(_){ toast("Não foi possível copiar aqui.", true); } }
      if(s.dataset.s==="ins") opts.onInsert(Bible.refLabel(r), t);
      if(s.dataset.s==="proj") opts.onProject(Bible.refLabel(r, true), t, st.ver);
      if(s.dataset.s==="study") Study.open(r, {onInsert: opts.onInsert});
      if(s.dataset.s==="clr"){ st.sel.clear(); draw(); }
    };
  }
  function drawResults(){
    const q = Bible.norm2(st.q);
    $("#bbody",host).innerHTML = `<div class="row" style="justify-content:space-between;margin-bottom:8px"><b>${st.results.length>=200?"200+":st.results.length} resultados para “${esc(st.q)}”</b><button class="btn sm" id="bback">Voltar ao capítulo</button></div><div class="searchres">${st.results.map(r=>{ const t = esc(r.t); const mt = Bible.norm2(r.t).match(new RegExp("(^|[^a-z0-9])"+q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"))); const i = mt ? mt.index + mt[1].length : -1; const hl = i>=0 ? esc(r.t.slice(0,i))+"<mark>"+esc(r.t.slice(i,i+st.q.length))+"</mark>"+esc(r.t.slice(i+st.q.length)) : t; return `<div class="r" data-b="${r.b}" data-c="${r.c}" data-v="${r.v}"><b>${Bible.refLabel(r)}</b>${hl}</div>`; }).join("")||`<p class="muted">Nada encontrado.</p>`}</div>`;
    $("#bback",host).onclick = ()=>{ st.results=null; st.q=""; draw(); };
    $(".searchres",host).onclick = e=>{ const r = e.target.closest(".r"); if(!r) return; st.b=+r.dataset.b; st.c=+r.dataset.c; st.sel=new Set([+r.dataset.v]); st.results=null; st.q=""; draw(); };
  }
  draw();
  return st;
}
function openBibleModal({ref, onInsert}){
  modal(`<div class="row" style="justify-content:space-between;margin-bottom:10px"><h2>Bíblia</h2><button class="btn" data-close>Fechar</button></div><div id="bm"></div>`, (md,close)=>{
    BibleView($("#bm",md), {ref, insertLabel:"Inserir no tópico", onInsert:(r,t)=>{ onInsert(r,t); close(); toast("Versículo inserido."); }});
  }, "wide");
}
Views.biblia = el => {
  el.innerHTML = `<div class="vhead"><div><h1>Bíblia</h1><p>Quatro versões de uso livre, texto original hebraico e grego com Strong, referências cruzadas e notas de estudo. Selecione um versículo e toque em Estudar.</p></div><button class="btn" id="hlList">${ic("star")}Meus destaques (${Object.keys(S.lib.hl).length})</button></div><div id="bibhost"></div>`;
  const m = curMsg();
  BibleView($("#bibhost"), { insertLabel: m ? "Novo tópico em “"+m.title.slice(0,24)+"”" : "Inserir", onInsert: m ? (r,t)=>{ m.topics.push(newTopic({title:r, verse:r, verseText:t})); save("msg",m.id); toast("Tópico criado em “"+m.title+"”."); } : null });
  $("#hlList").onclick = async ()=>{
    const d = await Bible.load(settings().ver);
    const ks = Object.keys(S.lib.hl).map(k=>k.split(".").map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
    modal(`<h2>Meus destaques</h2>${ks.length?`<div class="searchres">${ks.map(([b,c,v])=>`<div class="r vs h${S.lib.hl[b+"."+c+"."+v]}"><b>${Bible.refLabel({b,c,v1:v})}</b>${esc(d[b][c-1][v-1])}</div>`).join("")}</div>`:`<p class="muted">Selecione versículos e escolha uma cor para destacar.</p>`}<div class="acts"><button class="btn" data-close>Fechar</button></div>`);
  };
};

/* ---------- Bancos ---------- */
Views.bancos = el => {
  const tab = UI.bankTab || "illus", list = S.lib[tab] || [], q = Bible.norm2(UI.bankQ||"");
  const items = list.filter(x=>!q || Bible.norm2(x.text+" "+(x.source||"")+" "+(x.tags||[]).join(" ")).includes(q));
  el.innerHTML = `<div class="vhead"><div><h1>Ilustrações e citações</h1><p>Seu acervo reutilizável. Insira em qualquer tópico com um toque.</p></div><button class="btn pri" id="bnew">${ic("plus")}Adicionar</button></div>
  <div class="row" style="margin-bottom:14px"><div class="seg"><button class="${tab==="illus"?"on":""}" data-tab="illus">Ilustrações (${S.lib.illus.length})</button><button class="${tab==="quotes"?"on":""}" data-tab="quotes">Citações (${S.lib.quotes.length})</button></div><input class="in" id="bq2" placeholder="Buscar" value="${esc(UI.bankQ||"")}" style="max-width:320px"></div>
  ${items.length?`<div class="grid g2">${items.map(x=>`<div class="card"><div style="white-space:pre-wrap;${tab==="quotes"?"font:italic 17px/1.5 var(--serif)":""}">${esc(x.text)}</div><div class="row" style="justify-content:space-between;margin-top:10px"><span class="muted small">${esc(x.source||"")}${(x.tags||[]).map(t=>" #"+esc(t)).join("")}</span><span><button class="iconbtn" data-ed="${x.id}" title="Editar">${ic("edit")}</button><button class="iconbtn" data-rm="${x.id}" title="Excluir">${ic("trash")}</button></span></div></div>`).join("")}</div>`:`<div class="empty">Nada aqui ainda. Salve ilustrações direto do editor ou adicione manualmente.</div>`}`;
  $$("[data-tab]",el).forEach(b=>b.onclick=()=>{ UI.bankTab=b.dataset.tab; render(); });
  $("#bq2").oninput = debounce(e=>{ UI.bankQ = $("#bq2").value; render(); const i=$("#bq2"); i.focus(); i.setSelectionRange(i.value.length,i.value.length); }, 300);
  const edit = (x)=> modal(`<h2>${x?"Editar":"Nova"} ${tab==="illus"?"ilustração":"citação"}</h2><label class="f">Texto<textarea class="in" id="bt" rows="5">${esc(x?.text||"")}</textarea></label><div class="grid g2" style="margin-top:10px"><label class="f">${tab==="illus"?"Origem":"Autor / fonte"}<input class="in" id="bs" value="${esc(x?.source||"")}"></label><label class="f">Tags<input class="in" id="btg" value="${esc((x?.tags||[]).join(", "))}"></label></div><div class="acts"><button class="btn" data-close>Cancelar</button><button class="btn pri" id="bok">Salvar</button></div>`, (md,close)=>{
    $("#bok",md).onclick = ()=>{ const it = x || {id:uid("q")}; it.text = $("#bt",md).value.trim(); it.source = $("#bs",md).value.trim(); it.tags = $("#btg",md).value.split(",").map(s=>s.trim()).filter(Boolean); if(!it.text) return; if(!x) S.lib[tab].unshift(it); save("lib"); close(); render(); };
  });
  $("#bnew").onclick = ()=>edit(null);
  el.onclick = async e=>{ const ed = e.target.closest("[data-ed]"); if(ed) edit(list.find(x=>x.id===ed.dataset.ed)); const rm = e.target.closest("[data-rm]"); if(rm && await confirmBox("Excluir este item?", "Excluir")){ S.lib[tab] = list.filter(x=>x.id!==rm.dataset.rm); save("lib"); render(); } };
};
function pickFromBank(tp, m, after){
  const all = [...S.lib.illus.map(x=>({...x,k:"Ilustração"})), ...S.lib.quotes.map(x=>({...x,k:"Citação"}))];
  modal(`<h2>Inserir do banco</h2>${all.length?`<div class="searchres">${all.map(x=>`<div class="r" data-id="${x.id}"><b>${x.k}${x.source?" · "+esc(x.source):""}</b>${esc(x.text)}</div>`).join("")}</div>`:`<p class="muted">Seu banco está vazio.</p>`}<div class="acts"><button class="btn" data-close>Fechar</button></div>`, (md,close)=>{
    md.onclick = e=>{ const r = e.target.closest("[data-id]"); if(!r) return; const x = all.find(y=>y.id===r.dataset.id); tp.illus = (tp.illus?tp.illus+"\n":"") + x.text + (x.k==="Citação"&&x.source?" — "+x.source:""); save("msg",m.id); close(); after(); };
  });
}

/* ---------- Agenda ---------- */
Views.agenda = el => {
  const base = UI.calMonth ? new Date(UI.calMonth) : new Date(); base.setDate(1);
  const y = base.getFullYear(), mo = base.getMonth(), first = new Date(y, mo, 1), start = new Date(first); start.setDate(1 - first.getDay());
  const evs = Object.values(S.events).filter(e=>e&&e.date);
  const byDay = {}; evs.forEach(e=>{ (byDay[e.date] = byDay[e.date]||[]).push(e); });
  const days = Array.from({length:42},(_,i)=>{ const d = new Date(start); d.setDate(start.getDate()+i); return d; });
  const iso = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  const upcoming = evs.filter(e=>e.date>=todayISO()).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
  el.innerHTML = `<div class="vhead"><div><h1>Agenda</h1><p>Compromissos de pregação, ligados às mensagens. Baixe cada evento para o calendário do celular com os lembretes.</p></div><button class="btn pri" id="evnew">${ic("plus")}Novo compromisso</button></div>
  <div class="grid ag-grid">
    <div class="card"><div class="row" style="justify-content:space-between;flex-wrap:nowrap;margin-bottom:10px"><button class="iconbtn" id="cprev">${ic("left")}</button><h3 style="margin:0">${(t=>t[0].toUpperCase()+t.slice(1))(base.toLocaleDateString("pt-BR",{month:"long",year:"numeric"}))}</h3><button class="iconbtn" id="cnext">${ic("right")}</button></div>
      <div class="cal">${["dom","seg","ter","qua","qui","sex","sáb"].map(d=>`<div class="dow">${d}</div>`).join("")}${days.map(d=>{ const k = iso(d); return `<div class="d ${d.getMonth()!==mo?"out":""} ${k===todayISO()?"today":""}" data-day="${k}"><span class="dn">${d.getDate()}</span>${(byDay[k]||[]).map(e=>`<div class="ev" data-ev="${e.id}">${esc(e.time||"")} ${esc(e.title)}</div>`).join("")}</div>`; }).join("")}</div></div>
    <div class="card"><h3>Próximos</h3>${upcoming.length?upcoming.slice(0,10).map(e=>{ const m=S.msgs[e.msgId]; return `<div class="list-row"><div class="datebox"><b>${+e.date.slice(8)}</b><small>${new Date(e.date+"T12:00").toLocaleDateString("pt-BR",{month:"short"}).replace(".","")}</small></div><div style="flex:1;min-width:0;cursor:pointer" data-ev="${e.id}"><b>${esc(e.title)}</b><div class="muted small">${esc(e.time)} · ${esc([e.church,e.place].filter(Boolean).join(", "))}</div>${m?`<div class="small" style="color:var(--gold)">${esc(m.title)}</div>`:""}</div><button class="iconbtn" title="Baixar para o calendário" data-ics="${e.id}">${ic("dl")}</button></div>`; }).join(""):`<p class="muted small">Nada agendado.</p>`}</div>
  </div>`;
  $("#cprev").onclick = ()=>{ base.setMonth(mo-1); UI.calMonth = base.toISOString(); render(); };
  $("#cnext").onclick = ()=>{ base.setMonth(mo+1); UI.calMonth = base.toISOString(); render(); };
  $("#evnew").onclick = ()=>eventModal(null, todayISO());
  el.onclick = e=>{ const ics = e.target.closest("[data-ics]"); if(ics){ e.stopPropagation(); downloadICS(S.events[ics.dataset.ics]); return; } const ev = e.target.closest("[data-ev]"); if(ev){ e.stopPropagation(); eventModal(S.events[ev.dataset.ev]); return; } const d = e.target.closest("[data-day]"); if(d) eventModal(null, d.dataset.day); };
};
function eventModal(ev, date){
  const s = settings(), e = ev || {id:uid("e"), title:"Pregação", date, time:"19:00", place:"", church:"", contact:"", msgId:"", notes:"", alarms:clone(s.alarms)};
  modal(`<h2>${ev?"Compromisso":"Novo compromisso"}</h2>
  <div class="grid g2"><label class="f">Título<input class="in" id="et" value="${esc(e.title)}"></label><label class="f">Igreja<input class="in" id="ech" value="${esc(e.church)}"></label>
  <label class="f">Data<input class="in" type="date" id="ed" value="${esc(e.date)}"></label><label class="f">Hora<input class="in" type="time" id="eh" value="${esc(e.time)}"></label>
  <label class="f">Local / endereço<input class="in" id="el" value="${esc(e.place)}"></label><label class="f">Contato<input class="in" id="ec" value="${esc(e.contact)}"></label></div>
  <label class="f" style="margin-top:10px">Mensagem vinculada<select class="in" id="em"><option value="">— nenhuma —</option>${msgList().map(m=>`<option value="${m.id}" ${m.id===e.msgId?"selected":""}>${esc(m.title)}${(m.history||[]).some(h=>h.place && e.church && h.place.includes(e.church))?" (já pregada nesta igreja)":""}</option>`).join("")}</select></label>
  <label class="f" style="margin-top:10px">Observações<textarea class="in" id="eo" rows="2">${esc(e.notes)}</textarea></label>
  <div style="margin-top:10px" class="small"><b>Lembretes no calendário do celular:</b><div class="row" style="margin-top:6px"><label><input type="checkbox" id="a1" ${e.alarms?.eve?"checked":""}> véspera, 20h</label><label><input type="checkbox" id="a2" ${e.alarms?.morning?"checked":""}> no dia, 8h</label><label><input type="checkbox" id="a3" ${e.alarms?.hour?"checked":""}> 1 hora antes</label></div></div>
  <div class="acts">${ev?`<button class="btn danger" id="edel">${ic("trash")}Excluir</button><button class="btn" id="edone">${ic("check")}Marcar como pregado</button>`:""}<button class="btn" id="eics">${ic("dl")}Baixar para o calendário</button><button class="btn" data-close>Cancelar</button><button class="btn pri" id="eok">Salvar</button></div>`, (md,close)=>{
    const read = ()=>{ Object.assign(e, {title:$("#et",md).value||"Pregação", church:$("#ech",md).value, date:$("#ed",md).value, time:$("#eh",md).value, place:$("#el",md).value, contact:$("#ec",md).value, msgId:$("#em",md).value, notes:$("#eo",md).value, alarms:{eve:$("#a1",md).checked, morning:$("#a2",md).checked, hour:$("#a3",md).checked}}); return e; };
    $("#eok",md).onclick = ()=>{ read(); if(!e.date) return toast("Escolha a data.", true); S.events[e.id] = e; save("events"); close(); render(); toast("Compromisso salvo."); };
    $("#eics",md).onclick = ()=>{ read(); downloadICS(e); };
    if(ev){
      $("#edel",md).onclick = async ()=>{ close(); if(await confirmBox("Excluir este compromisso?", "Excluir")){ delete S.events[e.id]; save("events"); render(); } };
      $("#edone",md).onclick = ()=>{ read(); const m = S.msgs[e.msgId]; if(!m) return toast("Vincule uma mensagem primeiro.", true); m.history = m.history||[]; if(!m.history.some(h=>h.eventId===e.id)) m.history.push({date:e.date, place:[e.church,e.place].filter(Boolean).join(", "), eventId:e.id}); m.status="pregado"; save("msg",m.id); S.events[e.id]=e; save("events"); close(); render(); toast("Registrado no histórico da mensagem."); };
    }
  });
}
async function downloadICS(e){
  if(!e) return;
  const pad = n=>String(n).padStart(2,"0");
  const [Y,M,D] = e.date.split("-").map(Number), [h,mi] = (e.time||"19:00").split(":").map(Number);
  const st = new Date(Y,M-1,D,h,mi), en = new Date(st.getTime()+90*60000);
  const loc = d => `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const utc = d => d.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
  const m = S.msgs[e.msgId];
  const escI = s => String(s||"").replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/[,;]/g, x=>"\\"+x);
  const alarms = [];
  if(e.alarms?.eve){ const d = new Date(Y,M-1,D-1,20,0); alarms.push(`BEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:${escI("Amanhã: "+e.title)}\r\nTRIGGER;VALUE=DATE-TIME:${utc(d)}\r\nEND:VALARM`); }
  if(e.alarms?.morning){ const d = new Date(Y,M-1,D,8,0); alarms.push(`BEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:${escI("Hoje: "+e.title)}\r\nTRIGGER;VALUE=DATE-TIME:${utc(d)}\r\nEND:VALARM`); }
  if(e.alarms?.hour) alarms.push(`BEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:${escI("Em 1 hora: "+e.title)}\r\nTRIGGER:-PT1H\r\nEND:VALARM`);
  const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//PresenterPro//PT-BR","CALSCALE:GREGORIAN","BEGIN:VEVENT",`UID:${e.id}@presenterpro`,`DTSTAMP:${utc(new Date())}`,`DTSTART:${loc(st)}`,`DTEND:${loc(en)}`,`SUMMARY:${escI(e.title)}`,`LOCATION:${escI([e.church,e.place].filter(Boolean).join(", "))}`,`DESCRIPTION:${escI((m?"Mensagem: "+m.title+(m.baseText?" ("+m.baseText+")":"")+"\n":"")+(e.contact?"Contato: "+e.contact+"\n":"")+(e.notes||""))}`, ...alarms, "END:VEVENT","END:VCALENDAR"].join("\r\n");
  const name = slug(e.title+"-"+e.date);
  const gcal = "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(e.title)+"&dates="+loc(st)+"/"+loc(en)+"&ctz="+encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone||"America/Sao_Paulo")+"&location="+encodeURIComponent([e.church,e.place].filter(Boolean).join(", "))+"&details="+encodeURIComponent(m?"Mensagem: "+m.title:"");
  if(Caps.dl){
    try{ await Caps.dl.save({filename:name+".ics", data:ics}); toast("Abra o arquivo para adicionar ao calendário com os lembretes."); return; }
    catch(err){
      if(err.code==="declined") return;
      if(err.code==="rejected_extension" || err.code==="extension_not_enabled"){
        try{ await loadScript(LIB.jszip); const z = new JSZip(); z.file(name+".ics", ics); const blob = await z.generateAsync({type:"blob"}); await Caps.dl.save({filename:name+"-calendario.zip", data:blob}); toast("Abra o .zip e toque no arquivo .ics para adicionar ao calendário com os lembretes."); return; }catch(e2){ if(e2.code==="declined") return; }
      }
    }
  }
  modal(`<h2>Adicionar ao calendário</h2><p class="muted small">Abra no Google Agenda ou copie o evento (.ics) para outro calendário.</p><p><a class="btn pri" href="${gcal}" target="_blank" rel="noopener">Abrir no Google Agenda</a></p><textarea class="in" readonly style="min-height:160px;font:12px monospace">${esc(ics)}</textarea><div class="acts"><button class="btn" data-close>Fechar</button></div>`);
}

/* ---------- Drive · Ministrações ---------- */
const DRV = "Google Drive";
const Drive = { path:null, items:{}, q:"", results:null, sel:new Set(), err:null, loading:false, known:new Set(), busy:false };
const drvErrMsg = e => ({
  server_not_connected:"O Google Drive não está conectado à sua conta Claude. Adicione em Configurações → Conectores e abra o PresenterPro de novo.",
  needs_reauth:"A conexão com o Google Drive expirou. Reconecte em Configurações → Conectores.",
  not_in_manifest:"O acesso ao Drive não foi permitido nesta página. Toque em Permitir acesso para autorizar.",
  approval_required:"O Claude precisa da sua aprovação para ler o Drive. Toque em Permitir acesso.",
  blocked_by_policy:"Sua organização bloqueou o acesso ao Drive por esta página.",
  selection_required:"Há mais de uma conexão do Google Drive. Escolha uma no aviso do Claude e tente de novo.",
  server_unavailable:"O Google Drive não respondeu agora. Tente de novo em instantes.",
  tool_error:"O Google Drive recusou a solicitação: "
}[e && e.code] || "Não consegui falar com o Google Drive agora.") + (e && e.code==="tool_error" ? (e.message||"").slice(0,160) : "");
async function drvCall(tool, input, cacheMs){
  if(!Caps.mcp) throw {code:"no_mcp"};
  const opt = cacheMs ? {cache:{staleTime:cacheMs, gcTime:Math.max(cacheMs, 300000)}} : undefined;
  try{ const r = await Caps.mcp.callTool(DRV, tool, input, opt); return r.payload ?? r; }
  catch(e){ if(e && e.retryable){ await new Promise(r=>setTimeout(r, Math.min(e.retryAfterMs||1200, 5000))); const r = await Caps.mcp.callTool(DRV, tool, input, opt); return r.payload ?? r; } throw e; }
}
async function drvList(folderId, fresh){
  let files = [], token = null, n = 0;
  do{
    const p = await drvCall("search_files", Object.assign({query:`parentId = '${folderId}'`, pageSize:100, excludeContentSnippets:true}, token?{pageToken:token}:{}), fresh?0:5*60000);
    files = files.concat((p && p.files) || []); token = p && p.nextPageToken; n++;
  } while(token && n < 5);
  files.forEach(f=>{ if(f.mimeType==="application/vnd.google-apps.folder") Drive.known.add(f.id); });
  return files;
}
const isFolder = f => f.mimeType==="application/vnd.google-apps.folder";
const DRV_OK = /(wordprocessingml|msword|google-apps\.document|presentationml|google-apps\.presentation|application\/pdf|opendocument)/;
function fixText(t){
  return String(t||"").replace(/[ð-ô][\u0080-¿]{3}|[à-ï][\u0080-¿]{2}|[Â-ß][\u0080-¿]/g, m=>{ try{ return decodeURIComponent(escape(m)); }catch(e){ return m; } })
    .replace(/\\([!*_#>\-.()\[\]])/g,"$1").replace(/ /g," ").replace(/\n{3,}/g,"\n\n").trim();
}
function driveSeries(){ const p = Drive.path || []; return p.length>1 ? p[p.length-1].name : ""; }
function importedMsg(id){ return Object.values(S.msgs).find(m=>(m.source && m.source.id===id) || (m.studyDoc && m.studyDoc.outId===id)); }
async function drvImport(f, useAI){
  const p = await drvCall("read_file_content", {fileId:f.id});
  const raw = fixText(typeof p==="string" ? p : (p && (p.fileContent || p.content || p.text)) || "");
  if(!raw) throw {code:"empty", message:"O arquivo está vazio ou não pôde ser lido."};
  const base = f.title.replace(/\.(docx?|pdf|pptx?|odt)$/i,"").trim();
  let m;
  if(useAI && Caps.ai){
    const d = await ask(`Você vai transformar uma pregação já escrita pelo próprio pastor em um esboço estruturado para o app de púlpito dele, em português do Brasil.
REGRAS:
1. NÃO invente nada. Use as palavras e frases do pastor; só reorganize e corrija erros evidentes de digitação.
2. Os documentos dele costumam ter: TEXTO BASE, DECLARAÇÃO GOVERNANTE, introdução/leitura inicial, TÓPICOS numerados (com VERSÍCULO-BASE, O QUE ISSO ENSINA, O QUE ISSO CONFRONTA, COMO ISSO SE APLICA, FRASE DE IMPACTO, FRASE DE TRANSIÇÃO), CONCLUSÃO, FRASE PROFÉTICA e CHAMADO À RESPOSTA. Se o arquivo tiver uma versão rascunho e uma versão final, use a versão mais completa.
3. Mapeamento: "baseText" = texto-base; "proposition" = declaração governante/ideia central; "intro" = introdução e leitura inicial (resumida em tópicos curtos); cada tópico: "title", "verse" = versículo-base (formato Livro cap:vers com abreviação brasileira, ex.: Jn 1:1-3, At 10:19-20, Sl 139:7-10), "obs" = o que ensina, "app" = como se aplica, "illus" = ilustração ou exemplo, se houver, "key" = a FRASE DE IMPACTO (literal), "notes" = o restante do conteúdo do tópico (o que confronta, outros versículos citados, frase de transição), em texto corrido, sem perder ideias. Se o tópico tiver subpontos (a, b, c, marcadores principais ou ideias em sequência), ponha cada um em "subs": "text" = o subponto em até 10 palavras, e dentro dele "obs" e "app" com o que pertence àquele subponto; nesse caso, "obs" e "app" do tópico ficam só com o que for geral.
4. "conclusion" = recapitulação e cura em Cristo; "appeal" = chamado à resposta, frase profética e frase final.
5. "duration": minutos estimados para pregar (número).
Responda SOMENTE com JSON: {"title":"","baseText":"","proposition":"","intro":"","topics":[{"title":"","verse":"","obs":"","app":"","illus":"","key":"","notes":"","subs":[{"text":"","obs":"","app":""}]}],"conclusion":"","appeal":"","duration":45}
TÍTULO DO ARQUIVO: ${base}
CONTEÚDO:
"""${raw.slice(0, 60000)}"""`, {json:true, tier:"default"});
    m = newMsg({tags:["drive"]}); applySermon(m, d); if(+d.duration) m.duration = Math.min(180, Math.max(10, +d.duration));
    if(!m.title || m.title==="Nova mensagem") m.title = base;
    await hydrateVerses(m);
  } else {
    m = heuristicOutline(base + "\n" + raw.replace(/^#\s*T[ÓO]PICO\s*\d+\s*$/gim,""));
    m.title = base; m.tags = ["drive"];
  }
  const prev = importedMsg(f.id);
  if(prev){ m.id = prev.id; m.history = prev.history||[]; m.created = prev.created; m.versions = prev.versions||[]; pushVersion(prev, true); m.versions = prev.versions; }
  m.folder = Drive.path && Drive.path[0] ? cap1(Drive.path[0].name) : "Ministrações";
  m.series = driveSeries() || m.series;
  m.status = "pronto";
  m.source = {kind:"drive", id:f.id, title:f.title, url:f.viewUrl||"", at:Date.now(), ai:!!(useAI && Caps.ai)};
  m.topics.forEach(t=>t.open=false);
  S.lib.folders = [...new Set([...(S.lib.folders||[]), m.folder])];
  S.msgs[m.id] = m; save("msg", m.id); save("lib");
  return m;
}
const cap1 = s => { s = String(s||"").toLowerCase(); return s.charAt(0).toUpperCase()+s.slice(1); };
Views.drive = el => {
  const root = settings().driveRoot;
  if(!Drive.path) Drive.path = [{id:root.id, name:root.name}];
  const cur = Drive.path[Drive.path.length-1];
  el.innerHTML = `<div class="vhead"><div><div class="eyebrow">${esc(root.parent||"Google Drive")} › ${esc(root.name)}</div><h1>Suas ministrações no Drive</h1><p>Leitura direta da sua pasta no Google Drive, pela sua conta. Importe para ajustar e pregar; o arquivo original não é alterado.</p></div>
    <div class="row"><button class="btn" id="dvRefresh">${ic("hist")}Atualizar</button></div></div>
  <div id="dvBody"></div>`;
  const body = $("#dvBody");
  $("#dvRefresh").onclick = ()=>{ Drive.items[cur.id] = null; Drive.results = null; loadFolder(true); };
  if(!Caps.mcpReady && window.claude){ body.innerHTML = `<div class="empty"><span class="spin"></span> Conectando ao Google Drive…</div>`; return; }
  if(!Caps.mcp){ body.innerHTML = `<div class="empty"><p><b>O Drive só abre com o PresenterPro aberto no Claude.</b></p><p class="small">A leitura usa a sua conexão do Google Drive no Claude, sem senha extra. Abra o PresenterPro pela sua conta e confira se o Google Drive está em Configurações → Conectores.</p></div>`; return; }
  const drawShell = ()=>{
    body.innerHTML = `
    <div class="card" style="margin-bottom:14px"><div class="row" style="justify-content:space-between">
      <div class="row small" id="dvCrumbs">${Drive.path.map((p,i)=>`${i?`<span class="muted">›</span>`:""}<button class="btn sm ${i===Drive.path.length-1?"pri":"ghost"}" data-crumb="${i}">${ic("folder")}${esc(p.name)}</button>`).join("")}</div>
      <div class="row"><input class="in" id="dvQ" placeholder="Buscar em todas as ministrações (título ou conteúdo)" value="${esc(Drive.q)}" style="min-width:280px"><button class="btn" id="dvGo">${ic("search")}Buscar</button></div>
    </div></div>
    <div id="dvSelBar"></div>
    <div id="dvList"><div class="empty"><span class="spin"></span> Lendo a pasta…</div></div>`;
    $("#dvCrumbs").onclick = e=>{ const b = e.target.closest("[data-crumb]"); if(!b) return; Drive.path = Drive.path.slice(0, +b.dataset.crumb+1); Drive.results = null; Drive.q = ""; render(); };
    const go = ()=>{ Drive.q = $("#dvQ").value.trim(); if(!Drive.q){ Drive.results = null; drawList(); return; } doSearch(); };
    $("#dvGo").onclick = go; $("#dvQ").onkeydown = e=>{ if(e.key==="Enter") go(); };
  };
  async function doSearch(){
    const list = $("#dvList"); list.innerHTML = `<div class="empty"><span class="spin"></span> Buscando “${esc(Drive.q)}”…</div>`;
    try{
      const ids = [root.id, ...Drive.known].slice(0, 25), q = Drive.q.replace(/'/g,"\\'");
      const scope = ids.map(i=>`parentId = '${i}'`).join(" or ");
      const p = await drvCall("search_files", {query:`(${scope}) and (title contains '${q}' or fullText contains '${q}')`, pageSize:50, excludeContentSnippets:true}, 60000);
      Drive.results = ((p && p.files) || []).filter(f=>!isFolder(f));
      drawList();
    }catch(e){ list.innerHTML = errBox(e); bindErr(); }
  }
  async function loadFolder(fresh){
    const list = $("#dvList"); if(!list) return;
    if(Drive.items[cur.id] && !fresh){ drawList(); return; }
    list.innerHTML = `<div class="empty"><span class="spin"></span> Lendo a pasta…</div>`;
    try{ Drive.items[cur.id] = await drvList(cur.id, fresh); Drive.err = null; drawList(); }
    catch(e){ Drive.err = e; list.innerHTML = errBox(e); bindErr(); }
  }
  const errBox = e => `<div class="empty"><p>${esc(drvErrMsg(e))}</p>${["not_in_manifest","approval_required","upstream_error","server_unavailable",undefined].includes(e&&e.code)?`<button class="btn pri" id="dvAllow">Permitir acesso e tentar de novo</button>`:""}</div>`;
  const bindErr = ()=>{ const b = $("#dvAllow"); if(b) b.onclick = ()=>{ Drive.items[cur.id] = null; loadFolder(true); }; };
  function fileRow(f){
    const fo = isFolder(f), ok = DRV_OK.test(f.mimeType||""), done = importedMsg(f.id);
    const ext = (f.fileExtension || (f.mimeType||"").split(/[./]/).pop() || "").toUpperCase().slice(0,4);
    if(fo) return `<div class="card msgcard" data-open-folder="${f.id}" data-name="${esc(f.title)}" style="flex-direction:row;align-items:center;gap:12px"><span style="color:var(--gold)">${ic("folder")}</span><div style="flex:1;min-width:0"><b>${esc(f.title)}</b><div class="muted small">Pasta · ${fmtDate(f.modifiedTime,{day:"2-digit",month:"short",year:"numeric"})}</div></div>${ic("right")}</div>`;
    return `<div class="card" style="display:flex;gap:12px;align-items:center;${ok?"":"opacity:.55"}">
      ${ok?`<input type="checkbox" data-sel="${f.id}" ${Drive.sel.has(f.id)?"checked":""} aria-label="Selecionar ${esc(f.title)}" style="width:18px;height:18px">`:`<span style="width:18px"></span>`}
      <span class="chip" style="min-width:52px;justify-content:center">${esc(ext||"ARQ")}</span>
      <div style="flex:1;min-width:0"><b style="overflow-wrap:anywhere">${esc(f.title.replace(/\.(docx?|pdf|pptx?)$/i,""))}</b><div class="muted small">${fmtDate(f.modifiedTime,{day:"2-digit",month:"short",year:"numeric"})}${f.fileSize?` · ${Math.round(f.fileSize/1024)} KB`:""}${done?` · <span style="color:var(--ok)">importada como “${esc(done.title)}”</span>`:""}</div></div>
      <div class="row" style="justify-content:flex-end">
        ${f.viewUrl?`<a class="btn sm ghost" href="${esc(f.viewUrl)}" target="_blank" rel="noopener">Ver no Drive</a>`:""}
        ${done?`<button class="btn sm" data-openmsg="${done.id}">${ic("edit")}Abrir</button><button class="btn sm" data-preach="${done.id}">${ic("play")}Pregar</button>`:""}
        ${/(wordprocessingml|google-apps\.document)/.test(f.mimeType||"")?`<button class="btn sm pri" data-study="${f.id}" title="Guarda o texto completo como estudo, repartido por tópico e subtópico, e gera o esqueleto enxuto no mesmo passo">${ic("file")}Estudo → esqueleto</button>`:""}
        ${ok?`<button class="btn sm" data-imp="${f.id}" data-ai="0" title="Divide por tópicos sem IA">${done?"Reimportar":"Importar"} texto</button><button class="btn sm gold" data-imp="${f.id}" data-ai="1">${ic("spark")}${done?"Reorganizar":"Importar"} com IA</button>`:`<span class="muted small">formato não lido</span>`}
      </div></div>`;
  }
  function drawSel(){
    const bar = $("#dvSelBar"); if(!bar) return;
    bar.innerHTML = Drive.sel.size ? `<div class="selbar" style="position:sticky;top:8px;margin-bottom:12px"><b style="font-family:var(--display)">${Drive.sel.size} selecionada(s)</b><button class="btn sm pri" id="dvBatch">${ic("spark")}Importar todas com IA</button><button class="btn sm" id="dvBatchRaw">Importar todas como texto</button><button class="btn sm" id="dvClr">Limpar</button></div>` : "";
    if(!Drive.sel.size) return;
    $("#dvClr").onclick = ()=>{ Drive.sel.clear(); drawList(); };
    const batch = async ai => {
      if(Drive.busy) return; Drive.busy = true;
      const all = Object.values(Drive.items).flat().concat(Drive.results||[]).filter(Boolean);
      const ids = [...Drive.sel]; let ok = 0;
      for(let i=0;i<ids.length;i++){
        const f = all.find(x=>x.id===ids[i]); if(!f) continue;
        bar.querySelector("b").textContent = `Importando ${i+1} de ${ids.length}: ${f.title.slice(0,40)}…`;
        try{ await drvImport(f, ai); ok++; Drive.sel.delete(f.id); }catch(e){ toast(`Falhou: ${f.title} — ${e.code==="empty"?e.message:drvErrMsg(e)}`, true); }
      }
      Drive.busy = false; drawList(); toast(`${ok} mensagem(ns) importada(s) para a biblioteca.`);
    };
    $("#dvBatch").onclick = ()=>batch(true); $("#dvBatchRaw").onclick = ()=>batch(false);
  }
  function drawList(){
    const list = $("#dvList"); if(!list) return;
    let items = Drive.results || Drive.items[cur.id] || [];
    const folders = items.filter(isFolder).sort((a,b)=>a.title.localeCompare(b.title,"pt")), files = items.filter(f=>!isFolder(f)).sort((a,b)=>(b.modifiedTime||"").localeCompare(a.modifiedTime||""));
    list.innerHTML = (Drive.results?`<div class="row" style="justify-content:space-between;margin-bottom:10px"><b>${files.length} resultado(s) para “${esc(Drive.q)}”</b><button class="btn sm" id="dvBack">Voltar à pasta</button></div>`:"")
      + (folders.length?`<div class="grid g3" style="margin-bottom:14px">${folders.map(fileRow).join("")}</div>`:"")
      + (files.length?`<div class="grid" style="gap:8px">${files.map(fileRow).join("")}</div>`:"")
      + (!folders.length && !files.length ? `<div class="empty">Nada encontrado aqui.</div>`:"");
    $("#dvBack") && ($("#dvBack").onclick = ()=>{ Drive.results = null; Drive.q = ""; $("#dvQ").value = ""; drawList(); });
    drawSel();
  }
  drawShell();
  body.addEventListener("click", async e=>{
    const fo = e.target.closest("[data-open-folder]"); if(fo){ Drive.path.push({id:fo.dataset.openFolder, name:fo.dataset.name}); Drive.results=null; Drive.q=""; render(); return; }
    const sel = e.target.closest("[data-sel]"); if(sel){ sel.checked ? Drive.sel.add(sel.dataset.sel) : Drive.sel.delete(sel.dataset.sel); drawSel(); return; }
    const om = e.target.closest("[data-openmsg]"); if(om){ go("editor", om.dataset.openmsg); return; }
    const pr = e.target.closest("[data-preach]"); if(pr){ Present.startStage(pr.dataset.preach); return; }
    const sdy = e.target.closest("[data-study]"); if(sdy){ const all = Object.values(Drive.items).flat().concat(Drive.results||[]).filter(Boolean), f = all.find(x=>x.id===sdy.dataset.study); if(f) studyDriveImport(f, sdy); return; }
    const im = e.target.closest("[data-imp]"); if(im){
      if(Drive.busy) return;
      const all = Object.values(Drive.items).flat().concat(Drive.results||[]).filter(Boolean), f = all.find(x=>x.id===im.dataset.imp); if(!f) return;
      const ai = im.dataset.ai==="1";
      if(importedMsg(f.id) && !(await confirmBox("Esta ministração já foi importada. Substituir pela versão do Drive? A versão atual fica guardada em Versões.", "Substituir"))) return;
      if(ai && !Caps.ai) return toast("A IA não está disponível nesta visualização. Use Importar texto.", true);
      Drive.busy = true; busyBtn(im, true, ai?"Organizando…":"Lendo…");
      try{ const m = await drvImport(f, ai); Drive.busy = false; toast(`“${m.title}” importada: ${m.topics.length} tópicos.`); go("editor", m.id); }
      catch(err){ Drive.busy = false; busyBtn(im, false); toast(err.code==="empty"?err.message:(err.code==="bad_json"||err.code==="rate_limited"||err.code==="not_granted")?(err.message||"A IA não conseguiu organizar. Tente Importar texto."):drvErrMsg(err), true); }
    }
  });
  if(Drive.results) drawList(); else loadFolder(false);
  // descobre subpastas da raiz para a busca
  if(cur.id!==root.id && !Drive.items[root.id]) drvList(root.id).then(x=>{ Drive.items[root.id]=x; }).catch(()=>{});
};

/* ---------- Ajustes ---------- */
Views.ajustes = el => {
  const s = settings();
  el.innerHTML = `<div class="vhead"><div><h1>Ajustes</h1><p>Identidade, padrões de apresentação, cronômetro e dados.</p></div></div>
  <div class="grid g2">
    <div class="card" style="display:grid;gap:10px"><h3>Identidade no telão</h3>
      <label class="f">Nome exibido (tela de logo)<input class="in" data-s="church" value="${esc(s.church)}"></label>
      <label class="f">Linha de apoio<input class="in" data-s="tagline" value="${esc(s.tagline)}"></label>
      <label class="f">Logo (imagem)<input type="file" class="in" id="logoUp" accept="image/*"></label>
      ${s.logoImg && S.imgs[s.logoImg]?`<div class="row"><img src="${S.imgs[s.logoImg]}" alt="Logo" style="height:48px;border-radius:6px;background:repeating-conic-gradient(#2a3550 0 25%,#1b2438 0 50%) 0 0/12px 12px;padding:4px">${/^data:image\/jpeg/.test(S.imgs[s.logoImg])?`<span class="muted small" style="max-width:260px">Este logo foi guardado sem transparência. Envie o PNG de novo para tirar o fundo.</span>`:""}<button class="btn sm" id="logoRm">Remover logo</button></div>`:""}
    </div>
    <div class="card" style="display:grid;gap:10px"><h3>Padrões</h3>
      <label class="f">Tema dos slides<select class="in" data-s="theme">${Present.themeOptions(s.theme)}</select></label>
      <label class="f">Formato do equipamento<select class="in" data-s="format">${Present.FORMATS.map(f=>`<option value="${f[0]}" ${s.format===f[0]?"selected":""}>${f[1]}</option>`).join("")}</select></label>
      <label class="f">Versão bíblica padrão<select class="in" data-s="ver">${Object.entries(Bible.VERSIONS).map(([k,v])=>`<option value="${k}" ${s.ver===k?"selected":""}>${v.name}</option>`).join("")}</select></label>
      <p class="muted small" style="margin:0">Aparência do app: Estilo 00 · Atlas Vivo (papel branco, sempre claro). Os slides e o telão seguem o tema escolhido acima.</p>
    </div>
    <div class="card" style="display:grid;gap:10px"><h3>Logo PV nos slides</h3>
      <div class="row" style="gap:10px"><img src="${BRAND_PV.color}" alt="Símbolo PV colorido" style="height:44px;background:#fff;border:1px solid var(--line);border-radius:8px;padding:5px"><img src="${BRAND_PV.white}" alt="Símbolo PV branco" style="height:44px;background:#111111;border-radius:8px;padding:5px"><img src="${BRAND_PV.black}" alt="Símbolo PV preto" style="height:44px;background:#fff;border:1px solid var(--line);border-radius:8px;padding:5px"></div>
      <label class="f">Mostrar<select class="in" data-s="logoOn"><option value="all" ${s.logoOn==="all"?"selected":""}>Em todos os slides</option><option value="nocover" ${s.logoOn==="nocover"?"selected":""}>Em todos, menos na capa</option><option value="none" ${s.logoOn==="none"?"selected":""}>Não mostrar</option></select></label>
      <div class="grid g2" style="gap:8px"><label class="f">Fundo escuro<select class="in" data-s="logoDark"><option value="white" ${s.logoDark!=="color"?"selected":""}>Branco</option><option value="color" ${s.logoDark==="color"?"selected":""}>Colorido</option></select></label>
      <label class="f">Fundo claro<select class="in" data-s="logoLight"><option value="color" ${s.logoLight!=="black"?"selected":""}>Colorido</option><option value="black" ${s.logoLight==="black"?"selected":""}>Preto</option></select></label>
      <label class="f">Posição<select class="in" data-s="logoPos">${[["br","Canto inferior direito"],["bl","Canto inferior esquerdo"],["tr","Canto superior direito"],["tl","Canto superior esquerdo"]].map(([k,l])=>`<option value="${k}" ${s.logoPos===k?"selected":""}>${l}</option>`).join("")}</select></label>
      <label class="f">Tamanho<select class="in" data-s="logoSize">${[["2.4","Bem pequeno"],["3.4","Pequeno"],["4.6","Médio"]].map(([k,l])=>`<option value="${k}" ${String(s.logoSize)===k?"selected":""}>${l}</option>`).join("")}</select></label></div>
    </div>
    <div class="card" style="display:grid;gap:10px"><h3>Capa e aberturas</h3>
      <label class="f">Assinatura da capa<input class="in" data-s="signature" value="${esc(s.signature)}"></label>
      <label class="f">Fundo das aberturas de tópico<select class="in" data-s="openerBg"><option value="marca" ${s.openerBg!=="cena"?"selected":""}>Desenho da marca (azul-marinho)</option><option value="cena" ${s.openerBg==="cena"?"selected":""}>Cena profética da mensagem, escurecida</option></select></label>
    </div>
    <div class="card" style="display:grid;gap:10px"><h3>Cronômetro</h3>
      <label class="f">Fica amarelo em (% do tempo)<input class="in" type="number" min="10" max="95" data-s="warn" value="${s.warn}"></label>
      <label class="f">Fica vermelho em (% do tempo)<input class="in" type="number" min="20" max="99" data-s="bad" value="${s.bad}"></label>
      <p class="muted small" style="margin:0">Ao passar de 100%, a moldura do Palco e do retorno pisca em vermelho.</p>
    </div>
    <div class="card" style="display:grid;gap:10px"><h3>Seus dados</h3>
      <p class="muted small" style="margin:0">${Cloud.ready?"Sincronizado na sua conta: abra o PresenterPro em outro aparelho e tudo estará lá.":"Salvo só neste aparelho nesta visualização."}</p>
      <div class="row"><button class="btn" id="bkOut">${ic("dl")}Exportar backup</button><label class="btn" for="bkIn">${ic("upl")}Restaurar backup</label><input type="file" id="bkIn" accept=".json,.txt,application/json" hidden></div>
      <label class="f">Pasta do Drive com as ministrações (cole o link da pasta)<input class="in" id="drvRoot" value="https://drive.google.com/drive/folders/${esc(s.driveRoot.id)}"></label>
      <div class="row"><button class="btn" id="exHolyrics">${ic("file")}Textos para Holyrics / projeção</button></div>
    </div>
  </div>
  <p class="muted small" style="margin-top:20px">PresenterPro v1 · Bíblia Livre (CC BY) e NVA (acesso livre), via scrollmapper/bible_databases.</p>`;
  el.addEventListener("change", async e=>{
    const k = e.target.dataset.s;
    if(k){ let v = e.target.value; if(k==="warn"||k==="bad") v = Math.max(1, Math.min(99, +v||50)); if(k==="logoSize") v = +v; S.lib.settings = Object.assign(settings(), {[k]:v}); save("lib"); if(k==="appTheme"||k==="church") render(); }
    if(e.target.id==="logoUp" && e.target.files[0]){ const id = await storeImage(e.target.files[0], 900); S.lib.settings = Object.assign(settings(), {logoImg:id}); save("lib"); render(); toast("Logo atualizado."); }
    if(e.target.id==="bkIn" && e.target.files[0]){
      try{ const d = JSON.parse(await e.target.files[0].text()); if(!d.msgs) throw 0;
        if(!(await confirmBox(`Restaurar backup com ${Object.keys(d.msgs).length} mensagens? Mensagens com o mesmo código serão substituídas.`, "Restaurar"))) return;
        Object.values(d.msgs).forEach(m=>{ m.updated = Date.now(); S.msgs[m.id] = m; dirty.add("msg:"+m.id); });
        if(d.events){ S.events = Object.assign(S.events, d.events); dirty.add("events:"); }
        if(d.lib){ S.lib = Object.assign(S.lib, d.lib); dirty.add("lib:"); }
        if(d.imgs){ Object.assign(S.imgs, d.imgs); Object.keys(d.imgs).forEach(k=>dirty.add("img:"+k)); }
        flush(); render(); toast("Backup restaurado.");
      }catch(err){ toast("Arquivo de backup inválido.", true); }
    }
  });
  $("#drvRoot").onchange = e=>{ const m = e.target.value.match(/folders\/([\w-]{10,})/) || e.target.value.match(/^([\w-]{20,})$/); if(!m) return toast("Cole o link de uma pasta do Google Drive.", true); S.lib.settings = Object.assign(settings(), {driveRoot:{id:m[1], name:"Pasta do Drive", parent:"Google Drive"}}); Drive.path = null; Drive.items = {}; save("lib"); toast("Pasta do Drive atualizada."); };
  $("#logoRm") && ($("#logoRm").onclick = ()=>{ S.lib.settings = Object.assign(settings(), {logoImg:""}); save("lib"); render(); });
  $("#bkOut").onclick = ()=> download(`presenterpro-backup-${todayISO()}.json`, JSON.stringify({app:"PresenterPro", v:1, at:new Date().toISOString(), msgs:Object.fromEntries(Object.entries(S.msgs).filter(([k,m])=>!m.ex)), events:S.events, lib:S.lib, imgs:S.imgs}));
  $("#exHolyrics").onclick = ()=>{ const m = curMsg() || msgList()[0]; if(!m) return toast("Crie uma mensagem primeiro.", true); download(slug(m.title)+"-holyrics.txt", Present.slidesAsText(m)); };
};

/* ================= Inicialização ================= */
document.addEventListener("click", e=>{
  const g = e.target.closest("[data-go]"); if(g && Views[g.dataset.go]){ e.preventDefault(); go(g.dataset.go); }
});
$("#menuBtn").onclick = ()=>$("#side").classList.toggle("open");
$("#liveBtn").onclick = ()=>Present.pickAndStart();
$("#mLive").onclick = ()=>Present.pickAndStart();
function toggleFs(){
  const d = document, el = d.documentElement;
  try{
    if(d.fullscreenElement || d.webkitFullscreenElement){ (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if(!req) return toast("Este aparelho não permite tela cheia aqui. No iPhone e iPad, use o PresenterPro pelo computador ou adicione-o à tela de início.", true);
    const r = req.call(el); if(r && r.catch) r.catch(()=>toast("O navegador recusou a tela cheia. Tente de novo pelo botão.", true));
  }catch(e){ toast("Este aparelho não permite tela cheia aqui.", true); }
}
$("#fsBtn").onclick = toggleFs; $("#mFs").onclick = toggleFs;
/* No alto de cada tela: ☰ esconde ou mostra o menu lateral (fica guardado neste aparelho) e ⤢ abre a tela cheia, o mesmo botão do Palco */
const isFs = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
function focusBtns(force){
  const h = $("#main .vhead"); if(!h) return;
  const old = h.querySelector(".fsfabs"); if(old){ if(!force) return; old.remove(); }
  const fs = isFs(), nm = !!UI.noMenu;
  h.insertAdjacentHTML("beforeend", `<span class="fsfabs"><button type="button" class="fsfab ${nm?"on":""}" data-menu title="${nm?"Mostrar o menu":"Esconder o menu e ficar só com esta tela"}" aria-label="${nm?"Mostrar o menu":"Esconder o menu"}" aria-pressed="${nm}">☰</button><button type="button" class="fsfab ${fs?"on":""}" data-fs title="${fs?"Sair da tela cheia":"Tela cheia"}" aria-label="${fs?"Sair da tela cheia":"Tela cheia"}" aria-pressed="${fs}">⤢</button></span>`);
}
function setMenuHidden(on){ UI.noMenu = !!on; LS.set("pp.nomenu", UI.noMenu); $("#app").classList.toggle("nomenu", UI.noMenu); $("#side").classList.remove("open"); focusBtns(true); }
setMenuHidden(LS.get("pp.nomenu") === true);
["fullscreenchange","webkitfullscreenchange"].forEach(ev=>document.addEventListener(ev, ()=>{ const t = $("#fsTxt"); if(t) t.textContent = isFs() ? "Sair da tela cheia" : "Tela cheia"; focusBtns(true); }));
document.addEventListener("click", e=>{
  if(e.target.closest("button[data-fs]")){ toggleFs(); return; }
  if(e.target.closest("button[data-menu]")){ setMenuHidden(!UI.noMenu); return; }
  if($("#side").classList.contains("open") && !e.target.closest("#side") && !e.target.closest("#menuBtn")) $("#side").classList.remove("open");
});

/* mensagens preparadas fora do app (inbox.json) entram uma vez na biblioteca */
async function loadInbox(){
  try{
    const r = await fetch("inbox.json", {cache:"no-store"}); if(!r.ok) return;
    const list = await r.json(); if(!Array.isArray(list)) return;
    const done = LS.get("pp.inbox") || []; let n = 0;
    for(const m of list){
      if(!m || !m.id || done.includes(m.id)) continue;
      done.push(m.id);
      if(!S.msgs[m.id]){ S.msgs[m.id] = m; dirty.add("msg:"+m.id); n++; }
    }
    LS.set("pp.inbox", done);
    if(n){ saveLocal(); flush(); render(); toast(n===1 ? "Nova mensagem na biblioteca: "+list.find(x=>S.msgs[x.id])?.title : n+" mensagens novas na biblioteca."); }
  }catch(e){ console.warn("inbox", e); }
}
function boot(){
  loadLocal();
  if(!Object.keys(S.msgs).length){ const ex = exampleMsg(); S.msgs[ex.id] = ex; hydrateVerses(ex).then(()=>{ if(UI.view==="inicio") render(); }); }
  UI.cur = UI.cur || msgList()[0]?.id || null;
  const bm = $("#brandMark"); if(bm) bm.src = BRAND_PV.white;
  if(Present.routeFromHash()) return;
  render();
  initCloud().finally(loadInbox); initCaps();
  Bible.load(settings().ver).catch(()=>{});
}
window.addEventListener("hashchange", ()=>Present.routeFromHash());
window.addEventListener("DOMContentLoaded", boot);
