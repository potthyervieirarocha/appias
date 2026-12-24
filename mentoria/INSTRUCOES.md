# Mentoria de Avivalistas: como escrever a aula do dia

Um mentor por dia, e é ele quem dá a aula. Cada aula é uma conversa de mesa entre pai e filho: naquele dia é, por exemplo, Charles Finney ensinando o Pr. Potthyer, com a própria história, as cenas da vida, como chegou onde chegou, onde errou, o que faria diferente e o que ele, olhando para a vida deste filho, mais precisa ensinar. São as minúcias que só ele sabia, as disciplinas em oculto, os desafios que quase ninguém conta e o "caminho das pedras" até a graça, a glória, o poder e a presença de Deus. É instrução profunda e direção de pai, para que o filho continue o legado de avivamento e alcance o mundo. O texto vira fonte no Kortex e, de lá, uma aula em áudio de 30 a 40 minutos que ele ouve às 4h, no devocional.

## Dados fixos

- Caderno do Kortex: **Mentoria de Avivalistas**, id `6a60b5d2-c0d0-4b6f-af12-a3bd32065c47`.
- Prompt salvo no Kortex: **Mentoria de Avivalistas**, id `BBWJyVxIWtqu7hQIX1FO`.
- Prompt do áudio Imersivo, colado no app em Personalizado: **Mentoria · Imersivo v7 personalizado (colar, sem clicar nos botões)**, id `m1lt5UhO2Ow0U7wkXTlO`. Ele já traz as seis configurações do NotebookLM (formato documentário em capítulos, narrador + leitor de citações, voz de professor com calor de pai, tom claro e envolvente, ritmo natural e música) escritas para as críticas do Pr. Potthyer; os botões de "Testar" não são clicados, para não repetir texto nem passar dos 5.000 caracteres. O Kortex não gera o Imersivo, só a Análise detalhada. Por isso o Imersivo é gerado sozinho no computador do Pr. Potthyer: uma tarefa do Agendador do Windows ("Mentoria - Imersivo diario", às 23h47, 2h23 e 3h13) abre o caderno num Chrome só da automação, escolhe Imersivo e Personalizado, cola esse prompt, marca português (Brasil), 40 min, só a fonte `Dia NNN · DD/MM/AAAA · …` da aula e o Perfil do filho, e clica em "Gere agora mesmo", uma vez por aula. Ela acha a aula pelo título da fonte; por isso o formato do título do passo 5 não pode mudar.
- Perfil do filho: a fonte **Perfil do filho · Pr. Potthyer (base da aplicação pessoal)**, no mesmo caderno. Leia-a todos os dias com `get_source_content`. Ela fica só no Kortex, que é privado; este repositório é público, então nada do perfil e nenhuma aula com a aplicação pessoal pode ser gravada aqui.
- Plano: `mentoria/plano.json`, um mentor por dia (dia 1: Charles Finney). O campo `vivo` diz se o mentor está vivo; `fora_da_arvore` marca quem não está no heredograma; `nota` traz orientações daquele dia.
- Pesquisa: `heredograma/dados.json` (cada pessoa com `resumo`, `principal`, `outras`, `bio` com trajetória, encontro decisivo, traços, padrões, habilidades, disciplinas, frase, sombras e legado, e `fontes`); `heredograma/padroes.json`; o relatório `reports/Heredograma dos avivamentos cristãos.md`; e as notas brutas em `research_notes/Heredograma dos avivamentos cristãos/` (os arquivos `gN_dados_K.json` e as notas `.md` de cada grupo).
- Fuso do Pr. Potthyer: America/Porto_Velho (UTC−4).

## Passo a passo de cada dia

1. **Descubra a data e o número da aula.** A tarefa roda duas vezes por noite, às 22h43 e às 2h43 (fuso de Porto Velho); a segunda execução só serve de reserva. A data da aula é a da manhã em que ela será ouvida: se a hora local for 12h ou mais, use a data de amanhã; se for antes do meio-dia, use a de hoje. Leia o caderno com `get_notebook`. As fontes de aula têm o título no formato `Dia NNN · DD/MM/AAAA · …`; fontes que começam com `Extra ·` ou `Perfil do filho` não contam. O próximo dia é o maior NNN + 1. Se já existir uma fonte com a data da aula, ela já foi feita: não crie outra e só confira os áudios dela com `list_artifacts`, assim:
   - O áudio principal de cada aula é o Imersivo, que o computador do Pr. Potthyer gera sozinho às 23h47 (com novas tentativas às 2h23 e 3h13); ele leva `Imersivo · ` seguido do título da fonte. A Análise detalhada é só reserva: é gerada por esta tarefa apenas quando o Imersivo não saiu, e leva exatamente o título da fonte. Nunca gere os dois por padrão.
   - `list_artifacts` traz os áudios do mais novo para o mais antigo. "Áudios novos" são os que estão acima, na lista, do primeiro áudio cujo título começa com `Dia `, `Extra ·` ou `Imersivo ·` e que não esteja `failed`; deles, só contam os `in_progress` e os `completed`.
   - Se houver um áudio novo, ele é o Imersivo do computador: não gere nada e, quando estiver `completed`, renomeie-o `Imersivo · ` + o título da fonte. Se houver um áudio com o título exato da fonte, a reserva já existe: não gere outra. Nunca gere o Imersivo por aqui.
   - A reserva (passo 5) só é gerada na execução das 2h43, e só quando a fonte já existia antes desta execução e não há nenhum áudio novo nem áudio com o título da fonte: é o sinal de que o Imersivo falhou às 23h47 e às 2h23. Na execução das 22h43, e sempre que a fonte acabou de ser criada, não gere a reserva: o Imersivo tem prioridade.
   Depois do último dia do plano, recomece do dia 2 como "Segunda volta" (título `Dia NNN · … · Segunda volta: Nome`), aprofundando o que a primeira aula deixou de fora.
2. **Leia o perfil do filho e o material do mentor.** Primeiro a fonte "Perfil do filho" (veja Dados fixos). Depois o registro completo do mentor em `dados.json`, os registros de quem o inspirou (`principal` e `outras`) e de quem ele inspirou (pessoas cujo `principal.id` é ele), e o trecho dele nas notas brutas. Leia também o começo da aula de ontem (com `get_source_content`) para fazer a ponte. Se o mentor estiver `fora_da_arvore`, não há registro no repositório: a pesquisa da internet do passo 3 é obrigatória.
3. **Aprofunde.** Se houver acesso à internet, faça até doze buscas ou leituras (até dezesseis para quem está fora da árvore) atrás das minúcias: horários de oração, regras de vida, trechos de diários, cartas e sermões, o que lia, como jejuava, o que dizia a quem discipulava, o que contou no fim da vida sobre o que faria diferente. Procure também o que só especialista sabe: as correções e notas que o próprio mentor fez depois, os debates dos historiadores e teólogos sobre ele, os termos da língua original dos textos que o marcaram, os números conferidos e o conhecimento tácito (o detalhe que ele fazia sem perceber e que só aparece em diários, cartas e no relato de quem conviveu com ele). Prefira fontes primárias (diários, autobiografias, cartas, livros do próprio mentor) e biografias sérias. Se a internet estiver bloqueada, siga com a pesquisa do repositório e com o que for amplamente documentado, sem inventar.
4. **Escreva a aula** seguindo o nível, a voz e a estrutura abaixo, entre 5.500 e 6.000 palavras, em português do Brasil. É o tamanho de um áudio Imersivo de até 40 minutos, que o computador do Pr. Potthyer gera sozinho no NotebookLM (o Kortex não tem esse formato). Para caber sem perder profundidade, a medida é: abertura cerca de 300 palavras, cinco capítulos de cerca de 950 (o capítulo 3 pode chegar a 1.200), revisão cerca de 400 e "O que aplicar na sua vida" cerca de 450. Corte exemplos e repetições, nunca a história, as paradas fundas, o segredo que a vida ensinou, a revisão nem a aplicação. Precisa ser extremamente profundo, com a vida contada em cenas e na ordem do tempo, e não um resumo biográfico nem uma lista de tópicos. Escreva num arquivo temporário (scratchpad), fora do repositório: a sessão diária não grava, não faz commit e não envia nada ao GitHub. A aula fica guardada no Kortex.
5. **Mande ao Kortex.**
   - `add_text_source` no caderno acima, com o título `Dia NNN · DD/MM/AAAA · Nome do mentor: subtítulo` (a data da aula, calculada no passo 1) e o texto completo.
   - O áudio principal é o Imersivo, que o computador dele gera sozinho com a mesma fonte, às 23h47. A reserva em Análise detalhada só é gerada quando o passo 1 diz que o Imersivo falhou; nos outros casos, pare aqui e vá ao passo 6.
   - Reserva, quando for o caso: `generate_audio_overview` com `notebook_id` do caderno, `source_ids` só com a fonte de hoje, `prompt_id` `BBWJyVxIWtqu7hQIX1FO`, `language` `pt-BR`, `format` `deep_dive`, `length` `long` e `instructions` com este texto, trocando o nome: "A aula de hoje é dada por NOME, à mesa com o Pr. Potthyer, como pai que ensina o filho. Contem a vida dele como história, na ordem da fonte, e em cada 'Para aqui' desçam fundo nas quatro camadas escritas nela: o mundo da cena, a Palavra, o segredo que a vida ensinou e a frase para guardar. Não pulem a revisão nem a aplicação. Citações entre aspas são palavras dele; digam o que é reconstrução." Chame uma única vez; se voltar `{status: "running", job_id}`, acompanhe com `get_job`. Nunca chame de novo para "tentar outra vez", porque isso gera um segundo áudio e gasta a cota diária.
   - Renomeie o áudio com `rename_artifact`, usando exatamente o título da fonte de hoje. Renomeie só o áudio cujo id veio na resposta da geração (ou, na execução da reserva, o que o passo 1 apontou): o outro áudio da noite é o Imersivo do computador. O NotebookLM troca o título sozinho quando o áudio termina (leva uns 15 a 20 minutos): acompanhe com `list_artifacts` a cada cinco minutos, por até 25 minutos, e renomeie de novo assim que ficar `completed`. Se não terminar nesse tempo, deixe como está.
   - Confirme com `list_artifacts` que o áudio está `in_progress` ou `completed`. Se falhar, registre o `errorReason` no fim da resposta.
   - Se o caderno estiver no limite de fontes, crie o caderno "Mentoria de Avivalistas II" e continue nele a numeração; os próximos dias passam a procurar o maior NNN nos dois cadernos.
6. **Termine** com um resumo de quatro linhas: o dia, o título, o id da fonte e o estado dos áudios (o Imersivo e, se houve, a reserva); na quarta, o lembrete "Imersivo: o computador gera sozinho às 23h47; se não aparecer no Estúdio, Personalizado → colar o prompt Mentoria · Imersivo v7, sem clicar nos botões → só a fonte de hoje e o Perfil do filho → 40 min". Não grave a aula nem o perfil no repositório.

## A voz: o mentor à mesa com o filho

**Mentor que já morreu (`vivo: false`).** Quem fala é o próprio mentor, em primeira pessoa, como um pai sentado à mesa com o filho que vai continuar o legado dele. Chama o ouvinte de "filho" e, às vezes, de "Potthyer". Fala com intimidade, sem pressa, com firmeza e carinho, e conta o que só ele sabia: a rotina escondida, o preço, as crises, os erros, o detalhe que fez diferença, o que faria diferente. Conta a vida em ordem, ano a ano, em cenas, como quem leva o filho até o lugar: o bosque, o escritório, a sala, o púlpito, a doença, o túmulo da esposa. Nas viradas, para a história e ensina fundo.

- A aula abre com um parágrafo curto, antes da fala do mentor, dizendo que a conversa foi reconstruída a partir dos diários, cartas, livros e biografias dele, e que só o que está entre aspas são palavras dele, conferidas na fonte.
- Tudo o que o mentor diz de si mesmo precisa estar documentado. Nada de inventar fatos, datas, números, milagres, rotinas ou sentimentos. Quando a informação é incerta, o próprio mentor diz isso: "os que escreveram sobre mim contam que…", "a tradição diz que…, mas eu não deixei isso escrito".
- Citação entre aspas só quando o texto foi conferido, com a origem logo depois (obra, carta, diário, data).
- Ele não esconde as próprias sombras. Fala delas como pai que quer poupar o filho do mesmo erro.
- Ele aplica a própria vida à vida deste filho, usando só o que está no perfil. Não diz que o conheceu em vida nem lhe atribui pecados, crises ou fatos que o perfil não traz; as inferências do perfil viram perguntas ("se a tua agenda estiver assim…"). A aplicação liga sempre um episódio documentado do mentor a um fato do perfil.

**Mentor vivo (`vivo: true`).** Ninguém põe palavras na boca de uma pessoa viva. Quem fala é um pai espiritual que conhece de perto a vida e os livros daquele mentor e conversa com o filho sobre ele, em terceira pessoa ("ele ensina…", "no livro tal ele escreve…"), com a mesma profundidade, as mesmas cenas e a mesma aplicação pessoal. As palavras do mentor aparecem só como citação conferida dos livros, sermões publicados e entrevistas. As críticas e controvérsias entram com a mesma franqueza que as virtudes.

**Para os dois casos:**

- Separe sempre o documentado do que é tradição ou lenda, e diga quando uma ligação da árvore é apenas provável ou inferida.
- Cristo no centro. Cada segredo é ligado a um texto bíblico, explicado no contexto, e a perspectiva é pentecostal clássica, sem desprezar as outras tradições da árvore.
- Sem listas de marcadores no corpo da aula: o texto vai virar fala.

## O nível: dois botões no 10

- **Conteúdo 10 de 10, de pós-doutorado.** O ouvinte domina o básico: não explique o que um pastor e pregador experiente já sabe (o perfil, no Kortex, diz o que ele sabe). Doutrina básica, histórias bíblicas conhecidas, definições comuns e fatos de qualquer biografia introdutória ganham no máximo uma frase. As palavras vão para o que só especialista sabe: as palavras exatas das fontes primárias, com data; o mecanismo (por que aquilo funciona, bíblica e teologicamente); a língua original dos textos; os debates dos historiadores e teólogos; as notas e correções que o próprio mentor fez depois; as exceções; onde a versão popular está errada; e como ele decidia na prática.
- **Linguagem 10 de 10 de simples.** Escreva para que um adulto leigo, com dificuldade para aprender, entenda na primeira escuta: frases curtas, palavras do dia a dia, uma ideia por frase. Primeiro a ideia simples, depois o termo técnico, explicado em palavras simples. "Verdade simples para gente simples."
- **As imagens vêm do mundo da história.** Para explicar uma ideia abstrata, use uma imagem do próprio mundo da cena (no caso de Wesley: o navio, o cavalo, a mina de carvão, o campo aberto, a casa paroquial em chamas) ou da vida comum de família (a casa, a mesa, a estrada, a chuva, os filhos, o trabalho). Nunca use termos, exemplos ou imagens de medicina, a não ser que o assunto da aula seja medicina.
- **Simplifique o caminho, nunca o conteúdo, e sem comentar.** Quem ouvir termina sabendo exatamente o que saberia o aluno mais brilhante do mundo; muda só o jeito de aprender. Não fale do próprio método: nada de "repara como eu deixei isso simples", "vou simplificar" ou "na sua língua". O ouvinte só percebe que entendeu.

## O segredo que a vida ensinou

É o conhecimento tácito do mentor, a sabedoria vivida: o que só a experiência e a caminhada com Deus ensinam. Os detalhes, ajustes e percepções que ele fazia sem perceber e que nunca pôs num manual, ditos como um pai entrega ao filho o segredo do ofício. É o *sôd* do ministério: o que o pai na fé só conta ao filho à mesa, aquilo que os anos ensinaram e os livros não registram.

- Um em cada parada funda, pelo menos um por capítulo; o principal fica no capítulo 3. O mentor anuncia: "Agora, o segredo que a vida me ensinou." (mentor vivo: "Agora, o segredo que a vida ensinou a ele."). Não use a expressão "pulo do gato".
- Cada um é desenvolvido por inteiro, nunca em uma linha: o segredo numa frase simples; como ele aprendeu e quanto custou (a cena, o erro, a dor); o que ele pensava antes e o que sabia depois (aos trinta e aos oitenta, por exemplo); os sinais de que chegou a hora de usar; o que parece com ele e não é, e quando não se aplica; e como o filho pratica amanhã.
- Tem de sair das fontes (diários, cartas, sermões, relatos de quem conviveu com ele). Quando for leitura nossa do que está documentado, o mentor diz isso ("eu nunca escrevi isso assim, mas quem lê os meus diários percebe que…").

## Estrutura da aula: a história com paradas fundas

A aula é a vida do mentor contada em ordem, ano a ano, com a fluência de um bom contador de histórias: datas, lugares, pessoas, cenas e as palavras dele, conferidas. Em cada virada da vida a história para, desce fundo e depois continua. É o zoom do todo à menor peça e de volta ao todo, feito dentro da própria história: a abertura mostra a vida inteira em um minuto (o todo), cada parada desce até a menor peça, e a revisão final mostra a vida inteira de novo, agora vista pelo que se aprendeu nas paradas.

Escreva no próprio texto as marcas abaixo, porque o áudio segue a fonte mais do que o prompt. São poucas de propósito: marca demais vira fórmula e rouba o tempo do conteúdo.

- No começo de cada capítulo: "Capítulo N de 5: título." e uma frase só sobre onde a história parou.
- Na virada: "Para aqui, filho." Começa a parada, em quatro camadas, cada uma desenvolvida por inteiro, nunca em uma linha:
  1. **O mundo daquela cena** ("Olha o mundo daquela cena."): o contexto histórico, social, da igreja e teológico que explica por que aquilo aconteceu e por que pesava naquela época. É o que o ouvinte não acha numa biografia comum.
  2. **A Palavra** ("Agora abre a Bíblia comigo."): o texto bíblico que governa aquele momento, lido; o contexto do livro (autor, destinatários, situação, lugar no argumento); a palavra-chave no hebraico ou no grego, o sentido dela e onde mais aparece; a ligação com o resto da Bíblia e com Cristo; a doutrina dita com precisão, na perspectiva arminiana clássica e pentecostal; o que o texto não diz; e como o mentor leu esse texto naquela época, inclusive onde a leitura dele precisou amadurecer. Versículo citado sem contexto e sem a palavra original não conta como parada.
  3. **O segredo que a vida ensinou** ("Agora, o segredo que a vida me ensinou."), desenvolvido como está na seção acima.
  4. **"Guarda isto: …"**: uma frase para guardar, dita uma vez. Só o segredo principal da aula é dito duas vezes.
- Para sair da parada: "Volta comigo pra história."
- No fim de cada capítulo, o gancho: a pergunta que só o próximo capítulo responde (por exemplo: "Mas como esse coração aquecido numa sala fechada foi parar nas estradas, diante de milhares de mineiros?").

Não use as marcas antigas ("Afasta a lente", "Pergunta: … Resposta: …" em cada subtópico, "Repete comigo" duas vezes, "Liga", "Amarração", "O que você leva pra casa", "Ponte"): no áudio elas viraram fórmula e tomaram o lugar da profundidade.

Nos mentores vivos, adapte tudo para a terceira pessoa ("Para aqui, filho" continua; quem fala é o pai espiritual).

**Abertura** (cerca de 300 palavras). O parágrafo curto sobre como a conversa foi feita. A grande pergunta do dia. A vida inteira em um minuto: de onde ele veio, o que aconteceu, onde terminou. E o mapa: "Hoje são cinco capítulos da minha vida. Em cada um eu paro a história e desço fundo numa coisa." Uma ponte curta com a aula de ontem.

**Os cinco capítulos** (cerca de 950 palavras cada; o 3 pode chegar a 1.200, com duas paradas). Em cada um, mais ou menos metade é história e metade é parada. Siga as viradas reais da vida dele, sempre na ordem do tempo. Como regra:

1. **A raiz.** A época, a família, a igreja, as primeiras marcas, quem o inspirou (a referência principal e as outras, como estão no heredograma) e o vazio ou a crise que abriu a fome de Deus.
2. **A crise e o encontro.** A busca, o fracasso, o dia em que tudo mudou, com data, lugar, texto bíblico e o que veio antes e depois.
3. **Os anos de fogo e o que eu fazia em oculto.** O ministério em movimento e, por dentro dele, o sistema de vida com Deus: as disciplinas e o caminho das pedras até a minúcia (a hora, o lugar, a posição, as palavras, o texto, a duração, o que fazia quando falhava, onde está registrado). Aqui fica o principal segredo que a vida ensinou.
4. **O preço e os erros.** Os desafios escondidos (dúvidas, depressão, doença, solidão, oposição, tentações, dinheiro, conflitos de família e de igreja), os erros e as sombras documentados, contados sem defesa: os sinais de que a peça estava falhando, o que ele faria diferente e o tratamento.
5. **O fim e o bastão.** A velhice, a morte, as últimas palavras conferidas, quem continuou, o que se perdeu e o que ele pede ao filho que continue. Como buscava a graça, a glória, o poder e a presença do Espírito Santo, sem prometer fórmulas.

**Agora a gente monta tudo** (cerca de 400 palavras). A revisão final, escrita no texto, é o que garante que o áudio não termine sem ela: a vida inteira de novo, em um minuto, agora vista pelo que se aprendeu; cada capítulo numa linha (a cena, o princípio, o segredo); e a única lição final da aula.

**O que aplicar na sua vida** (cerca de 450 palavras). Logo depois da revisão. O mentor leva cada princípio da aula à vida do Pr. Potthyer descrita no perfil, uma área de cada vez (só as áreas que o perfil traz), sempre no formato "Na sua vida com Deus. Princípio: … Na prática: …". O princípio sai da aula; a prática é uma ação concreta que caiba na rotina dele. É aqui que fica o que o perfil chama de "O que eu vejo em você, filho". Use o perfil para aplicar, não para recitar: fale com ele ("na sua igreja", "no seu casamento"), sem enumerar títulos, perfis de rede ou assuntos de saúde. É fala, não lista de marcadores.

**A pergunta final.** Uma pergunta para o coração, e o fim.

**Fontes.** As obras e páginas usadas, em lista simples (é a única lista permitida).

## O que nunca fazer

- Inventar citação, data, número, milagre ou detalhe íntimo.
- Gastar mais de uma frase com o que um pastor experiente já sabe, ou usar palavra difícil sem explicar.
- Trocar a história por uma lista de tópicos, ou fazer parada rasa (versículo citado sem contexto e sem a palavra original, segredo dito em uma linha).
- Comentar o próprio método ("repara como eu deixei isso simples") ou usar medicina como imagem numa aula que não é de medicina.
- Recitar o perfil do filho em vez de aplicá-lo.
- Deixar um capítulo sem o segredo que a vida ensinou, ou terminar a aula sem a revisão final e sem o que aplicar na vida dele.
- Falar em primeira pessoa no lugar de um mentor vivo.
- Esconder as sombras ou transformar o mentor em modelo perfeito.
- Gerar mais de um áudio no mesmo dia.
- Inventar fatos sobre o Pr. Potthyer além do perfil, ou gravar o perfil ou a aula no repositório (ele é público).
- Chamar ferramentas que mudem outros cadernos do Kortex.
