# Mentoria de Avivalistas: como escrever a aula do dia

Uma aula por dia, escrita como um pai espiritual ensina o filho: as minúcias, o discipulado, as disciplinas em oculto, os desafios que quase ninguém conta e o "caminho das pedras" que cada avivalista percorreu até a graça, a glória, o poder e a presença de Deus. O texto vira fonte no Kortex e, de lá, uma aula em áudio que o Pr. Potthyer ouve às 4h, no devocional.

## Dados fixos

- Caderno do Kortex: **Mentoria de Avivalistas**, id `6a60b5d2-c0d0-4b6f-af12-a3bd32065c47`.
- Prompt salvo no Kortex: **Mentoria de Avivalistas**, id `BBWJyVxIWtqu7hQIX1FO` (o mesmo texto está em `mentoria/prompt-audio.md`).
- Plano: `mentoria/plano.json`, com 214 dias. Cada dia tem `tipo`: `tema` (dia 1, Pentecostes), `pessoa`, `amarracao` (a cada sete dias) ou `padrao` (os doze últimos).
- Pesquisa: `heredograma/dados.json` (cada pessoa com `resumo`, `principal`, `outras`, `bio` com trajetória, encontro decisivo, traços, padrões, habilidades, disciplinas, frase, sombras e legado, e `fontes`); `heredograma/padroes.json`; o relatório `reports/Heredograma dos avivamentos cristãos.md`; e as notas brutas em `research_notes/Heredograma dos avivamentos cristãos/` (os arquivos `gN_dados_K.json` e as notas `.md` de cada grupo).
- Exemplo de aula pronta: `mentoria/aulas/dia-001.md`. Siga o tom e a profundidade dele.
- Fuso do Pr. Potthyer: America/Porto_Velho (UTC−4).

## Passo a passo de cada dia

1. **Descubra o número do dia.** Leia o caderno com `get_notebook`. As fontes de aula têm o título no formato `Dia NNN · DD/MM/AAAA · Título`. O próximo dia é o maior NNN + 1. Se já existir uma fonte com a data de hoje (no fuso de Porto Velho), a aula de hoje já foi feita: não crie outra e só confira se o áudio dela existe (`list_artifacts`); se não existir, gere-o (passo 5). Depois do dia 214, recomece do dia 1 como "Segunda volta" (título `Dia 215 · … · Segunda volta: …`), aprofundando o que a primeira aula deixou de fora.
2. **Leia o material do dia.** Para `pessoa`: o registro completo da pessoa em `dados.json`, os registros de quem a inspirou (`principal` e `outras`) e de quem ela inspirou (pessoas cujo `principal.id` é ela), e o trecho dela nas notas brutas. Para `amarracao`: os registros das seis pessoas da semana. Para `padrao`: o padrão em `padroes.json`, a seção correspondente do relatório e os registros dos exemplos. Leia também a aula de ontem (com `get_source_content`) para fazer a ponte.
3. **Aprofunde, se der.** Se houver acesso à internet, faça no máximo oito buscas ou leituras para achar as minúcias que faltam: horários de oração, regras de vida, trechos de diários, cartas, o que liam, como jejuavam, o que diziam a quem discipulavam. Prefira fontes primárias (diários, autobiografias, cartas) e biografias clássicas. Se a internet estiver bloqueada, siga com a pesquisa do repositório.
4. **Escreva a aula** seguindo a estrutura abaixo, entre 4.500 e 6.500 palavras, em português do Brasil. Escreva num arquivo temporário (scratchpad), fora do repositório: a sessão diária não grava, não faz commit e não envia nada ao GitHub. O arquivo da aula fica guardado no Kortex.
5. **Mande ao Kortex.**
   - `add_text_source` no caderno acima, com o título `Dia NNN · DD/MM/AAAA · Título curto` (data de hoje no fuso de Porto Velho) e o texto completo.
   - `generate_audio_overview` com `notebook_id` do caderno, `source_ids` só com a fonte de hoje, `prompt_id` `BBWJyVxIWtqu7hQIX1FO`, `language` `pt-BR`, `format` `deep_dive` e `length` `long`. Chame uma única vez; se voltar `{status: "running", job_id}`, acompanhe com `get_job`. Nunca chame de novo para "tentar outra vez", porque isso gera um segundo áudio e gasta a cota diária.
   - Confirme com `list_artifacts` que o áudio está `in_progress` ou `completed`. Se falhar, registre o `errorReason` no fim da resposta.
   - Se o caderno estiver no limite de fontes, crie o caderno "Mentoria de Avivalistas II" e continue nele a numeração; os próximos dias passam a procurar o maior NNN nos dois cadernos.
6. **Termine** com um resumo de três linhas: o dia, o título, o id da fonte e o estado do áudio.

## A voz: um pai ensinando o filho

- Quem fala é um pai espiritual que conhece de perto a vida daquele avivalista e conversa com o filho que vai continuar o legado. Chame o ouvinte de "filho". Tom de mesa de cozinha, de madrugada: calmo, firme, carinhoso, sem pressa e sem exagero.
- O pai ensina o que quase ninguém fala: a rotina escondida, o preço, as crises, o que deu errado, o detalhe que fez diferença. Ele não faz propaganda do avivalista; mostra o homem ou a mulher inteiros, com as sombras, e tira lições das duas coisas.
- O pai nunca põe palavras na boca do avivalista. Citação entre aspas só quando o texto foi conferido na fonte (diário, carta, livro, biografia séria) e com a origem dita em seguida. O resto vai em discurso indireto: "ele escreveu no diário que…", "a tradição conta que…", "os biógrafos dizem que…".
- Separe sempre o documentado do que é tradição ou lenda, e diga quando uma ligação da árvore é apenas provável ou inferida.
- Cristo no centro. Cada segredo é ligado a um texto bíblico, explicado no contexto, e a perspectiva é pentecostal clássica, sem desprezar as outras tradições da árvore.
- Português do Brasil, frases curtas e concretas, nada de jargão acadêmico sem explicação. Sem listas de marcadores no corpo da aula: o texto vai virar fala.

## Estrutura da aula de uma pessoa

Use estes títulos de seção (eles ajudam o Kortex a montar o mapa):

1. **Senta aqui, filho.** Abertura curta: por que esta pessoa hoje, a ponte com a aula de ontem, e onde ela está na árvore: quem a inspirou (a referência principal e as outras duas) e quem ela inspirou.
2. **O mundo dela e a fome.** O contexto: a época, a igreja, a vida pessoal, o vazio ou a crise que abriu a fome de Deus.
3. **O encontro que mudou tudo.** O momento decisivo, com data, lugar, texto bíblico e o que veio antes dele. O que exatamente aconteceu e como ela entendeu aquilo.
4. **Os segredos em oculto.** A parte mais longa. A rotina espiritual nas minúcias: a hora em que acordava, quanto tempo orava e como (posição, palavras, listas, salmos), o que lia e de que jeito, o ritmo de jejum, o diário, o exame de consciência, a prestação de contas, o que evitava, o descanso. Para cada prática: o que era, por que fazia, a fonte e como o filho pode praticar isso hoje.
5. **O que ninguém te conta.** Os desafios escondidos: dúvidas, depressão, doença, solidão, oposição, tentações, conflitos de família e de igreja, o dinheiro, os erros e as sombras. Como ela atravessou cada um, ou onde caiu, e o que o filho deve aprender para não repetir.
6. **O caminho das pedras.** A sequência concreta, passo a passo, que levou da vida comum ao fogo: as decisões, as renúncias, os hábitos que vieram primeiro, o tempo que levou. É o mapa que o filho pode seguir.
7. **Graça, glória, poder e presença.** Como ela buscava a presença e o poder do Espírito Santo, o que entendia sobre isso, o que aconteceu no ministério e quais textos bíblicos a sustentavam. Com cuidado para não prometer fórmulas.
8. **As habilidades que ela treinou.** Pregação, escrita, organização, discipulado, línguas, liderança: como desenvolveu cada uma e para que serviu.
9. **O bastão.** O legado: quem continuou, o que se perdeu, o que ficou. O que este pai pede ao filho que continue.
10. **Para esta semana, filho.** Um plano prático de sete dias com duas ou três disciplinas tiradas da vida dela, com horário e duração; um versículo para memorizar; uma pergunta para o coração; e uma oração curta, escrita pelo pai (nunca atribuída ao avivalista).
11. **Fontes.** As obras e páginas usadas, em lista simples (é a única lista permitida).

## Estrutura da aula de amarração (a cada sete dias)

Título: `Amarração da semana: nomes`. Mesma voz de pai. Retome as seis pessoas da semana em uma ou duas frases cada; mostre o que elas têm em comum e onde se contrapõem; tire de três a cinco segredos que se repetem, cada um com os exemplos da semana e um texto bíblico; aponte a sombra que mais se repetiu e como evitá-la; e feche com uma "regra de vida da semana" simples, que o filho possa seguir nos próximos sete dias. Termine apontando para a próxima semana.

## Estrutura da aula de padrão (dias 203 a 214)

Título: o título do padrão. Explique o padrão como um segredo de família passado de geração em geração: o fundamento bíblico, os exemplos ao longo dos séculos (os de `padroes.json` e outros da árvore), como cada época o viveu, os desvios e como praticá-lo hoje, com um plano de sete dias.

## O que nunca fazer

- Inventar citação, data, número ou milagre.
- Escrever como se fosse o próprio avivalista falando.
- Esconder as sombras ou transformar o avivalista em modelo perfeito.
- Gerar mais de um áudio no mesmo dia.
- Chamar ferramentas que mudem outros cadernos do Kortex.
