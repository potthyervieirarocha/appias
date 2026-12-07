#!/usr/bin/env python3
"""Junta o roteiro inicial e os arquivos gN_dados*.json em heredograma/dados.json.

Uso: python3 build.py            (gera dados.json e imprime um relatório de conferência)
"""
import glob
import json
import os
import re
import sys

BASE = os.path.dirname(os.path.abspath(__file__))
NOTAS = os.path.join(os.path.dirname(BASE), "research_notes", "Heredograma dos avivamentos cristãos")
SAIDA = os.path.join(BASE, "dados.json")

ERAS = [
    {"n": 1, "ate": 500, "nome": "Igreja primitiva e Pais", "faixa": "séc. I–V"},
    {"n": 2, "ate": 1500, "nome": "Idade Média", "faixa": "séc. VI–XV"},
    {"n": 3, "ate": 1700, "nome": "Reforma, puritanos e pietismo", "faixa": "séc. XVI–XVII"},
    {"n": 4, "ate": 1800, "nome": "Grandes Despertamentos", "faixa": "séc. XVIII"},
    {"n": 5, "ate": 1900, "nome": "Avivamentos e missões", "faixa": "séc. XIX"},
    {"n": 6, "ate": 1946, "nome": "Pentecostalismo e avivamentos mundiais", "faixa": "1901–1946"},
    {"n": 7, "ate": 1979, "nome": "Cura, evangelismo e renovação carismática", "faixa": "1947–1979"},
    {"n": 8, "ate": 9999, "nome": "Tempo presente", "faixa": "1980–hoje"},
]

TAGS = {
    "oracao-prolongada": "Oração prolongada",
    "madrugada": "Madrugadas e vigílias",
    "jejum": "Jejum",
    "escritura": "Imersão nas Escrituras",
    "solitude": "Solitude e silêncio",
    "diario": "Diário e autoexame",
    "arrependimento": "Arrependimento e confissão",
    "santidade": "Busca de santidade",
    "busca-espirito": "Busca do Espírito Santo",
    "intercessao": "Intercessão persistente",
    "comunidade": "Comunidade e pequenos grupos",
    "simplicidade": "Simplicidade e generosidade",
    "fe-provisao": "Viver pela fé",
    "leitura-devocional": "Leitura devocional",
    "pregacao-itinerante": "Pregação itinerante",
    "servico-pobres": "Serviço aos pobres",
    "adoracao": "Adoração e hinos",
    "sofrimento": "Sofrimento suportado",
    "mentoria": "Mentoria e discipulado",
    "obediencia": "Obediência imediata",
    "cura-milagres": "Cura e milagres",
    "missoes": "Impulso missionário",
    "estudo": "Estudo e escrita",
}

LIGACOES = {"pessoal", "leitura", "tradicao"}
CONFIANCAS = {"documentada", "provavel", "inferida"}
avisos = []


def aviso(msg):
    avisos.append(msg)


def era_de(ano):
    for e in ERAS:
        if ano <= e["ate"]:
            return e["n"]
    return 8


def ler_roteiro():
    pessoas = {}
    caminho = os.path.join(NOTAS, "00_roteiro_inicial.md")
    for linha in open(caminho, encoding="utf-8"):
        partes = [p.strip() for p in re.split(r"\s\|(?:\s|$)", linha.rstrip("\n"))]
        if len(partes) < 9 or not re.fullmatch(r"-?\d+", partes[3]):
            continue
        partes += [""] * (10 - len(partes))
        pid, nome, anos, ano, grupo, papel, princ, status, outras, nota = partes[:10]
        pessoas[pid] = {
            "id": pid, "nome": nome, "anos": anos, "ano": int(ano), "grupo": grupo,
            "papel": papel, "_princ": None if princ == "-" else princ,
            "_status": status, "_outras": outras, "nota": nota, "ok": False,
        }
    return pessoas


def outras_do_roteiro(texto, nomes):
    saida = []
    for item in texto.split(";"):
        item = item.strip()
        if not item or item == "-":
            continue
        m = re.match(r"\[([a-z0-9-]+)\]\s*(.*)", item)
        if m:
            oid = m.group(1)
            saida.append({"id": oid if oid in nomes else None,
                          "nome": nomes.get(oid, oid) + (" " + m.group(2) if m.group(2) else "")})
        else:
            saida.append({"id": None, "nome": item})
    return saida[:2]


def texto(v):
    if v is None:
        return ""
    if isinstance(v, (list, tuple)):
        return " ".join(texto(x) for x in v)
    return str(v).strip()


def lista(v):
    if v is None:
        return []
    if isinstance(v, str):
        return [v.strip()] if v.strip() else []
    return [texto(x) for x in v if texto(x)]


def ref(r, conhecidos, quem):
    if not isinstance(r, dict):
        return None
    rid = r.get("id") or None
    if rid and rid not in conhecidos:
        aviso(f"{quem}: referência com id desconhecido '{rid}' ({r.get('nome')}), tratado como externo")
        rid = None
    lig = r.get("ligacao") if r.get("ligacao") in LIGACOES else "pessoal"
    conf = r.get("confianca") if r.get("confianca") in CONFIANCAS else "provavel"
    return {"id": rid, "nome": texto(r.get("nome")), "como": texto(r.get("como")),
            "lig": lig, "conf": conf, "fonte": texto(r.get("fonte"))}


def carregar_pesquisa():
    achados, avivamentos, ajustes = {}, [], {}
    for arq in sorted(glob.glob(os.path.join(NOTAS, "g*_dados*.json"))):
        try:
            d = json.load(open(arq, encoding="utf-8"))
        except Exception as exc:  # noqa: BLE001
            aviso(f"JSON inválido: {os.path.basename(arq)} ({exc})")
            continue
        grupo = d.get("grupo") or re.match(r"(g\d+)", os.path.basename(arq)).group(1)
        for p in d.get("pessoas", []):
            if not isinstance(p, dict) or not p.get("id"):
                continue
            p["_grupo"] = grupo
            achados.setdefault(p["id"], []).append(p)
        for a in d.get("avivamentos", []):
            if isinstance(a, dict) and a.get("id"):
                a["_grupo"] = grupo
                avivamentos.append(a)
        if d.get("ajustes"):
            ajustes[grupo] = (ajustes.get(grupo, "") + " " + texto(d["ajustes"])).strip()
    return achados, avivamentos, ajustes


def tamanho_bio(p):
    return len(json.dumps(p.get("biografia", {}), ensure_ascii=False))


def montar():
    roteiro = ler_roteiro()
    achados, avivs, ajustes = carregar_pesquisa()

    escolhidos = {}
    for pid, versoes in achados.items():
        dono = roteiro.get(pid, {}).get("grupo")
        versoes.sort(key=lambda p: (p["_grupo"] == dono, p.get("papel") == "destaque", tamanho_bio(p)), reverse=True)
        if len(versoes) > 1:
            aviso(f"{pid}: definido em {[v['_grupo'] for v in versoes]}, usando {versoes[0]['_grupo']}")
        escolhidos[pid] = versoes[0]

    conhecidos = set(roteiro) | set(escolhidos)
    nomes = {pid: p["nome"] for pid, p in roteiro.items()}
    nomes.update({pid: texto(p.get("nome")) or nomes.get(pid, pid) for pid, p in escolhidos.items()})

    pessoas = {}
    for pid in conhecidos:
        base = roteiro.get(pid)
        pesq = escolhidos.get(pid)
        if pesq:
            bio = pesq.get("biografia") or {}
            ano = pesq.get("ano_ref")
            if not isinstance(ano, (int, float)):
                ano = base["ano"] if base else 0
                aviso(f"{pid}: ano_ref ausente, usando {ano}")
            frase = bio.get("frase") if isinstance(bio.get("frase"), dict) and texto(bio["frase"].get("texto")) else None
            p = {
                "id": pid, "nome": nomes[pid], "anos": texto(pesq.get("anos")) or (base or {}).get("anos", ""),
                "ano": int(ano), "local": texto(pesq.get("local")), "tradicao": texto(pesq.get("tradicao")),
                "papel": pesq.get("papel") if pesq.get("papel") in ("destaque", "ponte") else (base or {}).get("papel", "destaque"),
                "avivamento": texto(pesq.get("avivamento")), "resumo": texto(pesq.get("resumo")),
                "principal": ref(pesq.get("principal"), conhecidos, pid) if pid != "pentecostes" else None,
                "outras": [r for r in (ref(o, conhecidos, pid) for o in (pesq.get("outras") or [])) if r and r["nome"]][:2],
                "bio": {
                    "trajetoria": lista(bio.get("trajetoria")), "encontro": texto(bio.get("encontro")),
                    "tracos": lista(bio.get("tracos")), "padroes": lista(bio.get("padroes")),
                    "habilidades": lista(bio.get("habilidades")),
                    "disciplinas": [{"nome": texto(x.get("nome")), "detalhe": texto(x.get("detalhe"))}
                                    for x in (bio.get("disciplinas") or []) if isinstance(x, dict) and texto(x.get("nome"))],
                    "frase": {"texto": texto(frase.get("texto")), "fonte": texto(frase.get("fonte"))} if frase else None,
                    "sombras": texto(bio.get("sombras")), "legado": texto(bio.get("legado")),
                },
                "tags": [t for t in lista(pesq.get("tags")) if t in TAGS],
                "fontes": [{"titulo": texto(f.get("titulo")), "url": texto(f.get("url"))}
                           for f in (pesq.get("fontes") or []) if isinstance(f, dict) and texto(f.get("titulo"))],
                "ok": True,
            }
            desconhecidas = [t for t in lista(pesq.get("tags")) if t not in TAGS]
            if desconhecidas:
                aviso(f"{pid}: tags fora do vocabulário removidas {desconhecidas}")
            if pid != "pentecostes" and (not p["principal"] or not p["principal"]["id"]):
                reserva = (base or {}).get("_princ")
                aviso(f"{pid}: principal sem id válido, usando o do roteiro ({reserva})")
                p["principal"] = {"id": reserva, "nome": nomes.get(reserva, reserva or ""), "como": "",
                                  "lig": "tradicao", "conf": "inferida", "fonte": ""}
        else:
            p = {
                "id": pid, "nome": base["nome"], "anos": base["anos"], "ano": base["ano"], "local": "",
                "tradicao": "", "papel": base["papel"], "avivamento": "", "resumo": "",
                "principal": None if not base["_princ"] else {
                    "id": base["_princ"], "nome": nomes.get(base["_princ"], base["_princ"]), "como": "",
                    "lig": "leitura" if base["_princ"] == "pentecostes" else "pessoal",
                    "conf": "provavel" if base["_status"] == "D" else "inferida", "fonte": ""},
                "outras": [dict(o, como="", lig="pessoal", conf="inferida", fonte="")
                           for o in outras_do_roteiro(base["_outras"], nomes)],
                "bio": {"trajetoria": [], "encontro": "", "tracos": [], "padroes": [], "habilidades": [],
                        "disciplinas": [], "frase": None, "sombras": "", "legado": ""},
                "tags": [], "fontes": [], "ok": False,
            }
        p["era"] = era_de(p["ano"])
        pessoas[pid] = p

    # Conferências de estrutura
    for pid, p in pessoas.items():
        pr = p["principal"]
        if pid == "pentecostes":
            continue
        if not pr or pr["id"] not in pessoas:
            aviso(f"{pid}: principal inexistente ({pr and pr['id']}), ligado à raiz")
            p["principal"] = {"id": "pentecostes", "nome": nomes["pentecostes"], "como": "", "lig": "leitura",
                              "conf": "inferida", "fonte": ""}
        elif pessoas[pr["id"]]["ano"] > p["ano"]:
            aviso(f"{pid} ({p['ano']}): principal {pr['id']} é posterior ({pessoas[pr['id']]['ano']})")
    for pid in pessoas:  # ciclos
        visto, cur = set(), pid
        while cur and cur != "pentecostes":
            if cur in visto:
                aviso(f"CICLO envolvendo {pid}; religando {cur} à raiz")
                pessoas[cur]["principal"]["id"] = "pentecostes"
                break
            visto.add(cur)
            cur = pessoas[cur]["principal"]["id"] if pessoas[cur]["principal"] else None

    sem_pesquisa = sorted(pid for pid, p in pessoas.items() if not p["ok"])
    tem_filho = {p["principal"]["id"] for p in pessoas.values() if p["principal"]}

    vistos, avivamentos = set(), []
    for a in sorted(avivs, key=lambda a: (a.get("ano_inicio") or 0)):
        if a["id"] in vistos:
            continue
        vistos.add(a["id"])
        ini = a.get("ano_inicio")
        if not isinstance(ini, (int, float)):
            aviso(f"avivamento {a['id']}: sem ano_inicio")
            continue
        fim = a.get("ano_fim") if isinstance(a.get("ano_fim"), (int, float)) else ini
        avivamentos.append({
            "id": a["id"], "nome": texto(a.get("nome")), "ini": int(ini), "fim": int(fim),
            "local": texto(a.get("local")), "desc": texto(a.get("descricao")),
            "pessoas": [x for x in lista(a.get("pessoas")) if x in pessoas], "fonte": texto(a.get("fonte")),
            "era": era_de(int(ini)),
        })

    padroes = []
    arq_padroes = os.path.join(BASE, "padroes.json")
    if os.path.exists(arq_padroes):
        padroes = json.load(open(arq_padroes, encoding="utf-8"))

    return pessoas, avivamentos, ajustes, sem_pesquisa, tem_filho, padroes


def main():
    remover = "--remover-sem-pesquisa" in sys.argv
    pessoas, avivamentos, ajustes, sem_pesquisa, tem_filho, padroes = montar()
    if remover:
        mudou = True
        while mudou:  # tira folhas sem pesquisa, de baixo para cima
            mudou = False
            tem_filho = {p["principal"]["id"] for p in pessoas.values() if p["principal"]}
            for pid in list(pessoas):
                if not pessoas[pid]["ok"] and pid not in tem_filho and pid != "pentecostes":
                    del pessoas[pid]
                    mudou = True
        for a in avivamentos:
            a["pessoas"] = [x for x in a["pessoas"] if x in pessoas]
        for p in pessoas.values():
            for o in p["outras"]:
                if o["id"] and o["id"] not in pessoas:
                    o["id"] = None
    ordem = sorted(pessoas.values(), key=lambda p: (p["ano"], p["nome"]))
    dados = {
        "gerado": "2026-12-07",
        "eras": [{"n": e["n"], "nome": e["nome"], "faixa": e["faixa"]} for e in ERAS],
        "tags": TAGS,
        "pessoas": ordem,
        "avivamentos": avivamentos,
        "padroes": padroes,
    }
    json.dump(dados, open(SAIDA, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(f"pessoas: {len(ordem)} (pesquisadas: {sum(p['ok'] for p in ordem)}; pontes: {sum(p['papel'] == 'ponte' for p in ordem)})")
    print(f"avivamentos: {len(avivamentos)}  |  dados.json: {os.path.getsize(SAIDA) / 1024:.0f} KB")
    restantes = sorted(pid for pid, p in pessoas.items() if not p["ok"])
    print(f"sem pesquisa ({len(restantes)}): {', '.join(restantes)}")
    conf = {}
    for p in ordem:
        if p["principal"] and p["ok"]:
            conf[p["principal"]["conf"]] = conf.get(p["principal"]["conf"], 0) + 1
    print("confiança das ligações principais:", conf)
    print(f"avisos ({len(avisos)}):")
    for a in avisos:
        print("  -", a)


if __name__ == "__main__":
    main()
