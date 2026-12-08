# g2 — Idade Média (séc. VI–XV): notas do pesquisador

Dados em `g2_dados_1.json` a `g2_dados_6.json`: 21 pessoas (os 19 do roteiro mais 2 pontes novas) e 14 movimentos. Usei 14 das 15 buscas permitidas. Wikipédia, MDPI e páginas parecidas estavam bloqueadas, então trabalhei com os resumos das buscas, com fontes primárias (a Regra, os Diálogos, Adomnán, Jonas de Bobbio, Celano, Jordão da Saxônia, as Catequeses de Simeão, a Imitação) e com obras de referência.

## Ligações alteradas

- **Pessoas novas (ponte):** acrescentei `simeao-estudita` e `ruusbroec`.
  - `simeao-estudita`: é a referência principal documentada de Simeão, o Novo Teólogo. Seu próprio principal é `basilio`, por tradição (inferida).
  - `ruusbroec`: é a referência principal provável de Groote e uma figura central da mística dos Países Baixos. Seu próprio principal é `agostinho`, por tradição (provável).
- **Principais trocados:**
  - `simeao-nt`: de basilio (V) para `simeao-estudita` (pessoal, documentada, Catequese 22).
  - `groote`: de bernardo (V) para `ruusbroec` (pessoal, provável). O instrumento direto da conversão de 1374 foi Henrique de Kalkar, prior cartuxo (documentado), que ficou em outras com id null.
- **Principais mantidos, mas rebaixados ou reclassificados:**
  - `columba` → patricio: tradição, inferida.
  - `columbano` → columba: tradição, inferida. Não há contato documentado. A formação real foi com Comgall de Bangor e Sinell de Cleenish (Jonas de Bobbio, documentados); Comgall é o melhor candidato a uma futura ponte.
  - `tauler` → eckhart: de D para provável. O contato pessoal não está provado; Tauler defende num sermão um “amável mestre”, identificado com Eckhart. O Livro do Mestre (a conversão de Tauler por um leigo) é lenda.
  - `kempis` → groote: tradição. Kempis nunca conheceu Groote; o mestre pessoal foi Florens Radewijns (em outras, documentado). Está confirmada a cadeia Groote → Radewijns → Kempis.
  - `domingos` → agostinho: tradição (Regra de Agostinho). A referência pessoal decisiva é Diego de Osma, em outras com id null; é o melhor candidato a uma futura ponte.
  - Por tradição dominicana documentada: `eckhart`, `catarina-siena`, `vicente-ferrer` e `savonarola` → domingos.
- **Confirmados como documentados:**
  - bento → cassiano (RB 42 e 73)
  - gregorio-magno → bento
  - bernardo → bento
  - antonio-padua → francisco (capítulo de 1221 e carta de Francisco)
  - wycliffe → agostinho
  - hus → wycliffe
- **Valdo e Francisco** ficam ligados a `pentecostes`. Nenhum dos dois teve mestre humano; os dois partiram de textos do Evangelho (Mt 19.21 e Mt 10).
  - Valdo: as únicas referências humanas são a lenda de Santo Aleixo, ouvida de um jogral, e um teólogo anônimo (crônica de Laon).
  - Francisco: as referências humanas são o bispo Guido de Assis e, no discernimento sobre a pregação, Clara e frei Silvestre.
  - Não há ligação documentada entre Valdo e Francisco.
- **Outras referências trocadas:**
  - bento: entrou a Regra do Mestre, maior fonte textual da Regra, no lugar de agostinho.
  - wycliffe: entraram FitzRalph (domínio pela graça) e Bradwardine (graça), no lugar de Grosseteste.
  - tauler: entraram Henrique de Nördlingen e os Amigos de Deus, no lugar de bernardo.
  - hus: Milíč ficou como tradição provável (a Capela de Belém foi fundada por seus discípulos) e Matěj de Janov como inferido.
  - vicente-ferrer: entraram francisco (visão de 1398, hagiográfica) e Pedro de Luna/Bento XIII.
  - savonarola: entraram Tomás de Aquino e o pregador agostiniano de Faenza (1474).
- **Fontes da Regra de Bento:**
  - Regra do Mestre: maior dependência textual.
  - Cassiano: Conferências e Instituições citadas pelo nome em RB 73.
  - Basílio: chamado de “nosso santo pai” em RB 73.
  - Agostinho: influência menor e implícita.

## Padrões observados neste grupo

- **Retiro antes da missão.** Quase todos passam por um período de solidão antes de liderar:
  - Bento, três anos na gruta de Subiaco.
  - Antônio, na gruta de Montepaolo.
  - Groote, três anos na cartuxa.
  - Catarina, três anos reclusa no quarto.
  - Columba e Columbano, em retiros em ilhas e grutas.
- **Pobreza voluntária como gatilho de renovação.**
  - Valdo e Francisco partem de Mt 19.21 e Mt 10.
  - Domingos e Diego trocam o séquito pela pregação a pé.
  - Cister volta à pobreza da Regra.
  - Groote renuncia aos benefícios.
  - Savonarola devolve São Marcos à pobreza.
- **Escritura em vernáculo e pregação ao povo.**
  - Valdo manda traduzir os Evangelhos.
  - Eckhart e Tauler pregam em alemão.
  - Wycliffe inspira a Bíblia inglesa.
  - Hus prega e canta em tcheco.
  - Groote traduz o Livro de Horas.
  - Vicente Ferrer prega em valenciano.
- **Comunidade de vida e direção pessoal.** O despertar se transmite de mestre a discípulo:
  - Simeão Estudita → Simeão.
  - Comgall → Columbano.
  - Diego → Domingos.
  - Radewijns → Kempis.
  - Raimundo → Catarina.
  - Disciplinas recorrentes: confissão dos pensamentos ao pai espiritual (Simeão), exame de consciência e resoluções escritas (Groote, Kempis), regras de vida (Bento, Columbano, Francisco).
- **Disciplinas comuns:**
  - Vigílias noturnas: Bento, Columba, Domingos, Simeão, Catarina.
  - Jejum severo, muitas vezes com dano à saúde: Bernardo, Gregório, Francisco, Catarina.
  - Ofício dos salmos.
  - Lectio divina e cópia das Escrituras: Columba, Kempis.
- **Experiências do Espírito explícitas são raras e quase sempre hagiográficas.**
  - Os testemunhos mais claros são o próprio relato de Simeão, o Novo Teólogo (luz divina; batismo no Espírito e nas lágrimas) e o de Bernardo sobre as “visitas do Verbo” (Sermão 74 sobre o Cântico).
  - Também há os três dias de Columba em Hinba, mas este é narrado por Adomnán.
  - Para os demais, o encontro decisivo é a obediência a um texto bíblico ou a uma palavra pessoal.
- **Habilidades recorrentes:**
  - Pregação itinerante de massa: Antônio, Vicente Ferrer, Savonarola, Bernardo.
  - Legislação de comunidades: Bento, Columbano, Domingos.
  - Escrita de cartas como ferramenta de reforma: Gregório, Bernardo, Catarina, Hus.
- **Sombras recorrentes:**
  - Ascetismo destrutivo.
  - Envolvimento com cruzadas, coerção de hereges ou de judeus: Bernardo, Domingos, Vicente Ferrer.
  - Profecias apocalípticas não cumpridas: Vicente Ferrer, Savonarola.
  - Choques com a hierarquia: Simeão, Valdo, Wycliffe, Hus, Savonarola.
