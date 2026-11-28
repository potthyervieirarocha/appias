/* PresenterPro · site de projeção (fora do Claude): Palco e telão se falam sem conta.
   Transmissão: dois servidores MQTT públicos ao mesmo tempo (se um cair, o outro segue). O conteúdo vai CIFRADO com uma chave
   tirada do código de 6 dígitos: quem não tem o código não lê nada. A última situação fica guardada no servidor, então
   um telão que abre depois recebe o slide atual na hora. */
"use strict";
const Relay = (()=>{
  const DEF = ["wss://broker.hivemq.com:8884/mqtt", "wss://broker.emqx.io:8084/mqtt"];
  const brokers = () => { try{ const v = JSON.parse(localStorage.getItem("pp.brokers")); if(Array.isArray(v) && v.length) return v; }catch(e){} return DEF; };
  const LIBS = ["https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js", "https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js"];
  let lib = null;
  function loadLib(){
    if(window.mqtt) return Promise.resolve(window.mqtt);
    return lib || (lib = new Promise((ok, no)=>{ let i = 0; const next = ()=>{ if(i >= LIBS.length){ lib = null; return no(new Error("mqtt")); } const s = document.createElement("script"); s.src = LIBS[i++]; s.onload = ()=>ok(window.mqtt); s.onerror = ()=>{ s.remove(); next(); }; document.head.appendChild(s); }; next(); }));
  }
  const keys = {};
  function keyFor(code){
    return keys[code] || (keys[code] = (async ()=>{
      const enc = new TextEncoder(), base = await crypto.subtle.importKey("raw", enc.encode("presenterpro:" + code), "PBKDF2", false, ["deriveBits"]);
      const b = new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2", salt:enc.encode("pp-telao-v1"), iterations:120000, hash:"SHA-256"}, base, 512));
      const key = await crypto.subtle.importKey("raw", b.slice(0,32), "AES-GCM", false, ["encrypt","decrypt"]);
      return {key, topic:"presenterpro/v1/" + [...b.slice(32,46)].map(x=>x.toString(16).padStart(2,"0")).join("")};
    })());
  }
  const b64 = u => { let s = ""; for(let i=0;i<u.length;i+=0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i+0x8000)); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c=>c.charCodeAt(0));
  async function z(u, dir){ if(!window.CompressionStream) return null; const S = dir ? new CompressionStream("deflate-raw") : new DecompressionStream("deflate-raw"); return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer()); }
  async function seal(key, obj){
    let raw = new TextEncoder().encode(JSON.stringify(obj)), flag = 0;
    try{ const c = await z(raw, true); if(c && c.length < raw.length){ raw = c; flag = 1; } }catch(e){}
    const iv = crypto.getRandomValues(new Uint8Array(12)), ct = new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM", iv}, key, raw));
    return flag + "." + b64(iv) + "." + b64(ct);
  }
  async function open_(key, txt){
    const [flag, iv, ct] = String(txt).split("."); let raw = new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM", iv:unb64(iv)}, key, unb64(ct)));
    if(flag==="1") raw = await z(raw, false);
    return JSON.parse(new TextDecoder().decode(raw));
  }
  /* open(código, aoReceber(tipo, dados) | null, aoMudarConexão(ok), semRede()) → {send(tipo, dados), close()} */
  function open(code, onMsg, onLink, onFail){
    let closed = false, clients = [], kp = null;
    const last = {}, up = new Set();
    const tell = () => { try{ onLink && onLink(up.size > 0); }catch(e){} };
    const failT = setTimeout(()=>{ if(!up.size && !closed){ try{ onFail && onFail(); }catch(e){} } }, 15000);
    (async ()=>{
      try{
        kp = await keyFor(code); const mqtt = await loadLib(); if(closed) return;
        clients = brokers().map(url=>{
          const c = mqtt.connect(url, {clientId:"pp_" + Math.random().toString(16).slice(2,12), reconnectPeriod:3000, connectTimeout:9000, keepalive:25, clean:true});
          c.on("connect", ()=>{ up.add(c); tell(); if(onMsg) c.subscribe(kp.topic + "/#", {qos:0}); for(const k in last) c.publish(kp.topic + "/" + k, last[k], {qos:0, retain:true}); });
          const down = ()=>{ if(up.delete(c)) tell(); };
          c.on("close", down); c.on("offline", down); c.on("error", ()=>{});
          if(onMsg) c.on("message", async (t, payload)=>{ if(closed) return; const kind = t.slice(kp.topic.length + 1); try{ onMsg(kind, await open_(kp.key, payload.toString())); }catch(e){ /* não é deste código */ } });
          return c;
        });
      }catch(e){ console.warn("relay", e); clearTimeout(failT); try{ onFail && onFail(); }catch(_){} }
    })();
    const queue = {}; let busy = false;
    async function pump(){
      if(busy || !kp) return; busy = true;
      try{ for(;;){ const k = Object.keys(queue)[0]; if(k===undefined) break; const v = queue[k]; delete queue[k];
        const txt = await seal(kp.key, v); last[k] = txt; up.forEach(c=>c.publish(kp.topic + "/" + k, txt, {qos:0, retain:true})); } }
      finally{ busy = false; }
    }
    const wait = setInterval(()=>{ if(kp){ clearInterval(wait); pump(); } }, 200);
    return {
      send(kind, data){ if(closed) return; queue[kind] = data; pump(); },
      close(){ closed = true; clearInterval(wait); clearTimeout(failT); clients.forEach(c=>{ try{ c.end(true); }catch(e){} }); }
    };
  }
  return {open};
})();
window.Relay = Relay;

/* ---------- a mensagem chega do Claude dentro do link (#pp=…) e o Palco abre aqui ---------- */
const SiteIn = { pending:null };
(function(){
  const h = location.hash || "";
  if(h.startsWith("#pp=")){ SiteIn.pending = h.slice(4); try{ history.replaceState(null, "", location.pathname + location.search); }catch(e){ location.hash = ""; } }
})();
async function siteUnpack(s){
  const z = s[0], b = s.slice(1).replace(/-/g,"+").replace(/_/g,"/"); let u = Uint8Array.from(atob(b + "===".slice((b.length + 3) % 4)), c=>c.charCodeAt(0));
  if(z==="z") u = new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
  return JSON.parse(new TextDecoder().decode(u));
}
async function siteImport(){
  if(!SiteIn.pending) return false;
  const p = await siteUnpack(SiteIn.pending); SiteIn.pending = null;
  if(!p || !p.msg || !p.msg.id) throw new Error("pacote vazio");
  // o site guarda só a mensagem que está sendo pregada (as anteriores saem deste aparelho)
  for(const k of Object.keys(S.msgs)) delete S.msgs[k];
  S.imgs = Object.assign({}, p.imgs || {});
  S.msgs[p.msg.id] = p.msg;
  // o estudo completo vem junto, para a janela do Estudo no Palco
  try{ Object.keys(S.studies||{}).forEach(k=>{ delete S.studies[k]; if(typeof studyLocal==="function") studyLocal(k); }); if(p.study && p.study.parts){ S.studies[p.msg.id] = Object.assign({}, p.study, {id:p.msg.id}); studyLocal(p.msg.id); } }catch(e){ console.warn(e); }
  S.lib.settings = Object.assign({}, S.lib.settings, p.settings || {}, {liveCode: p.code || (p.settings||{}).liveCode});
  saveLocal(); UI.cur = p.msg.id;
  return p.msg.id;
}
window.addEventListener("DOMContentLoaded", ()=>{
  document.body.classList.add("site");
  if(SiteIn.pending){
    siteImport().then(id=>{ if(id) Present.startStage(id); }).catch(e=>{ console.warn(e); toast("Não consegui abrir a mensagem que veio do Claude. Toque de novo em Pregar no PresenterPro.", true); });
  }
});

/* ---------- página inicial do site: só o que a projeção precisa ---------- */
Views.inicio = el => {
  const m = msgList()[0], code = settings().liveCode;
  const kinds = [["telao","Telão","tela limpa para o público"],["pagina","Telão em página web","ocupa a janela inteira, com calibração da parede (tecla C)"],["adaptavel","Telão adaptável","preenche a tela toda em qualquer resolução"],["retorno","Retorno de palco","relógio, slide atual e próximo"],["faixa","Faixa para transmissão","fundo verde para o OBS"]];
  el.innerHTML = `<div class="vhead"><div><div class="eyebrow">PresenterPro</div><h1>Projeção</h1><p>Abra a tela da projeção e digite o código que o pregador mostrar. Não precisa de conta nem de login.</p></div></div>
    <div class="grid g2">
      <div class="card"><h3>Este computador vai mostrar…</h3><div class="grid" style="gap:8px">${kinds.map(([k,l,d])=>`<a class="btn" href="#${k}" style="justify-content:flex-start;padding:12px;white-space:normal;text-align:left;text-decoration:none">${ic("cast")}<span><b>${l}</b> · ${d}</span></a>`).join("")}</div>
        <p class="muted small" style="margin:10px 0 0">Depois de abrir: clique na tela ou aperte <b>F</b> para tela cheia.</p></div>
      ${m ? `<div class="card"><h3>Palco deste aparelho</h3><p style="margin:0 0 6px"><b>${esc(m.title)}</b></p><p class="muted small" style="margin:0 0 10px">Código ${code ? code.slice(0,3)+" "+code.slice(3) : ""}</p><button class="btn gold" type="button" data-sitepreach="${m.id}">${ic("play")}Abrir o Palco</button></div>` : `<div class="card"><h3>Para o pregador</h3><p class="muted small" style="margin:0">O Palco abre por aqui sozinho quando você toca em <b>Pregar</b> no PresenterPro, dentro do Claude.</p></div>`}
    </div>`;
  const b = el.querySelector("[data-sitepreach]"); if(b) b.onclick = ()=>Present.startStage(b.dataset.sitepreach);
};
