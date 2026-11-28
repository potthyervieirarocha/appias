/* PresenterPro · Word (.docx) e Estudo completo */
/* ---------- Word (.docx): ler e escrever, sem depender de formato do Drive ----------
   Ler: títulos (estilos Título 1/2/3), negrito, itálico, sublinhado, marca-texto, cor, listas e caixas (tabelas de uma célula).
   Escrever: o estudo completo como um Word simples, com os mesmos títulos, para voltar a ser lido aqui sem perder a divisão. */
const Docx = (()=>{
  const W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const X = s => String(s==null ? "" : s).replace(/[&<>]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
  const H = s => String(s==null ? "" : s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const HL = {yellow:"FFFF00", green:"00FF00", cyan:"00FFFF", magenta:"FF00FF", blue:"0000FF", red:"FF0000", darkBlue:"000080", darkCyan:"008080", darkGreen:"008000", darkMagenta:"800080", darkRed:"800000", darkYellow:"808000", darkGray:"808080", lightGray:"C0C0C0", black:"000000"};
  const NAMED = {yellow:"FFFF00", red:"FF0000", blue:"0000FF", green:"008000", orange:"FFA500", pink:"FFC0CB", purple:"800080", black:"000000", white:"FFFFFF", gray:"808080", grey:"808080", lime:"00FF00", cyan:"00FFFF", magenta:"FF00FF"};
  /* cor CSS → "RRGGBB" (ou "" quando não dá para saber ou é transparente) */
  function hex(c){
    c = String(c||"").trim().toLowerCase(); if(!c || c==="transparent" || c==="inherit" || c==="initial") return "";
    let m = c.match(/^#([0-9a-f]{3})$/); if(m) return m[1].split("").map(x=>x+x).join("").toUpperCase();
    m = c.match(/^#([0-9a-f]{6})/); if(m) return m[1].toUpperCase();
    m = c.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+%?))?\s*\)/);
    if(m){ if(m[4]!==undefined && parseFloat(m[4])===0) return ""; return [m[1],m[2],m[3]].map(v=>Math.max(0, Math.min(255, Math.round(+v))).toString(16).padStart(2,"0")).join("").toUpperCase(); }
    return NAMED[c] || "";
  }

  /* ===== escrever ===== */
  const same = (a, b) => a.b===b.b && a.i===b.i && a.u===b.u && a.s===b.s && a.bg===b.bg && a.fg===b.fg && a.va===b.va;
  /* um trecho de HTML do editor → parágrafos [{style, list, runs:[{t, b, i, u, s, bg, fg, va, br}]}] */
  function paras(html){
    const d = new DOMParser().parseFromString(`<div id="r">${html||""}</div>`, "text/html"), root = d.getElementById("r"), out = [];
    let cur = null;
    const open = o => { cur = Object.assign({runs:[]}, o||{}); out.push(cur); return cur; };
    const add = (t, f) => { if(!t) return; if(!cur) open(); const last = cur.runs[cur.runs.length-1]; if(last && !last.br && same(last, f)) last.t += t; else cur.runs.push(Object.assign({t}, f)); };
    const fmt = (el, f) => {
      f = Object.assign({}, f); const tag = el.tagName;
      if(tag==="B" || tag==="STRONG") f.b = true; if(tag==="I" || tag==="EM") f.i = true; if(tag==="U") f.u = true; if(tag==="S" || tag==="STRIKE" || tag==="DEL") f.s = true;
      if(tag==="SUP") f.va = "superscript"; if(tag==="SUB") f.va = "subscript"; if(tag==="MARK") f.bg = "FFE500";
      const st = el.style;
      if(st){ const bg = hex(st.backgroundColor), fg = hex(st.color); if(bg && bg!=="FFFFFF") f.bg = bg; if(fg && fg!=="000000" && fg!=="111111") f.fg = fg; if(/bold|[6-9]00/.test(st.fontWeight||"")) f.b = true; if(st.fontStyle==="italic") f.i = true; if(/underline/.test(st.textDecoration||st.textDecorationLine||"")) f.u = true; }
      if(tag==="FONT" && el.getAttribute("color")){ const fg = hex(el.getAttribute("color")); if(fg) f.fg = fg; }
      return f;
    };
    const inline = (n, f) => {
      if(n.nodeType===3){ add(n.nodeValue.replace(/\s+/g," "), f); return; }
      if(n.nodeType!==1) return;
      if(n.tagName==="BR"){ if(cur && cur.runs.length) cur.runs.push({br:true}); return; }
      if(/^(SCRIPT|STYLE|IMG|SVG|BUTTON)$/.test(n.tagName)) return;
      const g = fmt(n, f); [...n.childNodes].forEach(c=>inline(c, g));
    };
    const block = (n, o) => {
      // um bloco pode conter outros blocos (div dentro de div, lista dentro de item): cada um vira o seu parágrafo
      const kids = [...n.childNodes];
      if(!kids.some(c=>c.nodeType===1 && /^(P|DIV|UL|OL|H1|H2|H3|H4|H5|BLOCKQUOTE|TABLE)$/.test(c.tagName))){ open(o); kids.forEach(c=>inline(c, {})); cur = null; return; }
      let run = false;
      kids.forEach(c=>{ if(c.nodeType===1 && /^(P|DIV|UL|OL|H1|H2|H3|H4|H5|BLOCKQUOTE|TABLE)$/.test(c.tagName)){ cur = null; run = false; top(c, o); } else { if(!run){ open(o); run = true; } inline(c, {}); } });
      cur = null;
    };
    const top = (n, inherit) => {
      if(n.nodeType===3){ if(n.nodeValue.trim()){ if(!cur) open(inherit); inline(n, {}); } return; }
      if(n.nodeType!==1) return;
      const tag = n.tagName;
      if(tag==="UL" || tag==="OL"){ cur = null; [...n.children].forEach(li=>{ if(li.tagName==="LI") block(li, {list: tag==="OL" ? "ol" : "ul"}); }); cur = null; return; }
      if(/^H[1-5]$/.test(tag)){ cur = null; block(n, {style: +tag[1] <= 3 ? "Heading3" : "Heading4"}); return; }
      if(tag==="BLOCKQUOTE"){ cur = null; block(n, {style:"Quote"}); return; }
      if(tag==="P" || tag==="DIV"){ cur = null; block(n, inherit); return; }
      if(tag==="TABLE"){ cur = null; n.querySelectorAll("td,th").forEach(c=>block(c, {})); return; }
      if(tag==="BR"){ cur = null; return; }
      if(!cur) open(inherit); inline(n, {});
    };
    [...root.childNodes].forEach(n=>top(n));
    // tira espaços das pontas e parágrafos vazios
    out.forEach(p=>{ while(p.runs.length && (p.runs[0].br || !p.runs[0].t.trim())) { if(p.runs[0].br || !p.runs[0].t.replace(/\s/g,"")) p.runs.shift(); else break; }
      while(p.runs.length && p.runs[p.runs.length-1].br) p.runs.pop();
      if(p.runs.length){ const a = p.runs[0], z = p.runs[p.runs.length-1]; if(!a.br) a.t = a.t.replace(/^\s+/,""); if(!z.br) z.t = z.t.replace(/\s+$/,""); } });
    return out.filter(p=>p.runs.some(r=>r.br || (r.t && r.t.trim())));
  }
  const rXML = r => r.br ? `<w:r><w:br/></w:r>` : `<w:r>${(r.b||r.i||r.u||r.s||r.bg||r.fg||r.va) ? `<w:rPr>${r.b?"<w:b/>":""}${r.i?"<w:i/>":""}${r.s?"<w:strike/>":""}${r.fg?`<w:color w:val="${r.fg}"/>`:""}${r.u?'<w:u w:val="single"/>':""}${r.bg?`<w:shd w:val="clear" w:color="auto" w:fill="${r.bg}"/>`:""}${r.va?`<w:vertAlign w:val="${r.va}"/>`:""}</w:rPr>` : ""}<w:t xml:space="preserve">${X(r.t)}</w:t></w:r>`;
  const pXML = p => `<w:p>${(p.style||p.list) ? `<w:pPr>${p.style?`<w:pStyle w:val="${p.style}"/>`:""}${p.list?`<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${p.list==="ol"?2:1}"/></w:numPr>`:""}</w:pPr>` : ""}${p.runs.map(rXML).join("")}</w:p>`;
  const plainP = (text, style, f) => pXML({style, runs:[Object.assign({t:String(text||"")}, f||{})]});
  const STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="${W}"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="24"/><w:szCs w:val="24"/><w:lang w:val="pt-BR"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="140" w:line="288" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>`
    + `<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>`
    + `<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="200"/></w:pPr><w:rPr><w:b/><w:sz w:val="48"/><w:szCs w:val="48"/></w:rPr></w:style>`
    + [[1,36,360],[2,30,280],[3,26,200],[4,24,160]].map(([n,sz,sp])=>`<w:style w:type="paragraph" w:styleId="Heading${n}"><w:name w:val="heading ${n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="${sp}" w:after="120"/><w:outlineLvl w:val="${n-1}"/></w:pPr><w:rPr><w:b/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr></w:style>`).join("")
    + `<w:style w:type="paragraph" w:styleId="Quote"><w:name w:val="Quote"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:ind w:left="567"/></w:pPr><w:rPr><w:i/></w:rPr></w:style>`
    + `<w:style w:type="paragraph" w:styleId="ListParagraph"><w:name w:val="List Paragraph"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:ind w:left="720"/><w:contextualSpacing/></w:pPr></w:style></w:styles>`;
  const NUMBERING = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:numbering xmlns:w="${W}"><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="hybridMultilevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="720" w:hanging="360"/></w:pPr></w:lvl></w:abstractNum><w:abstractNum w:abstractNumId="1"><w:multiLevelType w:val="hybridMultilevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="decimal"/><w:lvlText w:val="%1."/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="720" w:hanging="360"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num><w:num w:numId="2"><w:abstractNumId w:val="1"/></w:num></w:numbering>`;
  /* doc = {title, lines:[texto simples logo abaixo do título], parts:[{level:1|2, title, html}]} → Uint8Array do .docx */
  async function build(doc){
    let body = plainP(doc.title || "Estudo", "Title");
    (doc.lines||[]).filter(Boolean).forEach(l=>{ const i = l.indexOf(": "); body += i>0 ? pXML({runs:[{t:l.slice(0, i+2), b:true}, {t:l.slice(i+2)}]}) : plainP(l); });
    (doc.parts||[]).forEach(p=>{ body += plainP(p.title, p.level===2 ? "Heading2" : "Heading1"); body += paras(p.html).map(pXML).join(""); });
    const xml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="${W}"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;
    const z = new JSZip();
    z.file("[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`);
    z.file("_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`);
    z.file("word/_rels/document.xml.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/></Relationships>`);
    z.file("word/document.xml", xml); z.file("word/styles.xml", STYLES); z.file("word/numbering.xml", NUMBERING);
    const now = new Date().toISOString().replace(/\.\d+Z$/, "Z");
    z.file("docProps/core.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${X(doc.title||"Estudo")}</dc:title><dc:creator>PresenterPro</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${now}</dcterms:modified></cp:coreProperties>`);
    return z.generateAsync({type:"uint8array", compression:"DEFLATE"});
  }

  /* ===== ler ===== */
  const kids = (n, name) => [...(n ? n.childNodes : [])].filter(c=>c.nodeType===1 && c.localName===name);
  const kid = (n, name) => kids(n, name)[0] || null;
  const val = n => n ? (n.getAttributeNS(W, "val") ?? n.getAttribute("w:val")) : null;
  const on = n => !!n && !["0","false","none","off"].includes(String(val(n)||"1").toLowerCase());
  /* buffer do .docx → {blocks:[{h, title, li, box, bold, text, html} | {empty:true}]} */
  async function read(buf){
    const zip = await JSZip.loadAsync(buf), get = async p => { const f = zip.file(p); return f ? new DOMParser().parseFromString(await f.async("string"), "application/xml") : null; };
    const doc = await get("word/document.xml"); if(!doc || doc.getElementsByTagName("parsererror").length) throw new Error("docx");
    const sx = await get("word/styles.xml"), nx = await get("word/numbering.xml"), styles = {}, nums = {};
    if(sx) [...sx.getElementsByTagNameNS(W, "style")].forEach(s=>{
      const id = s.getAttributeNS(W, "styleId") || s.getAttribute("w:styleId"), name = String(val(kid(s, "name"))||""), pPr = kid(s, "pPr"), rPr = kid(s, "rPr"), ol = pPr && kid(pPr, "outlineLvl");
      const np = pPr && kid(pPr, "numPr");
      styles[id] = {name, base: val(kid(s, "basedOn")), outline: ol ? +val(ol) : null, b: rPr && kid(rPr, "b") ? on(kid(rPr, "b")) : null, i: rPr && kid(rPr, "i") ? on(kid(rPr, "i")) : null,
        num: np ? val(kid(np, "numId")) : null, lst: /list\s*number|lista\s*numerada|numerad/i.test(name) ? "ol" : /list\s*bullet|lista\s*com\s*marcadores|marcador/i.test(name) ? "ul" : null};
    });
    const sty = (id, key) => { for(let n = 0, s = styles[id]; s && n < 12; s = styles[s.base], n++){ if(s[key]!==null && s[key]!==undefined) return s[key]; } return null; };
    const level = id => {
      for(let n = 0, s = styles[id]; s && n < 12; s = styles[s.base], n++){
        const nm = s.name.toLowerCase().trim();
        if(/^(title|t[íi]tulo)$/.test(nm)) return {title:true};
        const m = nm.match(/^(?:heading|t[íi]tulo|cabe[cç]alho)\s*(\d)$/); if(m) return {h:+m[1]};
        if(s.outline!==null && s.outline!==undefined && s.outline < 9) return {h:s.outline+1};
      }
      return {};
    };
    if(nx){
      const abs = {}; [...nx.getElementsByTagNameNS(W, "abstractNum")].forEach(a=>{ const id = a.getAttributeNS(W, "abstractNumId") || a.getAttribute("w:abstractNumId"), f = {}; kids(a, "lvl").forEach(l=>{ f[l.getAttributeNS(W, "ilvl") || l.getAttribute("w:ilvl") || "0"] = String(val(kid(l, "numFmt"))||"bullet"); }); abs[id] = f; });
      [...nx.getElementsByTagNameNS(W, "num")].forEach(n=>{ const id = n.getAttributeNS(W, "numId") || n.getAttribute("w:numId"); nums[id] = abs[val(kid(n, "abstractNumId"))] || {}; });
    }
    const out = [];
    const para = (p, box) => {
      const pPr = kid(p, "pPr"), sid = pPr ? val(kid(pPr, "pStyle")) : null, lv = sid ? level(sid) : {}, numPr = pPr ? kid(pPr, "numPr") : null;
      let li = "";
      const byNum = (nid, il) => { if(!nid || nid==="0") return ""; const f = (nums[nid]||{})[il||"0"] || "bullet"; return /bullet|none/i.test(f) ? "ul" : "ol"; };
      if(numPr) li = byNum(val(kid(numPr, "numId")), val(kid(numPr, "ilvl")));
      else if(sid && !lv.h && !lv.title){ const sn = sty(sid, "num"); li = sn ? byNum(sn, "0") : (sty(sid, "lst") || ""); }
      const plain = sid && !lv.h && !lv.title, pb = plain ? !!sty(sid, "b") : false, pi = plain ? !!sty(sid, "i") : false;   // negrito/itálico que vêm do estilo do parágrafo
      const runs = [];
      const walk = n => { [...n.childNodes].forEach(c=>{ if(c.nodeType!==1) return; const k = c.localName;
        if(k==="r"){
          const rPr = kid(c, "rPr"), rs = rPr ? val(kid(rPr, "rStyle")) : null, f = {};
          const flag = (nm, key) => { const e = rPr ? kid(rPr, nm) : null; if(e) return on(e); const v = rs ? sty(rs, key) : null; return v!==null ? !!v : key==="b" ? pb : pi; };
          f.b = flag("b", "b"); f.i = flag("i", "i"); f.u = !!(rPr && kid(rPr, "u") && on(kid(rPr, "u"))); f.s = !!(rPr && kid(rPr, "strike") && on(kid(rPr, "strike")));
          const hl = rPr ? val(kid(rPr, "highlight")) : null, sh = rPr ? kid(rPr, "shd") : null, shf = sh ? (sh.getAttributeNS(W, "fill") || sh.getAttribute("w:fill")) : null, col = rPr ? val(kid(rPr, "color")) : null, va = rPr ? val(kid(rPr, "vertAlign")) : null;
          f.bg = hl && hl!=="none" && HL[hl] ? HL[hl] : shf && /^[0-9a-f]{6}$/i.test(shf) && shf.toUpperCase()!=="FFFFFF" ? shf.toUpperCase() : "";
          f.fg = col && /^[0-9a-f]{6}$/i.test(col) && !/^(000000|111111)$/.test(col) ? col.toUpperCase() : "";
          f.va = va==="superscript" || va==="subscript" ? va : "";
          [...c.childNodes].forEach(t=>{ if(t.nodeType!==1) return;
            if(t.localName==="t"){ const s = t.textContent; if(s){ const last = runs[runs.length-1]; if(last && !last.br && same(last, f)) last.t += s; else runs.push(Object.assign({t:s}, f)); } }
            else if(t.localName==="tab"){ runs.push(Object.assign({t:" "}, f)); }
            else if(t.localName==="noBreakHyphen"){ runs.push(Object.assign({t:"-"}, f)); }
            else if(t.localName==="br" || t.localName==="cr"){ const ty = t.getAttributeNS(W, "type") || t.getAttribute("w:type"); if(ty!=="page" && ty!=="column" && runs.length) runs.push({br:true}); } });
        }
        else if(k==="del" || k==="moveFrom" || k==="pPr" || k==="rPr") return;
        else walk(c); }); };
      walk(p);
      while(runs.length && runs[runs.length-1].br) runs.pop();
      const text = runs.map(r=>r.br ? " " : r.t).join("").replace(/\s+/g," ").trim();
      if(!text){ if(out.length && !out[out.length-1].empty) out.push({empty:true}); return; }
      const solid = runs.filter(r=>!r.br && r.t.trim()), bold = solid.length>0 && solid.every(r=>r.b);
      const heading = lv.h || lv.title;
      const html = runs.map(r=>{ if(r.br) return "<br>"; let s = H(r.t);
        if(r.va) s = r.va==="superscript" ? `<sup>${s}</sup>` : `<sub>${s}</sub>`;
        if(r.fg) s = `<span style="color:#${r.fg}">${s}</span>`; if(r.bg) s = `<span style="background-color:#${r.bg}">${s}</span>`;
        if(r.s) s = `<s>${s}</s>`; if(r.u) s = `<u>${s}</u>`; if(r.i) s = `<i>${s}</i>`; if(r.b && !heading) s = `<b>${s}</b>`; return s; }).join("");
      out.push({h:lv.h||0, title:!!lv.title, li, box:!!box, bold, text, html});
    };
    const bodyWalk = n => { [...n.childNodes].forEach(c=>{ if(c.nodeType!==1) return; const k = c.localName;
      if(k==="p") para(c, false);
      else if(k==="tbl"){ const cells = [...c.getElementsByTagNameNS(W, "tc")], one = cells.length===1; cells.forEach(tc=>{ const ps = [...tc.getElementsByTagNameNS(W, "p")]; ps.forEach(p=>para(p, one && ps.filter(q=>q.textContent.trim()).length===1)); if(out.length && !out[out.length-1].empty) out.push({empty:true}); }); }
      else if(k==="sdt" || k==="sdtContent" || k==="body" || k==="ins" || k==="customXml" || k==="smartTag") bodyWalk(c); }); };
    bodyWalk(doc.getElementsByTagNameNS(W, "body")[0] || doc.documentElement);
    while(out.length && out[out.length-1].empty) out.pop();
    return {blocks:out};
  }
  return {build, read, paras, hex};
})();

/* =====================================================================================================================
   PresenterPro · Estudo completo: a fonte da pregação (o Word de 5, 10, 20 páginas), guardada ao lado do esqueleto.
   - importa o Word (do Drive ou do aparelho), reparte por tópico e subtópico e gera o esqueleto enxuto no mesmo passo;
   - tela "Estudo completo", para ler e corrigir cada trecho;
   - grava o estudo corrigido como UM Word no Drive: o anterior, criado pelo app, vai para a lixeira; o original nunca é tocado.
   ===================================================================================================================== */
const DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const escH = s => String(s==null ? "" : s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const studyWords = v => { const t = plainText(v||"").trim(); return t ? t.split(/\s+/).filter(x=>/[\p{L}\p{N}]/u.test(x)).length : 0; };

/* ---------- as partes do estudo, na ordem da pregação, e o campo do esqueleto que nasce de cada uma ---------- */
function studySections(m){
  const out = [{key:"intro", level:1, title:"Introdução", label:"Introdução", cap:150, get:()=>m.intro, set:v=>{ m.intro = v; }, sel:`[data-rich][data-k="intro"]`}];
  m.topics.forEach((t,i)=>{
    const subs = (t.subs||[]).filter(s=>s && String(s.text||"").trim());
    out.push({key:"t:"+t.id, level:1, title:`${i+1}. ${t.title}`, label:`Tópico ${i+1}${subs.length?" · geral":""}`, cap: subs.length ? 60 : 130, topic:i, get:()=>t.obs, set:v=>{ t.obs = v; }, sel:`[data-rich][data-k="obs"][data-t="${i}"]:not([data-s])`});
    (t.subs||[]).forEach((s,j)=>{ if(!s || !String(s.text||"").trim()) return; if(!s.id) s.id = uid("st");
      out.push({key:"s:"+s.id, level:2, title:`${i+1}.${subs.indexOf(s)+1} ${s.text}`, label:`Subtópico ${i+1}.${subs.indexOf(s)+1}`, cap:110, topic:i, sub:j, get:()=>s.obs, set:v=>{ s.obs = v; }, sel:`[data-rich][data-k="obs"][data-t="${i}"][data-s="${j}"]`}); });
  });
  out.push({key:"concl", level:1, title:"Conclusão", label:"Conclusão", cap:150, get:()=>m.conclusion, set:v=>{ m.conclusion = v; }, sel:`[data-rich][data-k="conclusion"]`});
  out.push({key:"appeal", level:1, title:"Apelo", label:"Apelo", cap:90, get:()=>m.appeal, set:v=>{ m.appeal = v; }, sel:`[data-rich][data-k="appeal"]`});
  return out;
}

/* ---------- texto simples (colado, PDF, leitura do Drive em texto) → blocos ---------- */
function studyBlocksFromText(raw){
  const out = [], inl = s => escH(s).replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>").replace(/(^|[^\w*])\*([^*\n]+)\*(?!\w)/g, "$1<i>$2</i>");
  String(raw||"").replace(/\r/g,"").split("\n").forEach(line=>{
    let s = line.trim();
    if(!s){ if(out.length && !out[out.length-1].empty) out.push({empty:true}); return; }
    if(/^\|?[\s:|-]+\|?$/.test(s) && /-|\|/.test(s) && !/[\p{L}\p{N}]/u.test(s)) return;                    // moldura de tabela
    const tm = s.match(/^\|(.*)\|$/);
    if(tm){ const cells = tm[1].split("|").map(x=>x.trim()).filter(Boolean); cells.forEach(c=>{ const t = c.replace(/\*\*/g,""); out.push({h:0, li:"", box:cells.length===1 && t.length <= 200, bold:/^\*\*.+\*\*$/.test(c), text:t, html:inl(c)}); }); return; }
    let h = 0, li = ""; const hm = s.match(/^(#{1,6})\s+(.*)$/); if(hm){ h = hm[1].length; s = hm[2]; }
    const lm = !h && s.match(/^[•●◦▪\-*]\s+(.*)$/); if(lm){ li = "ul"; s = lm[1]; }
    const text = s.replace(/\*\*/g,"").replace(/\s+/g," ").trim(); if(!text) return;
    out.push({h, li, box:false, bold:/^\*\*[^*]+\*\*:?$/.test(s), text, html:inl(s)});
  });
  while(out.length && out[out.length-1].empty) out.pop();
  return out;
}

/* ---------- divisão do estudo: onde começa a introdução, cada tópico, cada subtópico, a conclusão e o apelo ---------- */
const ST_RX = {
  intro:/^(introdu[cç][aã]o|abertura|pr[oó]logo|leitura inicial|leitura do texto)(?![\p{L}])/iu,
  concl:/^(conclus[aã]o|fechamento|encerramento|ep[ií]logo|considera[cç][oõ]es finais)(?![\p{L}])/iu,
  appeal:/^(apelo|chamado( [aà] resposta)?|ministra[cç][aã]o|convite)(?![\p{L}])/iu,
  t:/^(?:t[óo]pico|ponto|parte|divis[aã]o)\s*(\d{1,2}|[ivx]{1,4})\s*[:.)\-–—]?\s*/i,
  n2:/^(\d{1,2})\.(\d{1,2})\s*[.)\-–—:]?\s+(?=\S)/,
  n1:/^(\d{1,2})\s*[.)\-–—:]\s+(?=\S)/,
  rom:/^([IVX]{1,4})\s*[.)\-–—:]\s+(?=\S)/,
  subl:/^([a-h])\s*[.)]\s+(?=\S)/i,
  base:/^(texto[- ]base|texto b[íi]blico|passagem|leitura b[íi]blica)\s*[:\-–—]\s*(.+)$/i,
  central:/^(frase central|ideia central|proposi[cç][aã]o|declara[cç][aã]o governante|tese|grande ideia)\s*[:\-–—]\s*(.+)$/i,
  verse:/^(vers[íi]culo(?:[- ]base)?|texto)\s*[:\-–—]\s*(.+)$/i
};
/* passos do método dentro de um tópico ("A mente de quem estava lá", "O problema"…): quando vêm como título, são parte do texto, não subtópicos */
const ST_STEP = /^[^\p{L}]{0,4}(?:a |o |as |os )?(?:texto|leitura|mente de quem (?:estava l[aá]|est[aá] aqui)|l[aá]|aqui|problema|princ[ií]pio|aplica[cç][aã]o|confirma[cç][aã]o|fecho(?: do t[oó]pico)?|am[eé]m|mem[oó]ria|consci[eê]ncia|irm[aã]o|obje[cç][aã]o|cristo|declara[cç][aã]o(?: coletiva)?|hist[oó]ria pessoal|transi[cç][aã]o|ilustra[cç][aã]o|frase de (?:impacto|contraste|transi[cç][aã]o))\s*:?\s*$/iu;
const ST_META = {prop:/^(frase central|ideia central|proposi[cç][aã]o|declara[cç][aã]o governante|tese|grande ideia)\s*:?$/i, base:/^(texto[- ]base|texto b[íi]blico|passagem|leitura b[íi]blica)\s*:?$/i, fim:/^(frase emblem[aá]tica|frase prof[eé]tica|frase final|ora[cç][aã]o final)/i};
const studyStripNum = s => { const r = String(s||"").replace(ST_RX.t,"").replace(ST_RX.n2,"").replace(ST_RX.n1,"").replace(ST_RX.rom,"").trim(); return r || String(s||"").trim(); };
function studyLevels(B){
  const real = B.filter(b=>!b.empty);
  const caps = b => { const L = b.text.replace(/[^\p{L}]/gu,""); return L.length >= 3 && L === L.toUpperCase(); };
  const strong = b => !!(b.bold || b.box || b.h > 0 || caps(b)), shortB = b => b.text.length <= 170 && !b.li;
  const keyw = t => ST_RX.intro.test(t) || ST_RX.concl.test(t) || ST_RX.appeal.test(t);
  let titleB = real.find(b=>b.title) || null, how = "";
  real.forEach(b=>{ b.lv = 0; b.weak = false; });
  const hs = [...new Set(real.filter(b=>b.h>0).map(b=>b.h))].sort((a,b)=>a-b);
  if(hs.length){
    // estilos de título do Word: o primeiro nível é o dos tópicos, o seguinte o dos subtópicos
    let top = hs[0]; const tops = real.filter(b=>b.h===top);
    if(!titleB && tops.length===1 && hs.length>1 && real.indexOf(tops[0]) <= 2){ titleB = tops[0]; top = hs[1]; }   // um único título maior logo no começo é o título do documento
    // o nível seguinte só é o dos subtópicos se não for feito só de passos do método
    const sub = hs.find(x=>x>top && real.some(b=>b.h===x && !ST_STEP.test(b.text))) || 0;
    real.forEach(b=>{ if(b===titleB) return; if(b.h===top) b.lv = 1; else if(sub && b.h===sub && !ST_STEP.test(b.text)) b.lv = 2; });
    how = "estilos";
  }
  if(!real.some(b=>b.lv===1 && !keyw(studyStripNum(b.text)))){
    // sem estilos: títulos reconhecidos pela numeração ("Tópico 1", "1.", "1.1", "I.") e pelo destaque (negrito, caixa, MAIÚSCULAS)
    real.forEach(b=>{ if(b===titleB || !shortB(b) || b.lv) return; const t = b.text;
      if(ST_RX.n2.test(t) && (strong(b) || t.length <= 110)) b.lv = 2;
      else if(ST_RX.t.test(t) || ((ST_RX.rom.test(t) || ST_RX.n1.test(t)) && strong(b))) b.lv = 1;
      else if(ST_RX.n1.test(t) && t.length <= 110 && !/[.;,]$/.test(t)){ b.lv = 1; b.weak = true; } });
    // "1. Título" sem destaque (texto colado, Word sem negrito): só vale como tópico se não houver numeração em destaque e se houver texto entre um número e o seguinte (senão é uma lista numerada)
    const weak = real.filter(b=>b.lv===1 && b.weak);
    if(weak.length){
      const body = h => { let w = 0; for(let i = real.indexOf(h)+1; i < real.length && real[i].lv!==1; i++) w += real[i].text.split(/\s+/).length; return w; };
      const ws = weak.map(body).sort((a,b)=>a-b);
      if(real.some(b=>b.lv===1 && !b.weak && ST_RX.n1.test(b.text) && !ST_RX.t.test(b.text)) || ws[Math.floor(ws.length/2)] < 20) weak.forEach(b=>{ b.lv = 0; b.weak = false; });
    }
    const nums = real.filter(b=>b.lv===1 && ST_RX.n1.test(b.text) && !ST_RX.t.test(b.text));
    if(nums.length){ const seq = nums.map(b=>+b.text.match(ST_RX.n1)[1]); if(!(seq.length >= 2 && seq[0]===1 && seq.every((n,i)=>i===0 || n===seq[i-1]+1))) nums.forEach(b=>{ b.lv = 0; }); }
    if(real.some(b=>b.lv===1)) how = how || "numeração";
  } else if(!real.some(b=>b.lv===2)){
    real.forEach(b=>{ if(!b.lv && b!==titleB && shortB(b) && (ST_RX.n2.test(b.text) || (ST_RX.subl.test(b.text) && strong(b)))) b.lv = 2; });
  }
  // "INTRODUÇÃO", "CONCLUSÃO" e "APELO" em destaque abrem a sua parte, mesmo sem estilo de título
  real.forEach(b=>{ if(!b.lv && b!==titleB && shortB(b) && keyw(b.text) && (strong(b) ? b.text.length <= 120 : b.text.length <= 40)) b.lv = 1; });
  return {titleB, how};
}
function studyOutline(B, marks){
  let titleB = null, how = "ia";
  if(marks){ B.forEach(b=>{ if(!b.empty) b.lv = 0; }); marks.forEach(x=>{ const b = B[x.i]; if(!b || b.empty) return; if(x.kind==="title") titleB = b; else if(x.kind==="sub") b.lv = 2; else { b.lv = 1; b.kind = x.kind; if(x.title) b.name = String(x.title); } }); }
  else { const L = studyLevels(B); titleB = L.titleB; how = L.how; }
  const o = {title: titleB ? titleB.text : "", baseText:"", proposition:"", intro:[], topics:[], concl:[], appeal:[], how};
  let where = "pre", tp = null, sb = null, afterHead = false, pend = "";
  const meta = t => { let mm; if(!o.baseText && (mm = t.match(ST_RX.base))){ o.baseText = mm[2].trim(); return true; } if(!o.proposition && (mm = t.match(ST_RX.central))){ o.proposition = mm[2].trim(); return true; } return false; };
  B.forEach(b=>{
    if(b===titleB) return;
    if(b.empty){ const tgt = sb ? sb.blocks : tp ? tp.blocks : where==="concl" ? o.concl : where==="appeal" ? o.appeal : o.intro; if(tgt.length) tgt.push(b); return; }
    const t = b.text;
    if(b.lv===1){
      const name = b.name || studyStripNum(t);
      // "Frase central" e "Texto base" como título: o parágrafo seguinte é o valor
      const mk = b.kind ? "" : ST_META.prop.test(name) ? "prop" : ST_META.base.test(name) ? "base" : "";
      if(mk && !(mk==="prop" ? o.proposition : o.baseText)){ pend = mk; return; }
      if(!b.kind && ST_META.fim.test(name)){ sb = null; tp = null; where = o.topics.length ? "concl" : "intro"; (where==="concl" ? o.concl : o.intro).push({h3:true, text:name, html:escH(name)}); return; }
      sb = null; tp = null; afterHead = true;
      const kind = b.kind || (ST_RX.intro.test(name) ? "intro" : ST_RX.concl.test(name) ? "conclusion" : ST_RX.appeal.test(name) ? "appeal" : "topic");
      const extra = rx => { const r = name.replace(rx, "").replace(/^\s*[:.\-–—]\s*/,"").trim(); return r && r.length > 2 ? [{h3:true, text:r, html:escH(r)}] : []; };
      if(kind==="intro"){ where = "intro"; o.intro.push(...extra(ST_RX.intro)); }
      else if(kind==="conclusion"){ where = "concl"; o.concl.push(...extra(ST_RX.concl)); }
      else if(kind==="appeal"){ where = "appeal"; o.appeal.push(...extra(ST_RX.appeal)); }
      else { where = "topic"; tp = {title:name, verse:"", blocks:[], subs:[]}; o.topics.push(tp); }
      return;
    }
    if(pend){ if(pend==="prop") o.proposition = t; else o.baseText = t; pend = ""; return; }
    if(b.lv===2){ if(tp){ sb = {title: b.name || studyStripNum(t), blocks:[]}; tp.subs.push(sb); afterHead = false; return; } b = Object.assign({}, b, {h3:true}); }
    if(where==="pre"){ if(!o.title && t.length <= 170 && !b.li){ o.title = t; return; } if(meta(t)) return; o.intro.push(b); return; }
    if(where==="intro") meta(t);
    if(where==="topic"){
      if(!sb && afterHead && !tp.verse && t.length <= 90){ const mm = t.match(ST_RX.verse), ref = (mm ? mm[2] : t).replace(/[“”"()]/g,"").trim(), r = Bible.parseRef(ref.split(/[|;]/)[0].trim()); if(r && r.v1 && (mm || ref.length <= 42)) tp.verse = Bible.refLabel(r); }
      afterHead = false; (sb ? sb.blocks : tp.blocks).push(b); return;
    }
    (where==="concl" ? o.concl : where==="appeal" ? o.appeal : o.intro).push(b);
  });
  return o;
}
/* blocos de uma parte → texto do editor (parágrafos, títulos internos, listas, caixas em negrito) */
function studyHTML(blocks){
  let h = "", list = "";
  const close = ()=>{ if(list){ h += `</${list}>`; list = ""; } };
  (blocks||[]).forEach(b=>{
    if(b.empty){ close(); return; }
    if(b.li){ if(list!==b.li){ close(); list = b.li; h += `<${list}>`; } h += `<li>${b.html}</li>`; return; }
    close();
    if(b.h3 || (b.h && b.h <= 3)) h += `<h3>${b.html}</h3>`;
    else if(b.h) h += `<h4>${b.html}</h4>`;
    else if(b.box) h += `<p><b>${b.html.replace(/<\/?b>/g,"")}</b></p>`;
    else h += `<p>${b.html}</p>`;
  });
  close();
  return Rich.edit(h);
}
/* quando o documento não tem títulos reconhecíveis, a IA só aponta ONDE começa cada parte (o texto continua o do pregador) */
async function studyOutlineAI(B, title){
  const lines = []; B.forEach((b,i)=>{ if(b.empty || b.li || b.text.length > 170) return; lines.push(`[${i}] ${b.text.slice(0, 130)}`); });
  if(lines.length < 2 || lines.join("\n").length > 60000) return null;
  const d = await ask(`Abaixo estão as linhas CURTAS de um estudo bíblico / manuscrito de pregação em português, cada uma com o seu número entre colchetes (as linhas longas, de texto corrido, foram omitidas). Diga ONDE começa cada parte do estudo. Não reescreva nada.
Responda SOMENTE com JSON: {"sections":[{"i":0,"kind":"title|intro|topic|sub|conclusion|appeal","title":"título limpo, sem numeração"}]}
Regras:
- "title": a linha que é o título do documento (no máximo uma).
- "topic": o título de cada tópico (ponto principal) da pregação, na ordem. "sub": o título de cada subtópico dentro do tópico anterior.
- "intro", "conclusion", "appeal": a linha que abre a introdução, a conclusão e o apelo, se existirem.
- Use apenas números de linha que aparecem abaixo. Rótulos internos do método (Texto, Lá, Aqui, Problema, Princípio, Aplicação, Confirmação, Fecho, Amém, Memória, Consciência…) NÃO são tópicos nem subtópicos.
ARQUIVO: ${title||""}
LINHAS:
${lines.join("\n")}`, {json:true, tier:"default"});
  const S2 = Array.isArray(d && d.sections) ? d.sections.filter(x=>x && Number.isInteger(+x.i) && B[+x.i] && !B[+x.i].empty && /^(title|intro|topic|sub|conclusion|appeal)$/.test(x.kind)).map(x=>({i:+x.i, kind:x.kind, title:String(x.title||"").trim()})) : [];
  return S2.filter(x=>x.kind==="topic").length ? S2 : null;
}

/* ---------- ler o arquivo ---------- */
async function studyBlocksFromDocx(buf){ await loadScript(LIB.jszip); return (await Docx.read(buf)).blocks; }
async function studyBlocksFromFile(f){
  const ext = (f.name.split(".").pop()||"").toLowerCase();
  if(ext==="docx") return studyBlocksFromDocx(await f.arrayBuffer());
  return studyBlocksFromText(await readTextFile(f, ext));
}
/* procura o arquivo em base64 no resultado do Drive, em qualquer lugar em que ele venha (bloco de recurso, texto, campo do JSON, data:…) */
function studyFindBlobs(r){
  const seen = new Set(), out = new Set();
  const visit = (o, d) => {
    if(typeof o==="string"){ const v = o.replace(/^data:[^,]{0,200},/, ""); if(v.length > 200 && /^[A-Za-z0-9+/_\-\s]+=*\s*$/.test(v.length > 1200 ? v.slice(0, 1200) : v)) out.add(v); return; }
    if(!o || typeof o!=="object" || d > 7 || seen.has(o)) return; seen.add(o);
    for(const k of Object.keys(o)) visit(o[k], d+1); };
  visit(r, 0);
  return [...out].sort((x,y)=>y.length - x.length);
}
const studyB64 = {
  dec(s){ const b = atob(String(s).replace(/\s+/g,"").replace(/-/g,"+").replace(/_/g,"/")); const u = new Uint8Array(b.length); for(let i=0;i<b.length;i++) u[i] = b.charCodeAt(i); return u; },
  enc(u){ let s = ""; for(let i=0;i<u.length;i+=0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i+0x8000)); return btoa(s); }
};
/* Word (ou Documento Google exportado como Word) do Drive → blocos; se o arquivo não vier inteiro, usa a leitura em texto */
async function studyBlocksFromDrive(f){
  let via = "word";
  try{
    const isG = f.mimeType==="application/vnd.google-apps.document", input = Object.assign({fileId:f.id}, isG ? {exportMimeType:DOCX_MIME} : {});
    let r;
    try{ r = await Caps.mcp.callTool(DRV, "download_file_content", input); }
    catch(e){ if(e && e.retryable){ await new Promise(k=>setTimeout(k, Math.min(e.retryAfterMs||1200, 5000))); r = await Caps.mcp.callTool(DRV, "download_file_content", input); } else throw e; }
    let u = null;
    for(const b64 of studyFindBlobs(r)){ try{ const x = studyB64.dec(b64); if(x[0]===0x50 && x[1]===0x4B){ u = x; break; } }catch(_){ } }   // um Word é um zip: começa com "PK"
    if(!u) throw {code:"no_blob"};
    return {blocks: await studyBlocksFromDocx(u.buffer), via};
  }catch(e){ console.warn("estudo: download", e); via = "texto"; }   // sem o arquivo inteiro, cai para a leitura em texto
  const p = await drvCall("read_file_content", {fileId:f.id});
  const raw = fixText(typeof p==="string" ? p : (p && (p.fileContent || p.content || p.text)) || "");
  if(!raw) throw {code:"empty", message:"O arquivo está vazio ou não pôde ser lido."};
  return {blocks: studyBlocksFromText(raw), via};
}

/* ---------- blocos → mensagem + estudo ---------- */
async function studyBuild(blocks, fileTitle, opt={}){
  let o = studyOutline(blocks);
  if(o.topics.length < 2 && Caps.ai && opt.ai!==false){
    try{ const marks = await studyOutlineAI(blocks, fileTitle); if(marks){ const o2 = studyOutline(blocks, marks); if(o2.topics.length > o.topics.length) o = o2; } }catch(e){ console.warn("estudo: divisão pela IA", e); }
  }
  const base = String(fileTitle||"").replace(/\.(docx?|pdf|pptx?|odt|txt|md|rtf|html?)$/i,"").trim();
  const m = newMsg({title: o.title || base || "Estudo importado", topics:[], tags:["estudo"]}), parts = {};
  const r0 = Bible.parseRef(o.baseText||""); if(r0) m.baseText = Bible.refLabel(r0); else if(o.baseText) m.baseText = o.baseText.slice(0, 60);
  if(o.proposition) m.proposition = o.proposition;
  const put = (key, bl) => { const h = studyHTML(bl); if(plainText(h).trim()) parts[key] = h; };
  put("intro", o.intro); put("concl", o.concl); put("appeal", o.appeal);
  o.topics.forEach(t=>{
    const tp = newTopic({title:t.title.slice(0, 200), verse:t.verse||"", open:false});
    if(t.subs.length) tp.subs = t.subs.map(s=>({id:uid("st"), text:s.title.slice(0, 200), obs:"", app:"", illus:""}));
    m.topics.push(tp); put("t:"+tp.id, t.blocks); t.subs.forEach((s,k)=>put("s:"+tp.subs[k].id, s.blocks));
  });
  if(!m.topics.length){ m.topics = [newTopic({title:"Tópico 1"})]; }
  // esqueleto de partida = o próprio estudo: se a IA não puder enxugar algum trecho, ele fica inteiro (nada se perde)
  studySections(m).forEach(s=>{ if(parts[s.key]) s.set(parts[s.key]); });
  await hydrateVerses(m);
  return {m, parts, how:o.how, topics:o.topics.length, subs:o.topics.reduce((a,t)=>a+t.subs.length, 0)};
}
function studyAdopt(m, parts, prev, same){
  if(prev){ m.id = prev.id; m.history = prev.history||[]; m.created = prev.created; pushVersion(prev, true); m.versions = prev.versions||[]; m.folder = prev.folder; m.series = prev.series; if(prev.studyDoc) m.studyDoc = prev.studyDoc; m.fav = prev.fav; }
  // "same": o estudo acabou de vir do Drive, então está igual ao arquivo de lá
  const now = Date.now();
  S.msgs[m.id] = m; S.studies[m.id] = Object.assign({id:m.id, parts, updated:now, edited:now}, same ? {sent:now} : {});
  save("msg", m.id); save("study", m.id);
}

/* ---------- esqueleto a partir do estudo (a mesma síntese do "Enxugar", com o estudo como fonte) ---------- */
async function studySkeleton(m, opt={}){
  if(PULPIT_BUSY) return toast("Já estou enxugando um sermão. Aguarde terminar.");
  const secs = studySections(m).filter(s=>studyHas(m.id, s.key) && (!opt.keys || opt.keys.includes(s.key)));
  if(!secs.length){ toast("Este trecho não tem estudo guardado.", true); return; }
  if(!Caps.ai){ toast("A IA só funciona com o PresenterPro aberto no Claude. O esqueleto ficou com o texto completo; gere depois em Estudo completo → Gerar esqueleto.", true); return; }
  if(opt.confirm && !(await confirmBox(opt.keys ? `Refazer o esqueleto de “${secs[0].label}” a partir do estudo? O que está hoje nesse campo do esqueleto é substituído; a versão atual fica guardada em Versões.` : `Gerar o esqueleto de púlpito a partir do estudo (${secs.length} ${secs.length===1?"trecho":"trechos"})? A introdução, as observações e a conclusão do esqueleto são substituídas pelo que a IA tirar do estudo. O estudo não muda. Leva cerca de 1 a 2 minutos; a versão atual fica guardada em Versões.`, "Gerar esqueleto"))) return;
  if(PULPIT_BUSY) return;
  PULPIT_BUSY = true;
  pushVersion(m, true);
  const snap = m.versions[m.versions.length-1].data;
  const jobs = secs.map(s=>{ const src = studyPart(m.id, s.key), marks = pulpitMarks(src), w = pulpitShape(marks).w;
    return {label:s.label, sel:s.sel, get:s.get, set:s.set, html0:s.get() || "", src, marks, w, mode:"full", study:true, cap:s.cap, st: w < 34 ? "copia" : "todo", refs:pulpitRefs(src), labels:pulpitLabelsIn(marks)}; });
  // trecho curto do estudo já é o próprio esqueleto
  jobs.forEach(j=>{ if(j.st==="copia"){ j.set(j.src); j.st = "curto"; } });
  const todo = jobs.filter(j=>j.st==="todo");
  const bar = document.createElement("div"); bar.className = "toast"; bar.id = "pulpitBar"; $("#toasts").appendChild(bar);
  let next = 0, done = 0, stop = "";
  const show = () => { bar.innerHTML = `<span class="spin"></span> Gerando o esqueleto a partir do estudo… ${Math.min(done+1, todo.length)} de ${todo.length}`; };
  if(todo.length) show();
  const worker = async () => {
    while(!stop && next < todo.length){
      const job = todo[next++];
      try{ await pulpitField(job, m); }
      catch(e){ job.st = "erro"; job.err = (e && e.code) || "upstream_error"; if(PULPIT_STOP.includes(job.err)) stop = job.err; console.warn("estudo → esqueleto", job.label, e); }
      if(job.st==="ok"){
        if(pulpitFlat(job.get()) !== pulpitFlat(job.html0)) job.st = "mudou";
        else { job.set(job.out); save("msg", m.id); const el = UI.view==="editor" && UI.cur===m.id ? $(job.sel) : null; if(el && document.activeElement!==el){ try{ el.innerHTML = Rich.edit(job.out); }catch(_){ } } }
      }
      done++; if(!stop && done < todo.length) show();
    }
  };
  try{ await Promise.all([worker(), worker()]); }
  finally{ PULPIT_BUSY = false; bar.remove(); }
  todo.forEach(j=>{ if(j.st==="todo") j.st = "pend"; });
  save("msg", m.id);
  // redesenha sem tirar o lugar da leitura; se o pregador está digitando no estudo, só atualiza as contagens
  const after = ()=>{ if(opt.after) return opt.after(); if(UI.cur!==m.id || (UI.view!=="editor" && UI.view!=="estudo")) return;
    const ae = document.activeElement; if(UI.view==="estudo" && ae && ae.dataset && ae.dataset.sp) return studyCounts(m);
    const y = $("#main").scrollTop; render(); $("#main").scrollTop = y; };
  after();
  pulpitReport(m, jobs, snap, stop, after, {title:"Esqueleto a partir do estudo", again:()=>studySkeleton(m, Object.assign({}, opt, {confirm:false, keys:jobs.filter(j=>["erro","igual","pend"].includes(j.st)).map(j=>secs.find(s=>s.label===j.label).key)}))});
}

/* ---------- importar ---------- */
async function studyImportFinish(built, prev, src){
  const {m, parts} = built;
  if(src) m.source = src;
  m.status = "rascunho";
  studyAdopt(m, parts, prev, !!(src && src.kind==="drive"));
  go("estudo", m.id);
  const n = Object.keys(parts).length;
  toast(`Estudo guardado: ${built.topics} ${built.topics===1?"tópico":"tópicos"}${built.subs?` e ${built.subs} subtópicos`:""} (${n} ${n===1?"trecho":"trechos"}).`);
  if(built.topics < 2) toast("Não encontrei os títulos dos tópicos neste arquivo. No Word, marque os tópicos como Título 1 e os subtópicos como Título 2 e importe de novo; ou reparta o texto aqui mesmo.", true);
  if(Caps.ai) await studySkeleton(m, {confirm:false});
  else toast("Sem a IA nesta visualização, o esqueleto ficou com o texto completo. Abra no Claude e toque em Gerar esqueleto.", true);
}
async function studyDriveImport(f, btn){
  if(Drive.busy) return;
  const prev = importedMsg(f.id);
  if(prev && !(await confirmBox(`“${prev.title}” já veio deste arquivo. Substituir o estudo e o esqueleto pela versão que está no Drive? A versão atual do esqueleto fica guardada em Versões.`, "Substituir"))) return;
  Drive.busy = true; busyBtn(btn, true, "Lendo o estudo…");
  try{
    const {blocks, via} = await studyBlocksFromDrive(f);
    if(!blocks.some(b=>!b.empty)) throw {code:"empty", message:"O arquivo está vazio ou não pôde ser lido."};
    const built = await studyBuild(blocks, f.title);
    const m = built.m; m.folder = prev ? prev.folder : (Drive.path && Drive.path[0] ? cap1(Drive.path[0].name) : "Ministrações"); m.series = driveSeries() || m.series;
    S.lib.folders = [...new Set([...(S.lib.folders||[]), m.folder])]; save("lib");
    Drive.busy = false; busyBtn(btn, false);
    if(via==="texto") toast("Li este arquivo pelo modo texto do Drive: negrito e marca-texto do Word não vieram.", true);
    // reimportar o Word que o próprio app gravou não troca o "original": ele continua sendo o arquivo de onde o estudo veio
    const own = prev && prev.studyDoc && prev.studyDoc.outId===f.id && prev.source && prev.source.kind==="drive";
    await studyImportFinish(built, prev, own ? Object.assign({}, prev.source, {at:Date.now()}) : {kind:"drive", id:f.id, title:f.title, url:f.viewUrl||"", parentId:f.parentId||"", at:Date.now(), study:true});
  }catch(err){ Drive.busy = false; busyBtn(btn, false); console.warn("estudo: importar", err); toast(err && err.code==="empty" ? err.message : (err && err.code && typeof drvErrMsg==="function" && !["no_blob","no_zip"].includes(err.code)) ? drvErrMsg(err) : "Não consegui ler este arquivo como estudo.", true); }
}
async function studyFileImport(files, text, btn, onBuilt){
  busyBtn(btn, true, "Lendo o estudo…");
  try{
    let blocks = [], name = "";
    for(const f of files){ if(f.type && f.type.startsWith("image/")) continue; const b = await studyBlocksFromFile(f); if(blocks.length && b.length) blocks.push({empty:true}); blocks = blocks.concat(b); name = name || f.name; }
    if(text && text.trim()){ if(blocks.length) blocks.push({empty:true}); blocks = blocks.concat(studyBlocksFromText(text)); }
    if(!blocks.some(b=>!b.empty)){ busyBtn(btn, false); toast("Nada para importar. Escolha o Word do estudo ou cole o texto.", true); return false; }
    const built = await studyBuild(blocks, name);
    busyBtn(btn, false);
    if(onBuilt) onBuilt();
    await studyImportFinish(built, null, null);
    return true;
  }catch(e){ busyBtn(btn, false); console.warn("estudo: arquivo", e); toast((e && e.message) || "Não consegui ler o arquivo.", true); return false; }
}

/* ---------- Word do estudo: montar, baixar e gravar no Drive ---------- */
function studyDocModel(m){
  const lines = []; if(m.baseText) lines.push("Texto base: "+m.baseText); const c = plainText(m.proposition||"").replace(/\s+/g," ").trim(); if(c) lines.push("Frase central: "+c);
  const parts = studySections(m).filter(s=>s.key!=="appeal" || studyHas(m.id, "appeal")).map(s=>({level:s.level, title:s.title, html:Rich.edit(studyPart(m.id, s.key))}));
  return {title:m.title, lines, parts};
}
async function studyDocx(m){ await loadScript(LIB.jszip); return Docx.build(studyDocModel(m)); }
const studyFileName = m => ((m.source && m.source.title ? m.source.title.replace(/\.(docx?|pdf|pptx?|odt)$/i,"") : m.title) || "Estudo").replace(/[\\/:*?"<>|]+/g," ").replace(/\s+/g," ").trim().slice(0, 110).replace(/\s*·\s*estudo atual$/i,"") + " · estudo atual.docx";
async function studyDownload(m, btn){
  if(!studyAny(m.id)) return toast("Este estudo ainda está vazio.", true);
  { const ae = document.activeElement; if(ae && ae.dataset && ae.dataset.sp){ ae.blur(); await new Promise(r=>setTimeout(r, 30)); } }
  busyBtn(btn, true, "Montando o Word…");
  try{ const u = await studyDocx(m); busyBtn(btn, false); await download(studyFileName(m), new Blob([u], {type:DOCX_MIME}), "o Word"); }
  catch(e){ busyBtn(btn, false); console.warn(e); toast("Não consegui montar o Word.", true); }
}
/* chamadas que ALTERAM o Drive: nunca são repetidas sozinhas (uma falha de rede não prova que a ação não aconteceu) */
async function drvWrite(tool, input){ if(!Caps.mcp) throw {code:"no_mcp"}; const r = await Caps.mcp.callTool(DRV, tool, input, {cache:false}); return r.payload ?? r; }
let STUDY_DRIVE_BUSY = false;
async function studyToDrive(m, btn){
  if(STUDY_DRIVE_BUSY) return;
  if(!studyAny(m.id)) return toast("Este estudo ainda está vazio.", true);
  if(!Caps.mcp) return toast("O Drive só abre com o PresenterPro aberto no Claude, pela sua conta.", true);
  // fecha a edição em curso antes de gravar, para o que foi digitado por último entrar no arquivo
  { const ae = document.activeElement; if(ae && ae.dataset && ae.dataset.sp){ ae.blur(); await new Promise(r=>setTimeout(r, 30)); } }
  const sd = m.studyDoc || {}, parentId = (m.source && m.source.parentId) || sd.parentId || settings().driveRoot.id, title = studyFileName(m);
  if(!(await confirmBox(sd.outId ? `Atualizar o Word do estudo no Drive? Gravo o estudo de agora como “${title}” e mando para a lixeira do Drive a versão anterior que o próprio PresenterPro tinha gravado. O seu arquivo original não é tocado.` : `Gravar o estudo no Drive? Crio o Word “${title}” na mesma pasta do original. O seu arquivo original não é tocado; daqui em diante este passa a ser o arquivo atual do estudo.`, sd.outId ? "Atualizar no Drive" : "Gravar no Drive"))) return;
  STUDY_DRIVE_BUSY = true; busyBtn(btn, true, "Gravando no Drive…");
  const t0 = Date.now(); let file = null, fail = null;
  try{
    const u = await studyDocx(m), b64 = studyB64.enc(u);
    let content = b64;
    if(b64.length > 700000){   // Word grande: vai como arquivo, se esta visualização aceitar; senão, o pregador baixa e envia
      let fa = false; try{ fa = !!(await Caps.mcp.listTools()).fileArgs; }catch(_){ }
      if(!fa || u.length > 15*1024*1024) throw {code:"too_big"};
      content = {$file:{data:u, name:title, type:DOCX_MIME}};
    }
    try{ file = await drvWrite("create_file", {title, parentId, contentMimeType:DOCX_MIME, disableConversionToGoogleType:true, base64Content:content}); }
    catch(e){
      fail = e;
      // resposta perdida no caminho: confere no Drive se o arquivo chegou a ser criado, em vez de criar outro
      if(e && ["server_unavailable","upstream_error"].includes(e.code)){
        try{ const p = await drvCall("search_files", {query:`parentId = '${parentId}' and title contains '${title.replace(/\.docx$/,"").replace(/['\\]/g," ").split(" · ")[0].trim()}'`, pageSize:25, excludeContentSnippets:true});
          file = ((p && p.files) || []).find(x=>x.title===title && x.id !== sd.outId && Date.parse(x.createdTime||0) >= t0 - 90000) || null; }catch(_){ }
      }
      if(!file) throw e;
    }
    if(!file || !file.id) throw fail || {code:"upstream_error"};
    const old = sd.outId && sd.outId !== file.id ? sd.outId : "";
    m.studyDoc = {outId:file.id, outUrl:file.viewUrl||"", outTitle:file.title||title, outAt:Date.now(), parentId};
    const st = S.studies[m.id]; if(st){ st.sent = st.edited || st.updated || Date.now(); save("study", m.id); }
    save("msg", m.id);
    let trashed = true;
    if(old){ try{ await drvWrite("trash_file", {fileId:old}); }catch(e){ trashed = false; console.warn("estudo: lixeira", e); } }
    STUDY_DRIVE_BUSY = false; busyBtn(btn, false);
    if(UI.view==="estudo" && UI.cur===m.id) render();
    toast(old && !trashed ? "Estudo gravado no Drive. Não consegui mandar a versão anterior para a lixeira: apague-a no Drive para não ficar com duas." : old ? "Estudo atualizado no Drive. A versão anterior foi para a lixeira do Drive." : "Estudo gravado no Drive, na mesma pasta do original.", old && !trashed);
  }catch(e){
    STUDY_DRIVE_BUSY = false; busyBtn(btn, false); console.warn("estudo: Drive", e);
    const c = e && e.code;
    toast(c==="too_big" ? "Este estudo ficou grande demais para gravar pelo app. Use Baixar Word e envie o arquivo ao Drive."
      : c==="not_in_manifest" || c==="approval_required" || c==="consent_required" ? "O PresenterPro ainda não tem a sua permissão para criar arquivos no Drive. Toque de novo em Atualizar no Drive e permita quando o Claude perguntar."
      : c==="server_unavailable" || c==="upstream_error" ? "O Drive não respondeu. Confira na pasta se o arquivo apareceu antes de tentar de novo."
      : (typeof drvErrMsg==="function" ? drvErrMsg(e) : "Não consegui gravar no Drive agora."), true);
  }
}

/* ---------- tela: Estudo completo ---------- */
function studyChip(m){
  const st = studyOf(m.id), sd = m.studyDoc || {}, pend = ((st && st.edited) || 0) > ((st && st.sent) || 0), fromDrive = !!(m.source && m.source.kind==="drive");
  return {pend, text: pend ? (sd.outId ? "alterado depois do último envio ao Drive" : fromDrive ? "corrigido aqui · ainda não gravado no Drive" : "ainda não gravado no Drive") : sd.outId ? "Drive em dia" : fromDrive ? "igual ao original do Drive" : "guardado no PresenterPro"};
}
function studyCounts(m){ studySections(m).forEach(s=>{ const c = [...document.querySelectorAll(".stsec[data-sec]")].find(x=>x.dataset.sec===s.key); const e = c && c.querySelector("[data-cnt]"); if(!e) return; const w = studyWords(studyPart(m.id, s.key)), k = studyWords(s.get()); e.textContent = (w ? `${w} palavras` : "vazio") + (k ? ` · esqueleto ${k}` : ""); }); }
Views.estudo = el => {
  const m = curMsg();
  if(!m){ el.innerHTML = `<div class="vhead"><h1>Estudo completo</h1></div><div class="empty">Escolha uma mensagem para ver o estudo dela.<div class="row" style="justify-content:center;margin-top:12px"><button class="btn" data-go="mensagens">Abrir biblioteca</button><button class="btn pri" data-go="drive">${ic("drive")}Importar um estudo do Drive</button></div></div>`; return; }
  const st = studyOf(m.id), secs = studySections(m), sd = m.studyDoc || {}, any = studyAny(m.id);
  const chip = studyChip(m);
  const when = sd.outAt ? new Date(sd.outAt).toLocaleString("pt-BR", {day:"2-digit", month:"2-digit", hour:"2-digit", minute:"2-digit"}) : "";
  const tot = secs.reduce((a,s)=>a + studyWords(studyPart(m.id, s.key)), 0), skl = secs.reduce((a,s)=>a + studyWords(s.get()), 0);
  // trechos guardados cujo tópico ou subtópico foi apagado (ou trocado numa reimportação): ficam à vista, para nada sumir calado
  const known = new Set(secs.map(s=>s.key)), orf = st && st.parts ? Object.keys(st.parts).filter(k=>!known.has(k) && studyHas(m.id, k)) : [];
  el.innerHTML = `
  <div class="vhead" style="align-items:center">
    <div class="row"><span class="chip st-pronto">${ic("file")}Estudo completo</span>${m.source&&m.source.kind==="drive"&&m.source.url?`<a class="chip" href="${esc(m.source.url)}" target="_blank" rel="noopener" title="O arquivo original, que o PresenterPro nunca altera">${ic("drive")}Original no Drive</a>`:""}${sd.outUrl?`<a class="chip" href="${esc(sd.outUrl)}" target="_blank" rel="noopener" title="O Word atual do estudo, gravado pelo PresenterPro">${ic("drive")}Word atual · ${esc(when)}</a>`:""}${any ? `<span class="chip ${chip.pend?"st-rascunho":""}" id="stPend">${chip.text}</span>` : ""}<span class="muted small" id="savedAt">Salvo automaticamente</span></div>
    <div class="row">
      <button class="btn" data-ea="editor" title="Voltar ao esqueleto da pregação">${ic("edit")}Esqueleto</button>
      <button class="btn" data-ea="skel" title="A IA tira do estudo o esqueleto de púlpito: introdução, observações e conclusão">✂ Gerar esqueleto do estudo</button>
      <button class="btn" data-ea="word">${ic("dl")}Baixar Word</button>
      <button class="btn gold" data-ea="drive" title="Grava este estudo como um Word só no Drive; a versão anterior gravada pelo app vai para a lixeira">${ic("drive")}Atualizar no Drive</button>
    </div>
  </div>
  <div class="rtb-wrap">${Rich.toolbarHTML()}</div>
  <h1 class="stdy-title">${esc(m.title)}</h1>
  <p class="muted small" style="margin:2px 0 14px">${m.baseText?`<b>${esc(m.baseText)}</b> · `:""}${tot ? `${tot.toLocaleString("pt-BR")} palavras no estudo · ${skl.toLocaleString("pt-BR")} no esqueleto` : "Sem estudo guardado ainda"}. Este é o texto completo, a fonte: o que você corrigir aqui fica guardado no PresenterPro e vai para o Drive quando tocar em <b>Atualizar no Drive</b>.</p>
  ${any ? "" : `<div class="card" style="margin-bottom:14px;border-style:dashed"><h3>Como o estudo chega aqui</h3><p class="small" style="margin:0">1. Em <b>Drive · Ministrações</b>, toque em <b>Estudo → esqueleto</b> no Word do estudo: o texto completo fica guardado aqui, repartido por tópico e subtópico, e o esqueleto enxuto é gerado no mesmo passo.<br>2. Ou cole o texto de cada trecho nos campos abaixo.<br>3. Quando você usa <b>Enxugar para o púlpito</b> no Editor, o texto longo de antes também fica guardado aqui.</p></div>`}
  <div class="stdy">${secs.map(s=>{ const w = studyWords(studyPart(m.id, s.key)), k = studyWords(s.get()); return `<section class="card stsec lv${s.level}${s.topic!==undefined?" tn"+(s.topic%6+1):""}" data-sec="${esc(s.key)}">
      <div class="stsec-h"><h3>${esc(s.title)}</h3><span class="row" style="gap:6px"><span class="muted small" data-cnt>${w ? `${w} palavras` : "vazio"}${k ? ` · esqueleto ${k}` : ""}</span><button class="btn sm" type="button" data-sk1="${esc(s.key)}" title="A IA refaz só o esqueleto deste trecho, a partir do que está escrito aqui" ${w?"":"disabled"}>✂ Refazer o esqueleto deste trecho</button></span></div>
      ${Rich.field("study", studyPart(m.id, s.key), `data-sp="${esc(s.key)}"`, s.level===2 ? "O estudo completo deste subtópico" : s.key.startsWith("t:") ? "O que é geral do tópico, antes dos subtópicos" : "O estudo completo deste trecho")}
    </section>`; }).join("")}${orf.length ? `<section class="card stsec st-orfs"><div class="stsec-h"><h3>Trechos de tópicos que não existem mais</h3><span class="muted small">${orf.length} ${orf.length===1?"guardado":"guardados"}</span></div>
      <p class="muted small" style="margin:0 0 8px">Estes textos eram de tópicos ou subtópicos que foram apagados ou trocados no Editor. Copie o que quiser para um trecho acima. Eles não aparecem no Palco nem entram no Word.</p>
      ${orf.map(k=>`<div class="st-orf"><div class="st-orft">${Rich.out(studyPart(m.id, k))}</div><button class="btn sm" type="button" data-orfdel="${esc(k)}">Excluir este trecho</button></div>`).join("")}</section>` : ""}</div>`;
  const cnt = debounce(t=>{ const sec = t.closest(".stsec"), c = sec && sec.querySelector("[data-cnt]"), b = sec && sec.querySelector("[data-sk1]"); if(!c) return; const w = studyWords(t.innerHTML), s = secs.find(x=>x.key===t.dataset.sp), k = s ? studyWords(s.get()) : 0; c.textContent = (w ? `${w} palavras` : "vazio") + (k ? ` · esqueleto ${k}` : ""); if(b) b.disabled = !w; const p = $("#stPend"); if(p && UI.view==="estudo" && UI.cur===m.id){ const c2 = studyChip(m); p.textContent = c2.text; p.classList.toggle("st-rascunho", c2.pend); } }, 500);
  el.addEventListener("input", e=>{ const t = e.target; if(!t.dataset || !t.dataset.sp) return; studySet(m.id, t.dataset.sp, t.innerHTML); markSaved(); cnt(t); });
  el.addEventListener("click", e=>{
    const a = e.target.closest("[data-ea]"), k = e.target.closest("[data-sk1]"), od = e.target.closest("[data-orfdel]");
    if(od){ confirmBox("Excluir este trecho guardado do estudo? Não dá para desfazer.", "Excluir").then(y=>{ if(!y) return; studySet(m.id, od.dataset.orfdel, ""); if(UI.view==="estudo" && UI.cur===m.id) render(); }); return; }
    if(k){ studySkeleton(m, {keys:[k.dataset.sk1], confirm:true}); return; }
    if(!a) return;
    if(a.dataset.ea==="editor") go("editor", m.id);
    if(a.dataset.ea==="skel") studySkeleton(m, {confirm:true});
    if(a.dataset.ea==="word") studyDownload(m, a);
    if(a.dataset.ea==="drive") studyToDrive(m, a);
  });
};
