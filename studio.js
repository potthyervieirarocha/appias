/* PresenterPro · Estúdio de imagem profética: direção artística → geração no Krea → acabamento e exportação */
"use strict";
const Studio = (()=>{
const TARGETS = {
  ultra:{label:"Telão projetado 3480×1080 (29:9)", w:3480, h:1080, ratio:"29:9", krea:"21:9 (o mais largo disponível)", app:[2320,720]},
  hd:{label:"16:9 · 3840×2160 (4K)", w:3840, h:2160, ratio:"16:9", krea:"16:9", app:[1600,900]},
  fhd:{label:"16:9 · 1920×1080", w:1920, h:1080, ratio:"16:9", krea:"16:9", app:[1600,900]}
};
const STANDARD = `PADRÃO OBRIGATÓRIO: aparência de filme bíblico de grande produção; arquitetura, vestes e objetos historicamente coerentes com o relato bíblico; iluminação volumétrica cinematográfica; profundidade atmosférica em camadas; anatomia realista quando houver pessoas (sem rostos de Jesus ou representação humana de Deus); acabamento fotorrealista, nunca ilustração genérica, desenho, videogame ou fantasia; composição pensada para telão ultra-wide, com o ponto focal no centro e as laterais ricas em atmosfera, sem elementos importantes nas bordas.`;

/* Etapa 1 · direção artística */
async function direction(m, target){
  const T = TARGETS[target];
  const brand = "sombras em azul-marinho profundo (#061837), brilhos em azul (#3B85F7) e azul-claro (#7BDCFB), laranja (#E9552A) apenas como brasa ou reflexo pontual; luz quente dourada quando o tema pedir glória ou presença";
  const scene = m.scene && m.scene.params ? m.scene.params : null;
  const d = await ask(`Você é diretor de arte de cenas bíblicas para o telão de uma igreja e escreve prompts para geradores de imagem de alto nível (Krea, Flux, Firefly, Midjourney).
Escreva prompts seguindo estas regras de prompt profissional:
- Prosa coerente como nota de direção de cinema, NUNCA lista de palavras-chave.
- Estrutura: sujeito/ponto focal concreto → ação ou estado → cenário com detalhe e hora do dia → composição (enquadramento, câmera, onde fica o foco) → iluminação e atmosfera (direção, qualidade, temperatura) → estilo (comece com "Photorealistic cinematic still", lente, gradação de cor).
- Descreva o que deve aparecer em termos positivos; restrições absolutas (sem marca d'água, sem logos, sem texto extra) ficam numa frase no final.
- Texto na imagem: só na versão com título; texto literal entre aspas duplas, com a instrução de renderizar exatamente uma vez, centralizado no terço superior, com margens seguras.
- Proporção no final do prompt.
${STANDARD}
Paleta de identidade do pregador: ${brand}.
Contexto da cena: deve ser profética e contextualizada ao tema, ao título e ao texto-base, comunicando presença de Deus, santidade e esperança, nunca terror. ${scene ? `Direção sugerida pela análise interna: terreno ${scene.terrain}, manifestação ${scene.focal}, estrutura ${scene.structure}.` : ""}
Escreva os prompts em INGLÊS (os geradores entendem melhor), exceto o texto literal do título e da assinatura, que fica em português exatamente como indicado.
Responda SOMENTE com JSON:
{"conceito":"uma frase em português explicando a cena","fundo":"prompt completo SEM nenhum texto na imagem, com espaço escuro e limpo no terço superior para o título ser aplicado depois","comTitulo":"prompt completo COM o título \\"${coverTitleOf(m)}\\" em letras monumentais com serifa e acabamento metálico ${scene && scene.titleTone==="prata" ? "prateado" : "dourado"}, e logo abaixo a assinatura \\"${settings().signature}\\" em sem serifa elegante","proporcao":"${T.ratio}"}
PREGAÇÃO:
Título: ${m.title}
Texto-base: ${m.baseText} ${m.baseTextBody ? "— " + m.baseTextBody.slice(0,600) : ""}
Ideia central: ${plainText(m.proposition)}
Tópicos: ${m.topics.map(t=>t.title).join("; ")}`, {json:true, tier:"complex"});
  const ar = T.ratio==="29:9" ? "Ultra-wide panoramic composition, aspect ratio 21:9 or wider, designed to be extended to 29:9 (3480×1080)." : "Aspect ratio 16:9.";
  const fix = s => String(s||"").includes("spect ratio") ? s : `${s}\n\n${ar}`;
  return {conceito:d.conceito||"", fundo:fix(d.fundo), comTitulo:fix(d.comTitulo), target, at:Date.now()};
}
function coverTitleOf(m){ return (m.scene && m.scene.params && m.scene.params.coverTitle) || Scene.coverTitle(m.title); }

/* Etapa 3 · acabamento */
function loadFile(f){ return new Promise((ok,no)=>{ const u = URL.createObjectURL(f), im = new Image(); im.onload = ()=>ok(im); im.onerror = ()=>no(new Error("Não consegui abrir essa imagem.")); im.src = u; }); }
function finish(img, opt, W, H){
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const ctx = c.getContext("2d"); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
  const ir = img.width/img.height, tr = W/H, z = opt.zoom || 1;
  // enquadramento: "cobrir" corta; "estender" mantém a imagem inteira e completa as laterais
  let dw, dh;
  if(opt.fit==="extend" && ir < tr){ dh = H*z; dw = dh*ir; }
  else { if(ir > tr){ dh = H*z; dw = dh*ir; } else { dw = W*z; dh = dw/ir; } }
  const dx = (W-dw) * (opt.px ?? .5), dy = (H-dh) * (opt.py ?? .5);
  if(opt.fit==="extend" && dw < W){
    // laterais: espelho da imagem, desfocado por redução e ampliação (funciona em qualquer navegador)
    const q = 24, sw = Math.max(2, Math.round(W/q)), sh = Math.max(2, Math.round(H/q)), sc = document.createElement("canvas"); sc.width = sw; sc.height = sh; const sx = sc.getContext("2d");
    const k = sw/W; sx.save(); sx.translate(dx*k, 0); sx.scale(-1, 1); sx.drawImage(img, 0, 0, img.width*.5, img.height, 0, dy*k, dw*.5*k, dh*k); sx.restore();
    sx.save(); sx.translate((dx+dw)*k, 0); sx.scale(-1, 1); sx.drawImage(img, img.width*.5, 0, img.width*.5, img.height, -dw*.5*k, dy*k, dw*.5*k, dh*k); sx.restore();
    sx.fillStyle = "rgba(3,12,30,.28)"; sx.fillRect(0,0,sw,sh);
    ctx.drawImage(sc, 0, 0, W, H);
    ctx.drawImage(img, dx, dy, dw, dh);
    // costura: transição suave entre a imagem e a extensão
    const seam = W*.03;
    [[dx, 1],[dx+dw, -1]].forEach(([x, dir])=>{ const g = ctx.createLinearGradient(x, 0, x + dir*seam, 0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0)"); });
    const blend = document.createElement("canvas"); blend.width = sw; blend.height = sh; blend.getContext("2d").drawImage(ctx.canvas, 0, 0, sw, sh);
    [[dx, 1],[dx+dw, -1]].forEach(([x, dir])=>{ ctx.save(); ctx.beginPath(); ctx.rect(dir>0 ? x : x-seam, 0, seam, H); ctx.clip(); const g = ctx.createLinearGradient(x, 0, x+dir*seam, 0); ctx.globalAlpha = .85; ctx.drawImage(blend, 0, 0, W, H); ctx.restore(); });
  } else ctx.drawImage(img, dx, dy, dw, dh);
  // gradação de cor em pixels (exposição, contraste, saturação)
  if(opt.exposure || opt.contrast || opt.saturation){
    const id = ctx.getImageData(0,0,W,H), d = id.data, ex = 1+(opt.exposure||0), ct = 1+(opt.contrast||0), sa = 1+(opt.saturation||0);
    for(let i=0;i<d.length;i+=4){ let r = d[i]*ex, g = d[i+1]*ex, b = d[i+2]*ex; r = (r-128)*ct+128; g = (g-128)*ct+128; b = (b-128)*ct+128; const l = .2126*r+.7152*g+.0722*b; r = l+(r-l)*sa; g = l+(g-l)*sa; b = l+(b-l)*sa; d[i] = r<0?0:r>255?255:r; d[i+1] = g<0?0:g>255?255:g; d[i+2] = b<0?0:b>255?255:b; }
    ctx.putImageData(id, 0, 0);
  }
  if(opt.warmth){ ctx.save(); ctx.globalCompositeOperation = "soft-light"; ctx.fillStyle = opt.warmth > 0 ? `rgba(255,170,80,${opt.warmth*.6})` : `rgba(60,120,255,${-opt.warmth*.6})`; ctx.fillRect(0,0,W,H); ctx.restore(); }
  if(opt.brand){ ctx.save(); ctx.globalCompositeOperation = "multiply"; const g = ctx.createLinearGradient(0,0,0,H); g.addColorStop(0, `rgba(6,24,55,${opt.brand*.55})`); g.addColorStop(.6, `rgba(20,60,140,${opt.brand*.18})`); g.addColorStop(1, `rgba(6,24,55,${opt.brand*.5})`); ctx.fillStyle = g; ctx.fillRect(0,0,W,H); ctx.restore(); }
  if(opt.titleSpace){ const g = ctx.createLinearGradient(0,0,0,H*.5); g.addColorStop(0, `rgba(3,12,30,${opt.titleSpace*.7})`); g.addColorStop(1, "rgba(3,12,30,0)"); ctx.fillStyle = g; ctx.fillRect(0,0,W,H*.5); }
  if(opt.vignette){ const g = ctx.createRadialGradient(W/2, H*.55, Math.min(W,H)*.3, W/2, H*.55, Math.max(W,H)*.72); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, `rgba(3,12,30,${opt.vignette})`); ctx.fillStyle = g; ctx.fillRect(0,0,W,H); }
  return c;
}
function toJpegUnder(canvas, maxBytes){ let q = .86, url = canvas.toDataURL("image/jpeg", q); while(url.length*.75 > maxBytes && q > .45){ q -= .07; url = canvas.toDataURL("image/jpeg", q); } return url; }
function storeData(url){ const id = uid("img"); S.imgs[id] = url; try{ localStorage.setItem("pp.img."+id, url); }catch(e){} save("img", id); return id; }

/* janela do estúdio */
function open(m){
  const st = { step:1, target: m.format==="29:9" ? "ultra" : "hd", dir: m.studio && m.studio.dir || null, img:null, file:null, opt:{fit:"cover", zoom:1, px:.5, py:.5, exposure:0, contrast:.06, saturation:.04, warmth:0, brand:.25, titleSpace:.35, vignette:.35} };
  const md = modal(`<div class="row" style="justify-content:space-between;margin-bottom:6px"><h2>${ic("img")} Estúdio de imagem profética</h2><button class="btn" data-close>Fechar</button></div>
    <div class="ststeps" id="stSteps"></div><div id="stBody"></div>`, null, "wide");
  const body = $("#stBody", md);
  const steps = () => { $("#stSteps", md).innerHTML = [["1","Direção artística"],["2","Gerar no Krea"],["3","Acabamento e exportação"]].map(([n,l])=>`<button class="stp ${st.step==+n?"on":""} ${st.step>+n?"ok":""}" data-step="${n}"><b>${n}</b>${l}</button>`).join(""); };
  $("#stSteps", md).onclick = e=>{ const b = e.target.closest("[data-step]"); if(b){ st.step = +b.dataset.step; draw(); } };
  async function copy(t, label){ try{ await navigator.clipboard.writeText(t); toast(label||"Prompt copiado."); return true; }catch(e){ toast("Não consegui copiar aqui. Selecione o texto e copie.", true); return false; } }
  function draw(){
    steps();
    if(st.step===1){
      body.innerHTML = `<p class="muted small" style="margin-top:0">A IA estuda a pregação e escreve a direção de arte no padrão de filme bíblico de grande produção: ponto focal, composição, luz volumétrica, paleta da sua marca e o formato do telão.</p>
      <div class="row"><label class="f" style="min-width:260px">Formato final<select class="in" id="stTarget">${Object.entries(TARGETS).map(([k,t])=>`<option value="${k}" ${st.target===k?"selected":""}>${t.label}</option>`).join("")}</select></label>
      <button class="btn gold" id="stGo" style="align-self:flex-end">${ic("spark")}${st.dir?"Refazer a direção":"Criar a direção de arte"}</button></div>
      <div id="stDir" style="margin-top:14px">${st.dir ? dirCard() : ""}</div>`;
      $("#stTarget", body).onchange = e=>{ st.target = e.target.value; };
      $("#stGo", body).onclick = async ()=>{
        if(!Caps.ai) return toast("A IA não está disponível nesta visualização.", true);
        const b = $("#stGo", body); busyBtn(b, true, "Dirigindo a cena…");
        try{ if(!m.scene) m.scene = {params: await Scene.contextualize(m)}; st.dir = await direction(m, st.target); m.studio = Object.assign(m.studio||{}, {dir:st.dir}); save("msg", m.id); draw(); }
        catch(e){ busyBtn(b, false); aiErr(e); }
      };
      bindDir();
    }
    if(st.step===2){
      const T = TARGETS[st.target];
      body.innerHTML = `${!st.dir?`<div class="empty">Crie a direção de arte na etapa 1 primeiro.</div>`:`
      <div class="grid g2">
        <div class="card"><h3>Como gerar no Krea</h3><ol class="small" style="margin:0;padding-left:18px;line-height:1.75">
          <li>Copie o prompt (recomendo a versão <b>só fundo</b>: o título entra pelos slides, sempre nítido e sem erro de grafia).</li>
          <li>Abra o Krea e escolha um modelo fotorrealista de alto nível (Krea 1 ou Flux).</li>
          <li>Proporção: <b>${esc(T.krea)}</b>. Resolução: a maior disponível.</li>
          <li>Gere 4 variações, escolha a melhor e, se o Krea oferecer, use o <b>Enhance/Upscale</b> antes de baixar.</li>
          <li>Volte aqui e envie a imagem na etapa 3.</li></ol>
          <div class="row" style="margin-top:12px"><button class="btn gold" id="cpBg">${ic("copy")}Copiar prompt só fundo</button><button class="btn" id="cpTt">${ic("copy")}Copiar prompt com título</button></div>
          <p style="margin:12px 0 0"><a class="btn pri" href="https://www.krea.ai/image" target="_blank" rel="noopener">Abrir o Krea</a></p>
          <p class="muted small" style="margin:8px 0 0">Se o link não abrir aqui, acesse krea.ai no navegador e cole o prompt.</p></div>
        <div class="card"><h3>Conferência antes de baixar</h3><ul class="small" style="margin:0;padding-left:18px;line-height:1.7">
          <li>Parece cena de filme bíblico, não ilustração?</li><li>Arquitetura e objetos coerentes com o texto?</li><li>Luz com direção clara e feixes visíveis?</li><li>Ponto focal no centro, laterais sem elementos cortados?</li><li>Se houver título na imagem: grafia exata, uma vez só?</li></ul>
          <p class="muted small" style="margin:10px 0 0">${T.ratio==="29:9" ? "Os geradores costumam ir até 21:9. Na etapa 3 o PresenterPro completa a largura até 29:9 com extensão das laterais; para uma extensão gerada por IA, use o Expandir Generativo do Adobe Firefly." : ""}</p></div>
      </div>`}`;
      if(st.dir){ $("#cpBg", body).onclick = ()=>copy(st.dir.fundo, "Prompt do fundo copiado. Cole no Krea."); $("#cpTt", body).onclick = ()=>copy(st.dir.comTitulo, "Prompt com título copiado. Cole no Krea."); }
    }
    if(st.step===3) drawFinish();
  }
  function dirCard(){
    const d = st.dir;
    return `<div class="card" style="border-left:4px solid var(--champ)"><span class="eyebrow">Conceito</span><div style="font:600 16px/1.45 var(--display);margin:6px 0 10px">${esc(d.conceito)}</div>
      <div class="row"><button class="btn sm gold" id="dCpBg">${ic("copy")}Copiar prompt só fundo</button><button class="btn sm" id="dCpTt">${ic("copy")}Copiar prompt com título</button><button class="btn sm ghost" id="dShow">Ver os prompts</button><button class="btn sm pri" id="dNext">Ir para o Krea</button></div>
      <div id="dTxt" hidden style="margin-top:10px"><div class="eyebrow">Só fundo</div><div class="ai-out" style="max-height:200px">${esc(d.fundo)}</div><div class="eyebrow" style="margin-top:8px">Com título</div><div class="ai-out" style="max-height:200px">${esc(d.comTitulo)}</div></div></div>`;
  }
  function bindDir(){
    if(!st.dir) return;
    $("#dCpBg", body).onclick = ()=>copy(st.dir.fundo, "Prompt do fundo copiado.");
    $("#dCpTt", body).onclick = ()=>copy(st.dir.comTitulo, "Prompt com título copiado.");
    $("#dShow", body).onclick = ()=>{ $("#dTxt", body).hidden = !$("#dTxt", body).hidden; };
    $("#dNext", body).onclick = ()=>{ st.step = 2; draw(); };
  }
  function drawFinish(){
    const T = TARGETS[st.target], o = st.opt;
    const sl = (k, l, min, max, step) => `<label class="f">${l}<input type="range" min="${min}" max="${max}" step="${step}" data-o="${k}" value="${o[k]}"></label>`;
    body.innerHTML = `<div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(260px,1fr);gap:16px">
      <div><div id="fPrev" class="fprev" style="aspect-ratio:${T.w}/${T.h}">${st.img?"":`<label for="fIn" class="fdrop">${ic("upl")}<b>Enviar a imagem gerada no Krea</b><span class="small muted">PNG ou JPG, na maior resolução que você baixou</span></label>`}</div>
        <input type="file" id="fIn" accept="image/*" hidden>
        <div class="small muted" id="fInfo" style="margin-top:8px"></div></div>
      <div class="card inspector" style="align-content:start">
        <label class="f">Formato final<select class="in" id="fTarget">${Object.entries(TARGETS).map(([k,t])=>`<option value="${k}" ${st.target===k?"selected":""}>${t.label}</option>`).join("")}</select></label>
        <div class="seg"><button data-fit="cover" class="${o.fit==="cover"?"on":""}">Cortar para preencher</button><button data-fit="extend" class="${o.fit==="extend"?"on":""}">Estender laterais</button></div>
        ${sl("zoom","Zoom",1,1.6,.01)}${sl("px","Posição horizontal",0,1,.01)}${sl("py","Posição vertical",0,1,.01)}
        ${sl("exposure","Exposição",-.3,.3,.01)}${sl("contrast","Contraste",-.2,.4,.01)}${sl("saturation","Saturação",-.4,.4,.01)}${sl("warmth","Temperatura (frio ↔ quente)",-.4,.4,.01)}
        ${sl("brand","Tom da marca (azul-marinho)",0,1,.01)}${sl("titleSpace","Espaço escuro para o título",0,1,.01)}${sl("vignette","Vinheta",0,.8,.01)}
        <label class="btn sm" for="fIn">${ic("upl")}${st.img?"Trocar imagem":"Enviar imagem"}</label>
      </div></div>
      <div class="acts"><button class="btn" id="fExport" ${st.img?"":"disabled"}>${ic("dl")}Baixar ${T.w}×${T.h}</button><button class="btn gold" id="fApply" ${st.img?"":"disabled"}>${ic("check")}Usar na capa</button><button class="btn" id="fApplyAll" ${st.img?"":"disabled"}>Usar na capa e nas aberturas</button></div>`;
    $("#fIn", body).onchange = async e=>{ const f = e.target.files[0]; if(!f) return; try{ st.img = await loadFile(f); st.file = f.name; drawFinish(); }catch(err){ toast(err.message, true); } };
    $("#fTarget", body).onchange = e=>{ st.target = e.target.value; drawFinish(); };
    $$("[data-fit]", body).forEach(b=>b.onclick = ()=>{ o.fit = b.dataset.fit; drawFinish(); });
    $$("[data-o]", body).forEach(r=>r.oninput = ()=>{ o[r.dataset.o] = +r.value; preview(); });
    $("#fExport", body).onclick = exportFull; $("#fApply", body).onclick = ()=>apply(false); $("#fApplyAll", body).onclick = ()=>apply(true);
    preview();
  }
  let pvT = null;
  function preview(){
    clearTimeout(pvT); pvT = setTimeout(()=>{
      if(!st.img) return;
      const T = TARGETS[st.target], pw = 1160, ph = Math.round(pw*T.h/T.w), c = finish(st.img, st.opt, pw, ph);
      c.style.width = "100%"; c.style.height = "auto"; c.style.borderRadius = "8px"; const box = $("#fPrev", body); box.innerHTML = ""; box.appendChild(c);
      const scale = Math.max(T.w/st.img.width, T.h/st.img.height) * (st.opt.zoom||1);
      $("#fInfo", body).innerHTML = `Original: ${st.img.width}×${st.img.height} px · Saída: <b>${T.w}×${T.h} px</b>. ${scale > 1.05 ? `<span style="color:var(--warn)">Ampliação de ${scale.toFixed(1).replace(".",",")}×: o arquivo terá ${T.w}×${T.h}, mas os detalhes não equivalem a uma geração nativa nessa resolução. Para máxima nitidez, use o Upscale do Krea antes de baixar.</span>` : `Sem ampliação: resolução nativa suficiente.`}`;
    }, 60);
  }
  async function exportFull(){
    const T = TARGETS[st.target], b = $("#fExport", body); busyBtn(b, true, "Gerando…");
    await new Promise(r=>setTimeout(r, 30));
    try{
      const c = finish(st.img, st.opt, T.w, T.h);
      if(c.width!==T.w || c.height!==T.h) throw new Error("Dimensão final diferente do esperado.");
      const blob = await new Promise(r=>c.toBlob(r, "image/png"));
      const name = `${slug(m.title)}-${T.w}x${T.h}.png`;
      if(blob.size > 15.5*1024*1024 || !Caps.dl){ const jb = await new Promise(r=>c.toBlob(r, "image/jpeg", .93)); await download(name.replace(".png",".jpg"), jb, "a imagem"); }
      else await download(name, blob, "a imagem");
      toast(`Exportado em ${T.w}×${T.h} px.`);
    }catch(e){ toast(e.message||"Não consegui exportar.", true); }
    busyBtn(b, false);
  }
  function apply(all){
    const T = TARGETS[st.target];
    const c169 = finish(st.img, Object.assign({}, st.opt, {fit: st.opt.fit}), 1600, 900), id = storeData(toJpegUnder(c169, 230000));
    let idU = ""; const cu = finish(st.img, st.opt, 2320, 720); idU = storeData(toJpegUnder(cu, 230000));
    m.scene = Object.assign(m.scene || {}, {img:id, imgU:idU, source:"krea", at:Date.now()});
    if(!m.scene.params) m.scene.params = {coverTitle: coverTitleOf(m), titleTone:"ouro"};
    if(!m.slides || !m.slides.length) m.slides = Present.basicDeck(m);
    m.slides.forEach(s=>{ if(s.type==="cover") s.bg = {kind:"image", img:id, imgU:idU, dim:.1}; if(all && s.type==="opener") s.bg = {kind:"image", img:id, imgU:idU, dim:.55}; });
    if(!m.slides.some(s=>s.type==="cover")) m.slides.unshift(Present.newSlide({type:"cover", title:coverTitleOf(m), tone:"ouro", subtitle:settings().signature, topic:-1, bg:{kind:"image", img:id, imgU:idU, dim:.1}}));
    save("msg", m.id); md.close(); render(); toast(all ? "Imagem aplicada à capa e às aberturas." : "Imagem aplicada à capa.");
  }
  draw();
}
return {open, direction, finish, TARGETS};
})();
