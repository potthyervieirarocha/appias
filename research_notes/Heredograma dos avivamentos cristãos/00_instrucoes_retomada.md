# Instruções da retomada (valem para todos os pesquisadores desta rodada)

A primeira rodada de pesquisa parou no limite de uso e quase nada foi gravado. Nesta rodada, três regras têm prioridade sobre qualquer outra instrução, inclusive sobre o researcher.md:

## 1. Grave aos poucos

- Escreva o arquivo de dados em partes pequenas: `gN_dados_K.json`, cada parte com 3 ou 4 pessoas, no mesmo formato completo do esquema (`grupo`, `pessoas`, `avivamentos`, `ajustes`).
- Antes de começar, liste a pasta. Se já existem partes do seu grupo, NÃO refaça as pessoas que já estão nelas: continue com o próximo número de parte.
- Nunca acumule mais de 4 pessoas sem gravar. Valide cada parte logo depois de gravar: `python3 -m json.tool ARQUIVO > /dev/null`.
- Coloque os avivamentos do período na primeira parte que você gravar (ou espalhados pelas partes, sem repetir o mesmo `id`).
- O campo `ajustes` de cada parte diz o que mudou no roteiro só para as pessoas daquela parte.

## 2. Orçamento de pesquisa na web

- No máximo 15 buscas (WebSearch) para o grupo inteiro. Use-as nas ligações de influência duvidosas (as marcadas V no roteiro) e em datas ou fatos que você não tem certeza.
- Muitas páginas são bloqueadas pela rede (Wikipédia, dacb.org, bdcconline.net e outras). Se uma busca ou leitura de página falhar, não tente de novo o mesmo site: use os resumos das buscas e o seu conhecimento sólido da história da igreja.
- Sem fonte para conferir, escreva o que é bem estabelecido e rebaixe a confiança (`provavel` ou `inferida`). Nunca invente citações: sem verificação, omita o campo `frase`.
- Em `fontes`, cite obras e páginas reais (biografias clássicas, autobiografias, enciclopédias). URL só quando você tiver certeza de que ela existe.

## 3. Tamanho

- Pessoa `destaque`: `trajetoria` com 3 ou 4 parágrafos, 200 a 350 palavras no total. `tracos`, `padroes`, `habilidades` com 3 a 5 itens; `disciplinas` com 3 a 6 itens; 2 a 4 fontes.
- Pessoa `ponte`: um parágrafo em `trajetoria` e listas com 1 a 3 itens.
- O arquivo de notas em Markdown é a última prioridade: escreva-o só no fim, curto, com duas seções: "Ligações alteradas" (o que mudou no roteiro e por quê) e "Padrões observados neste grupo" (comportamentos, habilidades e disciplinas que se repetem, com os nomes de quem os exemplifica).

Na resposta final ao coordenador: só um resumo curto (pessoas cobertas, partes gravadas, ligações alteradas, o que ficou faltando).
