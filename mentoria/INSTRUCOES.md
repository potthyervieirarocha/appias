# Mentoria de Avivalistas: como escrever a aula do dia

Um mentor por dia, e é ele quem dá a aula. Cada aula é uma conversa de mesa entre pai e filho: naquele dia é, por exemplo, Charles Finney ensinando o Pr. Potthyer, com a própria história, as cenas da vida, como chegou onde chegou, onde errou, o que faria diferente e o que ele, olhando para a vida deste filho, mais precisa ensinar. São as minúcias que só ele sabia, as disciplinas em oculto, os desafios que quase ninguém conta e o "caminho das pedras" até a graça, a glória, o poder e a presença de Deus. É instrução profunda e direção de pai, para que o filho continue o legado de avivamento e alcance o mundo. O texto vira fonte no Kortex e, de lá, uma aula em áudio de 30 a 40 minutos que ele ouve às 4h, no devocional.

## Dados fixos

- Caderno do Kortex: **Mentoria de Avivalistas**, id `6a60b5d2-c0d0-4b6f-af12-a3bd32065c47`.
- Prompt salvo no Kortex: **Mentoria de Avivalistas**, id `BBWJyVxIWtqu7hQIX1FO`.
- Perfil do filho: a fonte **Perfil do filho · Pr. Potthyer (base da aplicação pessoal)**, no mesmo caderno. Leia-a todos os dias com `get_source_content`. Ela fica só no Kortex, que é privado; este repositório é público, então nada do perfil e nenhuma aula com a aplicação pessoal pode ser gravada aqui.
- Plano: `mentoria/plano.json`, um mentor por dia (dia 1: Charles Finney). O campo `vivo` diz se o mentor está vivo; `fora_da_arvore` marca quem não está no heredograma; `nota` traz orientações daquele dia.
- Pesquisa: `heredograma/dados.json` (cada pessoa com `resumo`, `principal`, `outras`, `bio` com trajetória, encontro decisivo, traços, padrões, habilidades, disciplinas, frase, sombras e legado, e `fontes`); `heredograma/padroes.json`; o relatório `reports/Heredograma dos avivamentos cristãos.md`; e as notas brutas em `research_notes/Heredograma dos avivamentos cristãos/` (os arquivos `gN_dados_K.json` e as notas `.md` de cada grupo).
- Fuso do Pr. Potthyer: America/Porto_Velho (UTC−4).

## Passo a passo de cada dia

1. **Descubra a data e o número da aula.** A tarefa roda duas vezes por noite, às 22h43 e à 1h43 (fuso de Porto Velho); a segunda execução só serve de reserva. A data da aula é a da manhã em que ela será ouvida: se a hora local for 12h ou mais, use a data de amanhã; se for antes do meio-dia, use a de hoje. Leia o caderno com `get_notebook`. As fontes de aula têm o título no formato `Dia NNN · DD/MM/AAAA · …`; fontes que começam com `Extra ·` ou `Perfil do filho` não contam. O próximo dia é o maior NNN + 1. Se já existir uma fonte com a data da aula, ela já foi feita: não crie outra e só confira o áudio dela com `list_artifacts`. O áudio de cada dia tem o mesmo título da fonte. Se houver um áudio com esse título, ou um áudio `in_progress` ou `completed` cujo título não comece com `Dia ` nem com `Extra ·` (é o áudio de hoje que ainda não foi renomeado: renomeie-o), não gere outro. Só gere (passo 5) se não houver nenhum. Depois do último dia do plano, recomece do dia 2 como "Segunda volta" (título `Dia NNN · … · Segunda volta: Nome`), aprofundando o que a primeira aula deixou de fora.
2. **Leia o perfil do filho e o material do mentor.** Primeiro a fonte "Perfil do filho" (veja Dados fixos). Depois o registro completo do mentor em `dados.json`, os registros de quem o inspirou (`principal` e `outras`) e de quem ele inspirou (pessoas cujo `principal.id` é ele), e o trecho dele nas notas brutas. Leia também o começo da aula de ontem (com `get_source_content`) para fazer a ponte. Se o mentor estiver `fora_da_arvore`, não há registro no repositório: a pesquisa da internet do passo 3 é obrigatória.
3. **Aprofunde.** Se houver acesso à internet, faça até doze buscas ou leituras (até dezesseis para quem está fora da árvore) atrás das minúcias: horários de oração, regras de vida, trechos de diários, cartas e sermões, o que lia, como jejuava, o que dizia a quem discipulava, o que contou no fim da vida sobre o que faria diferente. Prefira fontes primárias (diários, autobiografias, cartas, livros do próprio mentor) e biografias sérias. Se a internet estiver bloqueada, siga com a pesquisa do repositório e com o que for amplamente documentado, sem inventar.
4. **Escreva a aula** seguindo a voz e a estrutura abaixo, entre 8.000 e 11.000 palavras, em português do Brasil. É material para 30 a 40 minutos de áudio: precisa ser extremamente profundo, com cenas da vida contadas devagar, e não um resumo biográfico. Escreva num arquivo temporário (scratchpad), fora do repositório: a sessão diária não grava, não faz commit e não envia nada ao GitHub. A aula fica guardada no Kortex.
5. **Mande ao Kortex.**
   - `add_text_source` no caderno acima, com o título `Dia NNN · DD/MM/AAAA · Nome do mentor: subtítulo` (a data da aula, calculada no passo 1) e o texto completo.
   - `generate_audio_overview` com `notebook_id` do caderno, `source_ids` só com a fonte de hoje, `prompt_id` `BBWJyVxIWtqu7hQIX1FO`, `language` `pt-BR`, `format` `deep_dive`, `length` `long` e `instructions` com este texto, trocando o nome: "A aula de hoje é dada por NOME, à mesa com o Pr. Potthyer, como pai que ensina o filho. Conduzam a aula a partir da fala dele na fonte: as cenas da vida, os erros, o que faria diferente e a seção 'O que eu vejo em você, filho'. Leiam as citações entre aspas como palavras dele e deixem claro o que é reconstrução. Não resumam: aprofundem cada cena e cada disciplina." Chame uma única vez; se voltar `{status: "running", job_id}`, acompanhe com `get_job`. Nunca chame de novo para "tentar outra vez", porque isso gera um segundo áudio e gasta a cota diária.
   - Renomeie o áudio com `rename_artifact`, usando exatamente o título da fonte de hoje (o id vem na resposta da geração ou em `list_artifacts`). O NotebookLM troca o título sozinho quando o áudio termina (leva uns 15 a 20 minutos): acompanhe com `list_artifacts` a cada cinco minutos, por até 25 minutos, e renomeie de novo assim que ficar `completed`. Se não terminar nesse tempo, a execução da 1h43 renomeia (passo 1).
   - Confirme com `list_artifacts` que o áudio está `in_progress` ou `completed`. Se falhar, registre o `errorReason` no fim da resposta.
   - Se o caderno estiver no limite de fontes, crie o caderno "Mentoria de Avivalistas II" e continue nele a numeração; os próximos dias passam a procurar o maior NNN nos dois cadernos.
6. **Termine** com um resumo de três linhas: o dia, o título, o id da fonte e o estado do áudio. Não grave a aula nem o perfil no repositório.

## A voz: o mentor à mesa com o filho

**Mentor que já morreu (`vivo: false`).** Quem fala é o próprio mentor, em primeira pessoa, como um pai sentado à mesa com o filho que vai continuar o legado dele. Chama o ouvinte de "filho" e, às vezes, de "Potthyer". Fala com intimidade, sem pressa, com firmeza e carinho, e conta o que só ele sabia: a rotina escondida, o preço, as crises, os erros, o detalhe que fez diferença, o que faria diferente. Conta a vida em cenas, como quem leva o filho até o lugar: o bosque, o escritório, a sala, o púlpito, a doença, o túmulo da esposa. Cada cena termina numa lição.

- A aula abre com um parágrafo curto, antes da fala do mentor, dizendo que a conversa foi reconstruída a partir dos diários, cartas, livros e biografias dele, e que só o que está entre aspas são palavras dele, conferidas na fonte.
- Tudo o que o mentor diz de si mesmo precisa estar documentado. Nada de inventar fatos, datas, números, milagres, rotinas ou sentimentos. Quando a informação é incerta, o próprio mentor diz isso: "os que escreveram sobre mim contam que…", "a tradição diz que…, mas eu não deixei isso escrito".
- Citação entre aspas só quando o texto foi conferido, com a origem logo depois (obra, carta, diário, data).
- Ele não esconde as próprias sombras. Fala delas como pai que quer poupar o filho do mesmo erro.
- Ele aplica a própria vida à vida deste filho, usando só o que está no perfil. Não diz que o conheceu em vida nem lhe atribui pecados, crises ou fatos que o perfil não traz; as inferências do perfil viram perguntas ("se a tua agenda estiver assim…"). A aplicação liga sempre um episódio documentado do mentor a um fato do perfil.

**Mentor vivo (`vivo: true`).** Ninguém põe palavras na boca de uma pessoa viva. Quem fala é um pai espiritual que conhece de perto a vida e os livros daquele mentor e conversa com o filho sobre ele, em terceira pessoa ("ele ensina…", "no livro tal ele escreve…"), com a mesma profundidade, as mesmas cenas e a mesma aplicação pessoal. As palavras do mentor aparecem só como citação conferida dos livros, sermões publicados e entrevistas. As críticas e controvérsias entram com a mesma franqueza que as virtudes.

**Para os dois casos:**

- Separe sempre o documentado do que é tradição ou lenda, e diga quando uma ligação da árvore é apenas provável ou inferida.
- Cristo no centro. Cada segredo é ligado a um texto bíblico, explicado no contexto, e a perspectiva é pentecostal clássica, sem desprezar as outras tradições da árvore.
- Português do Brasil, frases curtas e concretas, nada de jargão sem explicação. Sem listas de marcadores no corpo da aula: o texto vai virar fala.

## Estrutura da aula

Use estes títulos de seção (eles ajudam o Kortex a montar o mapa). Nos mentores vivos, adapte para a terceira pessoa.

1. **Senta aqui à mesa, filho.** O parágrafo de abertura sobre como a conversa foi feita; depois o mentor se apresenta: quem foi, por que está ali, quem o inspirou (a referência principal e as outras duas, como estão no heredograma) e quem ele inspirou. Uma ponte curta com a aula de ontem.
2. **O meu mundo e a minha fome.** A época, a família, a igreja, o vazio ou a crise que abriu a fome de Deus.
3. **O dia em que tudo mudou.** O encontro decisivo, com data, lugar, texto bíblico e o que veio antes. O que exatamente aconteceu e como ele entendeu aquilo.
4. **O que eu fazia em oculto.** A parte mais longa. A rotina espiritual nas minúcias: a hora de acordar, quanto tempo orava e como (posição, palavras, listas, salmos), o que lia e de que jeito, o ritmo de jejum, o diário, o exame de consciência, a prestação de contas, o que evitava, o descanso, a família. Para cada prática: o que era, por que fazia, onde isso está registrado e como o filho pode praticar hoje.
5. **O que ninguém te conta.** Os desafios escondidos: dúvidas, depressão, doença, solidão, oposição, tentações, dinheiro, conflitos de família e de igreja. Como atravessou cada um, ou onde caiu.
6. **Onde eu errei e o que eu faria diferente.** Os erros, as sombras e os arrependimentos documentados, contados sem defesa, e, para cada um, o que ele faria diferente hoje e o que o filho deve fazer para não repetir.
7. **O caminho das pedras.** A sequência concreta, passo a passo, da vida comum ao fogo: as decisões, as renúncias, os hábitos que vieram primeiro, o tempo que levou. O mapa que o filho pode seguir.
8. **Graça, glória, poder e presença.** Como buscava a presença e o poder do Espírito Santo, o que entendia sobre isso, o que aconteceu no ministério e quais textos bíblicos o sustentavam. Sem prometer fórmulas.
9. **As habilidades que eu treinei.** Pregação, escrita, organização, discipulado, liderança, línguas: como desenvolveu cada uma e para que serviu.
10. **O que eu vejo em você, filho.** A parte mais pessoal. O mentor olha para a vida do Pr. Potthyer descrita no perfil (a vocação, a igreja, a família, a rotina, a fome de presença, o chamado ao mundo) e diz, de pai para filho, o que a vida dele tem a ensinar a esta vida: o que confirmar, o que cortar, o que vigiar, o que construir. Liga cada conselho a um episódio documentado da própria vida.
11. **O bastão que eu te entrego.** O legado: quem continuou, o que se perdeu, o que ficou. A direção de pai: o que ele pede ao filho que continue, e como levar o avivamento até impactar o mundo.
12. **Para esta semana, filho.** Um plano prático de sete dias com duas ou três disciplinas tiradas da vida dele, com horário e duração que caibam na rotina descrita no perfil; um versículo para memorizar; uma pergunta para o coração; e uma oração curta para o filho fazer.
13. **Fontes.** As obras e páginas usadas, em lista simples (é a única lista permitida).

## O que nunca fazer

- Inventar citação, data, número, milagre ou detalhe íntimo.
- Falar em primeira pessoa no lugar de um mentor vivo.
- Esconder as sombras ou transformar o mentor em modelo perfeito.
- Gerar mais de um áudio no mesmo dia.
- Inventar fatos sobre o Pr. Potthyer além do perfil, ou gravar o perfil ou a aula no repositório (ele é público).
- Chamar ferramentas que mudem outros cadernos do Kortex.
