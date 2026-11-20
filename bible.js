/* PresenterPro · Bíblia: livros, referências e carregamento das versões */
(function(){
const BOOKS = [
 ["Gênesis","Gn",["gn","gen","genesis"]],["Êxodo","Êx",["ex","exo","exodo"]],["Levítico","Lv",["lv","lev","levitico"]],["Números","Nm",["nm","num","numeros"]],["Deuteronômio","Dt",["dt","deut","deuteronomio"]],
 ["Josué","Js",["js","jos","josue"]],["Juízes","Jz",["jz","jui","juizes"]],["Rute","Rt",["rt","rute"]],["1 Samuel","1Sm",["1sm","1sam","1samuel"]],["2 Samuel","2Sm",["2sm","2sam","2samuel"]],
 ["1 Reis","1Rs",["1rs","1re","1reis"]],["2 Reis","2Rs",["2rs","2re","2reis"]],["1 Crônicas","1Cr",["1cr","1cro","1cronicas"]],["2 Crônicas","2Cr",["2cr","2cro","2cronicas"]],["Esdras","Ed",["ed","esd","esdras"]],
 ["Neemias","Ne",["ne","nee","neemias"]],["Ester","Et",["et","est","ester"]],["Jó","Jó",["jo_","job","jó"]],["Salmos","Sl",["sl","sal","salmo","salmos"]],["Provérbios","Pv",["pv","pro","prov","proverbios"]],
 ["Eclesiastes","Ec",["ec","ecl","eclesiastes"]],["Cânticos","Ct",["ct","can","cantares","canticos","cantico"]],["Isaías","Is",["is","isa","isaias"]],["Jeremias","Jr",["jr","jer","jeremias"]],["Lamentações","Lm",["lm","lam","lamentacoes"]],
 ["Ezequiel","Ez",["ez","eze","ezequiel"]],["Daniel","Dn",["dn","dan","daniel"]],["Oseias","Os",["os","ose","oseias"]],["Joel","Jl",["jl","joel"]],["Amós","Am",["am","amos"]],
 ["Obadias","Ob",["ob","oba","obadias"]],["Jonas","Jn",["jn","jon","jonas"]],["Miqueias","Mq",["mq","miq","miqueias"]],["Naum","Na",["na","nau","naum"]],["Habacuque","Hc",["hc","hab","habacuque"]],
 ["Sofonias","Sf",["sf","sof","sofonias"]],["Ageu","Ag",["ag","age","ageu"]],["Zacarias","Zc",["zc","zac","zacarias"]],["Malaquias","Ml",["ml","mal","malaquias"]],
 ["Mateus","Mt",["mt","mat","mateus"]],["Marcos","Mc",["mc","mar","marcos"]],["Lucas","Lc",["lc","luc","lucas"]],["João","Jo",["jo","joa","joao"]],["Atos","At",["at","ato","atos"]],
 ["Romanos","Rm",["rm","rom","romanos"]],["1 Coríntios","1Co",["1co","1cor","1corintios"]],["2 Coríntios","2Co",["2co","2cor","2corintios"]],["Gálatas","Gl",["gl","gal","galatas"]],["Efésios","Ef",["ef","efe","efesios"]],
 ["Filipenses","Fp",["fp","fil","filipenses"]],["Colossenses","Cl",["cl","col","colossenses"]],["1 Tessalonicenses","1Ts",["1ts","1tes","1tessalonicenses"]],["2 Tessalonicenses","2Ts",["2ts","2tes","2tessalonicenses"]],["1 Timóteo","1Tm",["1tm","1tim","1timoteo"]],
 ["2 Timóteo","2Tm",["2tm","2tim","2timoteo"]],["Tito","Tt",["tt","tit","tito"]],["Filemom","Fm",["fm","flm","filemom","filemon"]],["Hebreus","Hb",["hb","heb","hebreus"]],["Tiago","Tg",["tg","tia","tiago"]],
 ["1 Pedro","1Pe",["1pe","1ped","1pedro"]],["2 Pedro","2Pe",["2pe","2ped","2pedro"]],["1 João","1Jo",["1jo","1joa","1joao"]],["2 João","2Jo",["2jo","2joa","2joao"]],["3 João","3Jo",["3jo","3joa","3joao"]],
 ["Judas","Jd",["jd","jud","judas"]],["Apocalipse","Ap",["ap","apo","apocalipse"]]
];
const VERSIONS = {
  blivre:{name:"Bíblia Livre",short:"BLivre",file:"bible-blivre.json",lic:"Bíblia Livre (CC BY)"},
  blivretr:{name:"Bíblia Livre · Textus Receptus",short:"BLivre TR",file:"bible-blivretr.json",lic:"Bíblia Livre TR (CC BY)"},
  nva:{name:"Nova Versão de Acesso Livre",short:"NVA",file:"bible-nva.json",lic:"NVA — Nova Versão de Acesso Livre"},
  kjv:{name:"King James Version 1769 (inglês)",short:"KJV",file:"bible-kjv.json",lic:"KJV 1769 (domínio público)",lang:"en"}
};
const SOURCES = [
  ["Bíblia Livre e Bíblia Livre TR","Tradução livre em português (CC BY), via scrollmapper/bible_databases"],
  ["NVA — Nova Versão de Acesso Livre","Tradução livre em português"],
  ["King James Version 1769","Domínio público"],
  ["Texto original hebraico e grego com Strong por palavra","STEPBible.org — TAHOT/TAGNT, Tyndale House Cambridge (CC BY 4.0)"],
  ["Dicionário Strong hebraico (1894) e grego (1890)","Domínio público; edição digital Open Scriptures (CC BY-SA)"],
  ["Referências cruzadas","OpenBible.info (CC BY), base no Treasury of Scripture Knowledge (domínio público)"]
];
/* ---- recursos de estudo (carregados sob demanda) ---- */
const jget = (()=>{ const c = {}; return u => c[u] || (c[u] = fetch(u).then(r=>{ if(!r.ok) throw new Error("indisponível"); return r.json(); }).catch(e=>{ delete c[u]; throw e; })); })();
async function inter(b, c, v){ const d = await jget(`inter/${b}.json`); return (d[c-1] && d[c-1][v-1]) || []; }
async function lex(n){ const d = await jget("strongs.json"); return d[n] || null; }
function decX(s){ const [a, z] = s.split("-"); const [b,c,v] = a.split(".").map(Number); let v2 = v; if(z){ const p = z.split(".").map(Number); v2 = p.length===1 ? p[0] : null; } return {b, c, v1:v, v2: v2 || v, cross: !!(z && z.includes("."))}; }
async function xrefs(b, c, v){ const d = await jget("xrefs.json"); return (d[`${b}.${c}.${v}`] || []).map(decX); }
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[\s.º°ª]/g,"").replace(/^i(?=[a-z])/,"1").replace(/^ii(?=[a-z])/,"2").replace(/^iii(?=[a-z])/,"3").replace(/^primeira|^primeiro/,"1").replace(/^segunda|^segundo/,"2").replace(/^terceira|^terceiro/,"3");
const IDX = {};
BOOKS.forEach((b,i)=>{ [b[0],b[1],...b[2]].forEach(k=>{ IDX[norm(k)] = i; }); });
IDX["jo"] = 42; IDX["job"] = 17;
function findBook(s){
  if(/^j[óò]$/i.test(String(s).trim())) return 17;
  const k = norm(s);
  if(k in IDX) return IDX[k];
  if(k === "jo") return 42;
  // prefixo único
  let hit = -1;
  for(const key in IDX){ if(key.startsWith(k) && k.length>=2){ if(hit===-1) hit = IDX[key]; else if(hit!==IDX[key]) return hit; } }
  return hit;
}
/* "Jo 3:16-18", "1Co 13", "Sl 23.1", "joão 3 16" */
function parseRef(str){
  if(!str) return null;
  const m = String(str).trim().match(/^((?:[1-3]|i{1,3})?\s*[A-Za-zÀ-ÿ.]+)\s*(\d+)?(?:\s*[:.,\s]\s*(\d+)(?:\s*[-–]\s*(\d+))?)?/);
  if(!m) return null;
  const b = findBook(m[1]);
  if(b < 0) return null;
  return {b, c: m[2] ? +m[2] : 1, v1: m[3] ? +m[3] : null, v2: m[4] ? +m[4] : (m[3] ? +m[3] : null)};
}
function refLabel(r, long){
  if(!r) return "";
  const n = long ? BOOKS[r.b][0] : BOOKS[r.b][1];
  if(!r.v1) return `${n} ${r.c}`;
  return `${n} ${r.c}:${r.v1}${r.v2 && r.v2!==r.v1 ? "–"+r.v2 : ""}`;
}
const cache = {}, loading = {};
function load(ver){
  ver = VERSIONS[ver] ? ver : "blivre";
  if(cache[ver]) return Promise.resolve(cache[ver]);
  if(!loading[ver]) loading[ver] = fetch(VERSIONS[ver].file).then(r=>{ if(!r.ok) throw new Error("Bíblia indisponível"); return r.json(); }).then(d=>{ cache[ver]=d; return d; }).catch(e=>{ delete loading[ver]; throw e; });
  return loading[ver];
}
async function getText(r, ver){
  const d = await load(ver);
  const ch = d[r.b] && d[r.b][r.c-1];
  if(!ch) return "";
  const a = r.v1 || 1, z = r.v1 ? (r.v2 || r.v1) : ch.length;
  return ch.slice(a-1, z).map((t,i)=> (z>a ? `${a+i} ` : "") + t).join(" ");
}
async function search(q, ver, max=200){
  const d = await load(ver), out = [], nq = norm2(q).trim();
  if(nq.length < 3) return out;
  const re = new RegExp("(^|[^a-z0-9])" + nq.replace(/[.*+?^${}()|[\]\\]/g,"\\$&") + "(?![a-z])");
  for(let b=0;b<d.length;b++) for(let c=0;c<d[b].length;c++) for(let v=0;v<d[b][c].length;v++){
    if(re.test(norm2(d[b][c][v]))){ out.push({b,c:c+1,v:v+1,v1:v+1,t:d[b][c][v]}); if(out.length>=max) return out; }
  }
  return out;
}
const norm2 = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
function splitVerses(text, max=380){
  const bits = String(text||"").split(/\s(?=\d{1,3} )/), out = []; let cur = "";
  const push = t => { if(t.length <= max) return out.push(t); const sent = t.split(/(?<=[.;:!?])\s+/); let c = ""; sent.forEach(x=>{ if(c && (c+" "+x).length > max){ out.push(c); c = x; } else c = c ? c+" "+x : x; }); if(c) out.push(c); };
  bits.forEach(b=>{ if(cur && (cur+" "+b).length > max){ push(cur); cur = b; } else cur = cur ? cur+" "+b : b; });
  if(cur) push(cur);
  return out.length ? out : [""];
}
window.Bible = {inter, lex, xrefs, SOURCES, splitVerses, BOOKS, VERSIONS, parseRef, refLabel, load, getText, search, norm2, chapters:(b)=>({0:50,1:40,2:27,3:36,4:34,5:24,6:21,7:4,8:31,9:24,10:22,11:25,12:29,13:36,14:10,15:13,16:10,17:42,18:150,19:31,20:12,21:8,22:66,23:52,24:5,25:48,26:12,27:14,28:3,29:9,30:1,31:4,32:7,33:3,34:3,35:3,36:2,37:14,38:4,39:28,40:16,41:24,42:21,43:28,44:16,45:16,46:13,47:6,48:6,49:4,50:4,51:5,52:3,53:6,54:4,55:3,56:1,57:13,58:5,59:5,60:3,61:5,62:1,63:1,64:1,65:22})[b]};
})();
