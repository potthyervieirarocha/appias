# appias
App Inteligência Artificial

## Novidades: cabine profissional

- **Piloto automático profissional**: casa batida e tom, entra no ponto forte da próxima música (refrão/drop) no fim da frase, varia as transições, conduz a energia do set em ondas e, em músicas de andamento solto (louvor ao vivo), usa crossfade em vez de forçar a batida. Pode tocar a música inteira, ~3 min ou ~2 min.
- **Modo manual**: botão "Piloto automático" no topo. Você mixa com "Próxima" ou "Mixar agora com" (Blend, Filtro, Echo out, Reverb, Freio, Corte, Fade). Se a música acabar, o DJ assume.
- **Ferramentas**: EQ de 3 bandas, filtro, volume de canal, crossfader, 4 hot cues por música (Shift+clique apaga), loops de ½ a 8 tempos, tempo ±8%, clique na miniatura para saltar, gravação do set, microfone com a música abaixando, controladora MIDI (botão MIDI: clique no controle da tela e mexa o da controladora).
- **Efeitos**: Eco sincronizado, Reverb, Flanger, Gate, Subida.
- **Busca por estilos**: peça um estilo (ou use os atalhos gospel). O estilo fica gravado; os ligados guiam o piloto automático e a descoberta.
- **Diversão**: 24 barulhos (buzina, explosão, tiroteio, tampa de panela, shofar…) e 56 frases para festas gospel (geral, casamento e noivado, ano novo, chás), mais as suas próprias frases. Teclas 1 a 9 soltam os primeiros barulhos. No Mac, pelo modo local, a voz usa as vozes do sistema.

## DJ Virtual

Player que funciona como um DJ automático. Você só aperta **Play** e, se quiser, **Próxima**. O resto é com ele:

- **Análise profunda de cada música** (uma vez, ~0,5 s por faixa, tudo no navegador):
  BPM com precisão de centésimos, grade de batidas, primeiro tempo do compasso (downbeat), frases de 8 compassos,
  tom e código Camelot, intro, drops, breakdowns, outro, energia, grave, brilho e groove.
- **Transições preparadas sozinhas e sincronizadas no tempo 1**, escolhidas pela compatibilidade de BPM e tom:
  blend com troca de graves (8/16/32 compassos), varredura de filtro, echo out, reverb wash e freio de vinil.
  O agendamento usa o relógio do Web Audio, com precisão de amostra.
- **Efeitos automáticos durante a música**: riser + eco antes dos drops, echo throw e reverb em breakdowns
  (intensidade: *Só transições*, *Sutil* ou *Festa*).
- **Aprende seu gosto**: curtidas, rejeições, músicas puladas e ouvidas até o fim formam um perfil
  (BPM, energia, grave, brilho, groove, tom) com pesos por característica. A próxima música é escolhida por
  gosto + mixabilidade + fluxo de energia + novidade, com exploração que diminui conforme ele aprende.
  Pular logo depois de uma transição também ensina quais transições você não curte.
- **Referências do YouTube Music**: links de busca/rádio montados a partir do que você curte e uma lista
  "Artista - Música" que você cola para orientar a seleção.

### Música online e playlists externas
- **Audius** (catálogo aberto, faixas completas): cole o link de uma playlist, álbum, artista ou música, ou digite uma busca.
- **Deezer**: cole o link da playlist/álbum; o DJ lê a lista e encontra as versões disponíveis no Audius.
- **M3U, M3U8, PLS, XSPF ou link direto de MP3/WAV/OGG**: importa cada link (o site precisa permitir CORS).
- **Spotify, YouTube Music, Apple Music, SoundCloud**: esses serviços não liberam o áudio para outros apps.
  Cole a lista ("Artista - Música" por linha): o DJ procura cada uma online e usa todas como referência de gosto.
- **Descoberta automática**: quando as opções da biblioteca acabam, ele busca no Audius músicas parecidas com o seu gosto
  (artistas que você curte, gêneros e BPM preferido).

O áudio é baixado uma vez, analisado e guardado no navegador. A importação online precisa do app hospedado
(local ou GitHub Pages): a página publicada no claude.ai bloqueia conexões externas.

### Limite importante sobre o YouTube Music
O áudio do YouTube Music não pode ser baixado, analisado ou mixado por apps de terceiros (bloqueio técnico e termos de uso).
Por isso o DJ mixa **arquivos de áudio seus** (MP3, WAV, FLAC, OGG, M4A) e usa o YouTube Music como fonte de referência e descoberta.

### Modo local (YouTube Music, Spotify, SoundCloud…)
Um servidor em Python no seu computador libera as fontes que o navegador sozinho não alcança:

| Fonte | O que importa |
|---|---|
| **YouTube Music / YouTube** | Link de playlist, álbum, música ou busca. Curtir uma música puxa a **rádio do YouTube Music** dela como próximas candidatas. |
| **Spotify** | Link de playlist/álbum público: lê os nomes e toca cada música encontrada no YouTube Music (o Spotify não libera áudio). |
| **SoundCloud, Bandcamp, Mixcloud, Audius** | Link de playlist, artista ou música. |

1. Instale o [Python 3.9+](https://www.python.org/downloads/) (no Windows, marque "Add python to PATH").
2. Dê dois cliques em `iniciar-windows.bat` (Windows) ou `iniciar-mac-linux.command` (Mac/Linux).
   Ou no terminal: `pip install -U yt-dlp` e depois `python dj_local.py`.
3. O navegador abre em `http://localhost:8777`. Cole o link no campo **Importar online**.

Se o YouTube pedir login ("confirme que não é um robô"), inicie com o login do seu navegador:
`python dj_local.py --cookies-from-browser chrome` (ou `firefox`, `edge`, `safari`).
Se algumas músicas do YouTube falharem, atualize o yt-dlp (`pip install -U yt-dlp`) e instale o [Deno](https://deno.com),
que o yt-dlp usa para o YouTube.

O áudio baixado fica em `~/.dj-virtual-cache` (até 5 GB; mude com a variável `DJ_CACHE_GB`).
Baixar áudio do YouTube vai contra os termos de uso dele: use apenas para uso pessoal.

### Como rodar (sem o modo local)
Os módulos JavaScript precisam ser servidos por HTTP:

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Clique em **Gerar faixas demo** para testar sem arquivos, ou arraste suas músicas para a biblioteca.
Atalhos: espaço = play/pausa · N = próxima · L = curtir.

### Estrutura
| Arquivo | Função |
|---|---|
| `js/analyzer.js` | Bandas de energia, onsets, BPM, grade, downbeat, frases, tom, estrutura, waveform |
| `js/planner.js` | Escolha da transição e plano de efeitos automáticos |
| `js/engine.js` | Motor de áudio: 2 decks, EQ, filtros, eco, reverb, beatmatch e agendamento |
| `js/taste.js` | Modelo de gosto e escolha da próxima música |
| `js/app.js` | Interface, biblioteca, fila de análise |
| `js/wave.js` | Desenho das waveforms |
| `js/online.js` | Audius, Deezer, M3U/PLS/XSPF, listas coladas, download e descoberta |
| `dj_local.py` | Servidor local: yt-dlp (YouTube Music, SoundCloud…), Spotify, rádio do YouTube Music e cache de áudio |
| `js/demo.js` | Gerador de faixas de teste com BPM/estrutura conhecidos |

## Vozes gravadas (modo Diversão)

As 112 frases do modo Diversão vêm gravadas na pasta `voz/` (três vozes de "irmã do reteté", misturadas).
No painel, deixe a voz em **Voz gravada (crente raiz)**. Frases que você mesmo escrever usam a voz do computador.

## Modo festa e novos efeitos de mixagem

- **Modo festa** (ligado por padrão, em Ajustes): toda música entra no ponto mais forte (refrão/drop) e a troca acontece antes de a energia cair.
- **Batida mais justa**: a análise mede o desvio da batida compasso a compasso e corrige o ponto de entrada; também casa metade/dobro do andamento e encurta a sobreposição quando a batida "anda".
- **Novas transições**: Loop roll, Picote, Pausa dramática e Subida de ruído com impacto (automáticas e nos botões "Mixar agora com").
- **Falas**: a música baixa para 14% enquanto a voz fala (ajustável no painel Diversão).

As músicas são reanalisadas uma vez na primeira abertura depois desta atualização.

## Mixagem de nível profissional

- **Rastreador de batida**: segue a batida real compasso a compasso (caminho suave), em vez de confiar numa grade fixa. Cada faixa ganha uma nota de nitidez da grade; com grade pouco nítida o DJ não sobrepõe duas músicas, troca com corte/efeito.
- **Ajuste fino "de ouvido"**: antes de cada sobreposição, compara os ataques reais das duas faixas e corrige posição e velocidade para as batidas ficarem coladas até o fim.
- **Ponte de andamento**: com até 9% de diferença de BPM, a que sai desliza um pouco em direção à próxima e as duas se encontram no meio.
- **Mais transições**: Backspin (áudio realmente ao contrário) e Chamada (a próxima dá três toques antes de entrar).
- **Locutor nas viradas** (painel Diversão: Nunca / Às vezes / Sempre): uma fala gravada termina exatamente quando a próxima música entra.
- No modo festa, a escolha da próxima música nunca desce para a metade mais calma da biblioteca.

## Trava de tom

Ligada por padrão (Ajustes). Quando o DJ muda a velocidade da próxima música para casar o BPM, o trecho da mixagem é regravado com a altura compensada (`js/keylock.js`, WSOLA), então o tom fica o original. No primeiro tempo 1 depois da mixagem a música volta ao áudio e ao andamento originais.
