# Esquema do arquivo de dados (JSON) de cada grupo

Além das notas em Markdown, cada pesquisador grava um arquivo JSON com as pessoas e os avivamentos do seu grupo. Esse JSON alimenta uma página interativa (um heredograma), então siga o esquema à risca. Todo o texto em português do Brasil.

Se o arquivo ficar grande demais para gravar de uma vez, divida em partes com o mesmo formato: `gN_dados_1.json`, `gN_dados_2.json`. Depois de gravar, valide cada arquivo com `python3 -m json.tool ARQUIVO > /dev/null` e corrija até passar.

## Estrutura

```json
{
  "grupo": "g4",
  "pessoas": [ { ...pessoa... } ],
  "avivamentos": [ { ...avivamento... } ],
  "ajustes": "O que você mudou em relação ao roteiro inicial e por quê (texto corrido)."
}
```

## Pessoa

```json
{
  "id": "john-wesley",
  "nome": "John Wesley",
  "anos": "1703–1791",
  "ano_ref": 1739,
  "local": "Inglaterra",
  "tradicao": "Metodismo (anglicano)",
  "papel": "destaque",
  "avivamento": "Avivamento Evangélico Britânico (1738–1791)",
  "resumo": "Uma ou duas frases: quem foi e por que importa para a história dos avivamentos.",
  "principal": {
    "id": "bohler",
    "nome": "Peter Böhler",
    "como": "Uma ou duas frases concretas: como essa pessoa o inspirou ou formou.",
    "ligacao": "pessoal",
    "confianca": "documentada",
    "fonte": "Onde isso está registrado (obra, diário, biógrafo) e URL, se houver."
  },
  "outras": [
    { "id": null, "nome": "William Law", "como": "...", "ligacao": "leitura", "confianca": "documentada", "fonte": "..." },
    { "id": "kempis", "nome": "Tomás de Kempis", "como": "...", "ligacao": "leitura", "confianca": "documentada", "fonte": "..." }
  ],
  "biografia": {
    "trajetoria": ["Parágrafo 1", "Parágrafo 2", "Parágrafo 3"],
    "encontro": "O momento ou processo decisivo com Deus e com o Espírito Santo: quando, onde, o que aconteceu, nas palavras da própria pessoa quando existirem.",
    "tracos": ["Traço de caráter 1", "Traço 2", "Traço 3", "Traço 4"],
    "padroes": ["Padrão de comportamento 1 (o que fazia repetidamente)", "Padrão 2", "Padrão 3"],
    "habilidades": ["Habilidade desenvolvida 1", "Habilidade 2", "Habilidade 3"],
    "disciplinas": [
      { "nome": "Oração", "detalhe": "Detalhe concreto e verificável: horários, duração, método." },
      { "nome": "Jejum", "detalhe": "..." }
    ],
    "frase": { "texto": "Citação curta, só se verificada em fonte.", "fonte": "Obra/local" },
    "sombras": "Limites, falhas, controvérsias e críticas documentadas, sem amenizar e sem exagerar.",
    "legado": "Quem ele ou ela influenciou diretamente (nomes) e o que permaneceu."
  },
  "tags": ["oracao-prolongada", "escritura", "comunidade"],
  "fontes": [ { "titulo": "Título da fonte", "url": "https://..." } ]
}
```

### Regras dos campos

- `id`: use o id do roteiro inicial. Para pessoa nova, crie um id curto em minúsculas, sem acento, com hífens.
- `ano_ref`: número inteiro, ano aproximado do início ou auge do ministério público.
- `papel`: `"destaque"` ou `"ponte"`. Pontes são elos necessários para ligar a árvore; têm biografia curta (um parágrafo em `trajetoria`, listas com 1 a 3 itens).
- `principal`: UMA pessoa, a referência que mais marcou a vida espiritual dela. O `id` é obrigatório e precisa existir no roteiro inicial ou no seu próprio arquivo (se a referência principal real não está no roteiro, acrescente-a ao seu arquivo como `ponte`, com o próprio `principal` dela apontando para alguém do roteiro). Use `"id": "pentecostes"` com `"ligacao": "leitura"` somente quando a pessoa não teve mestre humano identificável e voltou direto ao Evangelho e ao modelo apostólico.
- A referência principal precisa ser anterior ou contemporânea mais velha: o `ano_ref` dela deve ser menor ou igual ao da pessoa.
- `outras`: exatamente DUAS outras referências importantes, em ordem de peso. `id` preenchido quando a pessoa está no roteiro (ou no seu arquivo), senão `null`. Se as fontes só sustentarem uma, registre uma e explique em `ajustes`.
- `ligacao`: `"pessoal"` (conviveu, foi discipulado, ouviu pregar, recebeu oração), `"leitura"` (livros, diários, biografias) ou `"tradicao"` (herança de um movimento ou instituição fundada por aquela pessoa).
- `confianca`: `"documentada"` (a própria pessoa declarou, ou há fonte primária ou biógrafo sólido), `"provavel"` (biógrafos e historiadores afirmam, sem declaração direta) ou `"inferida"` (ligação por contexto, tradição ou instituição). Seja rigoroso: na dúvida, rebaixe.
- `trajetoria`: 3 a 5 parágrafos para `destaque` (250 a 450 palavras no total), cobrindo origem, conversão, formação, ministério, provações e fim da vida.
- `tracos`, `padroes`, `habilidades`: 3 a 6 itens cada, frases curtas e específicas daquela pessoa, não genéricas.
- `disciplinas`: 3 a 7 itens com detalhe concreto. Não invente números: se a fonte diz "levantava às 4h para orar", registre; se não há dado, descreva a prática sem números.
- `frase`: omita o campo se não encontrar citação verificada. Nunca atribua frase de memória.
- `sombras`: obrigatório para `destaque`. Para pessoas vivas ou recentes, registre apenas controvérsias públicas bem documentadas, em tom factual.
- `tags`: escolha de 3 a 8, apenas deste vocabulário fechado:
  - `oracao-prolongada` (longos períodos diários de oração)
  - `madrugada` (oração de madrugada, vigílias)
  - `jejum`
  - `escritura` (leitura, memorização e meditação bíblica intensas)
  - `solitude` (silêncio, retiro, deserto)
  - `diario` (diário espiritual, exame de consciência, autoexame)
  - `arrependimento` (quebrantamento, confissão de pecados)
  - `santidade` (busca de santificação e consagração total)
  - `busca-espirito` (busca explícita de enchimento ou batismo no Espírito Santo)
  - `intercessao` (intercessão persistente por avivamento e pelos perdidos)
  - `comunidade` (pequenos grupos, vida comunitária, prestação de contas)
  - `simplicidade` (pobreza voluntária, vida simples, generosidade radical)
  - `fe-provisao` (viver pela fé para o sustento)
  - `leitura-devocional` (biografias e clássicos espirituais como alimento)
  - `pregacao-itinerante` (evangelismo e pregação constantes)
  - `servico-pobres` (misericórdia com pobres, órfãos, doentes)
  - `adoracao` (louvor, hinos, música)
  - `sofrimento` (perseguição, doença ou perdas suportadas)
  - `mentoria` (foi discipulado e formou discípulos)
  - `obediencia` (obediência imediata a impressões e direções de Deus)
  - `cura-milagres` (ministério de cura e sinais)
  - `missoes` (impulso missionário transcultural)
  - `estudo` (estudo teológico disciplinado, escrita)
- `fontes`: 2 a 5 por pessoa de destaque, com URL quando houver.

## Avivamento

```json
{
  "id": "herrnhut-1727",
  "nome": "Avivamento de Herrnhut",
  "ano_inicio": 1727,
  "ano_fim": 1727,
  "local": "Herrnhut, Saxônia",
  "descricao": "Duas a quatro frases: o que aconteceu, marcas, alcance e consequências.",
  "pessoas": ["zinzendorf"],
  "fonte": "Fonte e URL"
}
```

Liste os maiores avivamentos e despertamentos do período do seu grupo (em geral de 4 a 10), com os ids das pessoas-chave.

## Tom e cuidados

- Tom histórico e respeitoso com todas as tradições (católica, ortodoxa, protestante, pentecostal).
- Distinga fato documentado de tradição piedosa ou hagiografia: quando um relato é lendário ou disputado, diga isso.
- Não invente citações, datas, números nem ligações de influência. Sem evidência, marque `inferida` e diga por quê.
- Nomes na forma usada no Brasil (Agostinho de Hipona, João Calvino, Martinho Lutero; John Wesley, George Whitefield).
