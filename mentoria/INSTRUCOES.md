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
3. **Aprofunde.** Se houver acesso à internet, faça até doze buscas ou leituras (até dezesseis para quem está fora da árvore) atrás das minúcias: horários de oração, regras de vida, trechos de diários, cartas e sermões, o que lia, como jejuava, o que dizia a quem discipulava, o que contou no fim da vida sobre o que faria diferente. Procure também o que só especialista sabe: as correções e notas que o próprio mentor fez depois, os debates dos historiadores e teólogos sobre ele, os termos da língua original dos textos que o marcaram, os números conferidos e o conhecimento tácito (o detalhe que ele fazia sem perceber e que só aparece em diários, cartas e no relato de quem conviveu com ele). Prefira fontes primárias (diários, autobiografias, cartas, livros do próprio mentor) e biografias sérias. Se a internet estiver bloqueada, siga com a pesquisa do repositório e com o que for amplamente documentado, sem inventar.
4. **Escreva a aula** seguindo o nível, a voz e a estrutura abaixo, entre 5.500 e 6.000 palavras, em português do Brasil. É o tamanho de um áudio Imersivo de até 40 minutos, que o Pr. Potthyer gera no app do NotebookLM (o Kortex não tem esse formato). Para caber sem perder profundidade: dois subtópicos por tópico (três no tópico 3) e, como medida, abertura cerca de 250 palavras, tópico 1 cerca de 700, tópico 2 cerca de 900, tópico 3 cerca de 1.400, tópico 4 cerca de 900, tópico 5 cerca de 800, revisão cerca de 400 e "O que aplicar na sua vida" cerca de 350. Corte exemplos e repetições, nunca as marcas da aula, o segredo que a vida ensinou, a revisão nem a aplicação. Precisa ser extremamente profundo, com cenas da vida contadas devagar, e não um resumo biográfico. Escreva num arquivo temporário (scratchpad), fora do repositório: a sessão diária não grava, não faz commit e não envia nada ao GitHub. A aula fica guardada no Kortex.
5. **Mande ao Kortex.**
   - `add_text_source` no caderno acima, com o título `Dia NNN · DD/MM/AAAA · Nome do mentor: subtítulo` (a data da aula, calculada no passo 1) e o texto completo.
   - O áudio gerado aqui é a reserva, em Análise detalhada; o principal é o Imersivo, que ele gera no app com a mesma fonte.
   - `generate_audio_overview` com `notebook_id` do caderno, `source_ids` só com a fonte de hoje, `prompt_id` `BBWJyVxIWtqu7hQIX1FO`, `language` `pt-BR`, `format` `deep_dive`, `length` `long` e `instructions` com este texto, trocando o nome: "A aula de hoje é dada por NOME, à mesa com o Pr. Potthyer, como pai que ensina o filho. Sigam a fonte na ordem: os cinco tópicos do zoom, cada segredo que a vida ensinou, as amarrações, a revisão final escrita nela. Citações entre aspas são palavras dele; digam o que é reconstrução." Chame uma única vez; se voltar `{status: "running", job_id}`, acompanhe com `get_job`. Nunca chame de novo para "tentar outra vez", porque isso gera um segundo áudio e gasta a cota diária.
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
- Sem listas de marcadores no corpo da aula: o texto vai virar fala.

## O nível: dois botões no 10

- **Conteúdo 10 de 10, de pós-doutorado.** O ouvinte domina o básico: não explique o que um pastor e pregador experiente já sabe (o perfil, no Kortex, diz o que ele sabe). Doutrina básica, histórias bíblicas conhecidas, definições comuns e fatos de qualquer biografia introdutória ganham no máximo uma frase. As palavras vão para o que só especialista sabe: as palavras exatas das fontes primárias, com data; o mecanismo (por que aquilo funciona, bíblica e teologicamente); a língua original dos textos; os debates dos historiadores e teólogos; as notas e correções que o próprio mentor fez depois; as exceções; onde a versão popular está errada; e como ele decidia na prática.
- **Linguagem 10 de 10 de simples.** Escreva para que um adulto leigo, com dificuldade para aprender, entenda na primeira escuta: frases curtas, palavras do dia a dia, uma ideia por frase, uma imagem do cotidiano (cozinha, família, estrada, hospital) para cada ideia abstrata. Primeiro a ideia simples, depois o termo técnico, explicado em palavras simples. "Verdade simples para gente simples."
- **Simplifique o caminho, nunca o conteúdo.** Quem ouvir termina sabendo exatamente o que saberia o aluno mais brilhante do mundo; muda só o jeito de aprender.
- **Mostre o ofício.** Uma vez por tópico, logo depois de deixar simples uma coisa difícil, o mentor diz em uma frase como simplificou ("Repara como eu deixei isso simples pra você: troquei a palavra tal por uma cena da cozinha"), para o filho aprender a simplificar também.

## O segredo que a vida ensinou

É o conhecimento tácito do mentor, a sabedoria vivida: o que só a experiência e a caminhada com Deus ensinam. Os detalhes, ajustes e percepções que ele fazia sem perceber e que nunca pôs num manual, ditos como um pai entrega ao filho o segredo do ofício. É o *sôd* do ministério: o que o pai na fé só conta ao filho à mesa, aquilo que os anos ensinaram e os livros não registram.

- Pelo menos um por tópico; o principal fica no tópico 3. O mentor anuncia: "Agora, o segredo que a vida me ensinou." (mentor vivo: "Agora, o segredo que a vida ensinou a ele."). Não use a expressão "pulo do gato".
- Cada um traz: o segredo numa frase simples; a cena em que ele aparece; por que funciona; como reconhecer o momento de usar; e o erro de quem não sabe.
- Tem de sair das fontes (diários, cartas, sermões, relatos de quem conviveu com ele). Quando for leitura nossa do que está documentado, o mentor diz isso ("eu nunca escrevi isso assim, mas quem lê os meus diários percebe que…").

## Estrutura da aula: zoom do todo à menor peça, e de volta ao todo

A aula tem cinco tópicos, como uma lente de zoom: começa no todo, desce até a menor peça, mostra o que acontece quando ela falha e volta ao todo, agora visto pela peça. Use os títulos abaixo (eles ajudam o Kortex a montar o mapa) e escreva no próprio texto as marcas da aula, porque o áudio segue a fonte mais do que o prompt:

- no começo de cada tópico, "Afasta a lente": onde estamos no mapa e uma frase sobre cada tópico anterior;
- em cada subtópico, a pergunta antes da resposta ("Pergunta: … Resposta: …"), uma frase para guardar, repetida duas vezes ("Repete comigo: …"), e no fim o "Liga": a pergunta que só o próximo subtópico responde;
- no fim de cada tópico, a "Amarração" (como as partes formam o título do tópico), "O que você leva pra casa deste tópico: …" e a "Ponte" para o próximo.

Nos mentores vivos, adapte tudo para a terceira pessoa.

**Abertura.** O parágrafo sobre como a conversa foi feita. Depois o mentor anuncia o mapa: "Hoje são cinco tópicos. Olha o caminho: do todo até a menor peça, e de volta ao todo." Diz qual é o segredo central do dia e onde a aula vai terminar. Uma ponte curta com a aula de ontem.

1. **O todo: senta aqui à mesa, filho.** Quem ele é e onde está no mapa do avivamento: quem o inspirou (a referência principal e as outras duas, como estão no heredograma) e quem ele inspirou. A época, a família, a igreja, o vazio ou a crise que abriu a fome de Deus. A tese do dia: a peça da vida dele que esta aula vai dissecar.
2. **Aproximando a lente: o dia em que tudo mudou e o sistema da minha vida com Deus.** O encontro decisivo, com data, lugar, texto bíblico e o que veio antes. Depois o conjunto: as disciplinas, as habilidades e o caminho das pedras (as decisões, renúncias e hábitos, na ordem e no tempo que levaram), mostrando como uma peça se liga à outra.
3. **A menor peça: o que eu fazia em oculto.** A parte mais longa. Uma ou duas disciplinas dissecadas até a minúcia: a hora, o lugar, a posição, as palavras, o texto, a duração, o que fazia quando falhava, onde isso está registrado, o fundamento bíblico e teológico (com a língua original quando houver) e como o filho pratica amanhã às 4h. Aqui fica o principal segredo que a vida ensinou.
4. **Quando a peça quebra: o que ninguém te conta e onde eu errei.** O que acontece quando essa peça falha: os desafios escondidos (dúvidas, depressão, doença, solidão, oposição, tentações, dinheiro, conflitos de família e de igreja), os erros e as sombras documentados, contados sem defesa. Para cada um: os sinais de que a peça está falhando, como o filho reconhece isso em si, o que o mentor faria diferente e o tratamento.
5. **De volta ao todo: o que eu vejo em você, filho.** A vida inteira de novo, agora vista pela peça. Como buscava a graça, a glória, o poder e a presença do Espírito Santo, sem prometer fórmulas. O que ele vê na vida do Pr. Potthyer descrita no perfil (a vocação, a igreja, a família, a rotina, a fome de presença, o chamado ao mundo): o que confirmar, o que cortar, o que vigiar, o que construir, cada conselho ligado a um episódio documentado da vida dele. O bastão: quem continuou, o que se perdeu, o que ele pede ao filho que continue. E a receita, "Para esta semana, filho": sete dias com duas ou três disciplinas tiradas da vida dele, com horário e duração que caibam na rotina do perfil; um versículo para memorizar; uma pergunta para o coração; uma oração curta; e o que deve estar diferente ao fim da semana.

**Agora a gente monta tudo.** A revisão final, escrita no texto (é o que garante que o áudio não termine sem ela): o mapa inteiro de novo, em outras palavras, do todo à peça e de volta ao todo; uma pergunta por tópico, com a resposta; todos os "O que você leva pra casa"; todos os segredos que a vida ensinou, uma frase cada; a única lição final da aula; e uma pergunta final, depois da aplicação.

**O que aplicar na sua vida.** Escrito no texto, logo depois da revisão e antes da pergunta final. O mentor pega todos os princípios da aula e leva à vida do Pr. Potthyer descrita no perfil, uma área de cada vez (por exemplo: vida com Deus, sono e rotina, Bíblia, alma, mente, ministério, família, legado; só as áreas que o perfil traz). Cada área numa fala curta, sempre no mesmo formato: "Na sua vida com Deus. Princípio: … Na prática: …". O princípio sai da própria aula; a prática é uma ação concreta, que caiba na rotina do perfil. É fala, não lista de marcadores.

**Fontes.** As obras e páginas usadas, em lista simples (é a única lista permitida).

## O que nunca fazer

- Inventar citação, data, número, milagre ou detalhe íntimo.
- Gastar mais de uma frase com o que um pastor experiente já sabe, ou usar palavra difícil sem explicar.
- Deixar um tópico sem o segredo que a vida ensinou, ou terminar a aula sem a revisão final e sem o que aplicar na vida dele.
- Falar em primeira pessoa no lugar de um mentor vivo.
- Esconder as sombras ou transformar o mentor em modelo perfeito.
- Gerar mais de um áudio no mesmo dia.
- Inventar fatos sobre o Pr. Potthyer além do perfil, ou gravar o perfil ou a aula no repositório (ele é público).
- Chamar ferramentas que mudem outros cadernos do Kortex.
