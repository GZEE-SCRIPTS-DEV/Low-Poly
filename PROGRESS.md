# Etapa 1 — extração inicial
- CSS, biblioteca local e sete scripts separados, mantendo ordem e escopo compartilhado original.
- Menu Single Player, Online indisponível e créditos adicionados.
- Chave de salvamento lpc preservada.
- Todos os scripts passaram em node --check.
- Ainda não houve teste em navegador/WebGL.
- Pendente: subdivisão interna por subsistema, configurações no menu, correções de bugs, mundo, física, IA, campanha, aviação, celular, gráficos e testes de integração.
- Lowgram: paintFeed redesenha até três vídeos por frame; investigar custo e renderizações ao abrir o feed.
- Publicação: hospedar a pasta inteira, mantendo caminhos relativos.

# Etapa 2
- World e UI divididos em 14 scripts clássicos, mantendo ordem de execução e escopo global.
- Configurações no menu inicial: volume, voz e cinco níveis gráficos; qualidade persistida separadamente do save.
- Lowgram: vídeos limitados a 15 FPS e desenho suspenso em aba oculta.
- Placas: postes mais finos e faces afastadas para reduzir interseção visual.
- Sintaxe JavaScript verificada com Node; sem teste visual/WebGL. Presets alteram resolução e sombras, não texturas ou distância de visão. Volume e voz não persistem após recarregar.
- Campanha, expansão do mundo, animações e demais sistemas continuam pendentes.

# Consolidação
- Persistência de volume e voz adicionada; sintaxe verificada.
- README com instruções de execução.
- Campanha e expansão permanecem pendentes.

# Etapa 3
- Campanha inicial de cinco objetivos de deslocamento, com diálogo textual, marcador, GPS e progresso persistente.
- Transição suavizada da animação de caminhada.
- Ainda não implementados: ilha nevada separada, cenas cinematográficas, troca narrativa de personagens, expansão urbana e animações de entrada/saída. Campanha inicial não equivale à história completa solicitada.

# Etapa 4
- Seleção de quatro personagens por J ou botão de interface, desbloqueados conforme a campanha; identidade e roupa persistidas. Compartilham inventário e posição.
- Não equivale à troca cinematográfica completa. Ilha nevada, expansão urbana e demais pendências continuam abertas. Sem teste WebGL.

# Etapa 5
- Região Northvale com terreno nevado, árvores, casas, estrada e partículas; prólogo inicia na ilha e transita para cidade ao alcançar objetivo.
- Duas cenas curtas com câmera orbital e legendas; não são ainda cinemáticas completas. Prólogo reinicia ao carregar enquanto não concluído. Mapa original não expandido para Northvale.
- Sem teste visual/WebGL; campanha completa e demais melhorias continuam pendentes.

# Etapa 6
- Mapa e minimapa ampliados para Northvale, com estrada, casas e identificação.
- Objetivo da história na legenda, com centralização e GPS sem alternância acidental.
- Casas de Northvale registradas na grade de colisão.
- Validação de sintaxe e integridade ZIP; sem teste WebGL. Expansão urbana e campanha completa pendentes.

# Etapa 7
- Novo bairro costeiro a leste, com estrada curva, 16 casas, árvores, colisões e mapa atualizado.
- Tráfego NPC ainda não integrado à nova via; sem teste visual. Campanha e animações pendentes.

## Etapa 8
- Trânsito costeiro com até quatro veículos locais, duas faixas, desaceleração diante de obstáculos e rotação interpolada.
- Proteção do GPS após conclusão da campanha.
- Retorno nas extremidades ainda simplificado; sem integração contínua com a malha central. Teste visual pendente.

## Etapa 9
- Transições de postura ao entrar e sair de veículos; correção do temporizador em primeira pessoa e limpeza da rotação da porta ao interromper a transição.
- Validação estática JavaScript; teste visual pendente.

## Etapa 10
- Campanha ampliada de cinco para nove objetivos de deslocamento e encontros.
- Diálogos sequenciais nas conclusões, com três segundos por legenda.
- Checkpoint persistente por capítulo, usado como recuperação quando não há posição salva.
- Objetivos concluídos a pé; mapa e GPS anteriores preservados.
- Limitações: encontros ainda são marcadores, não cenas com atores; sem teste WebGL.

## Etapa 11
- Elenco visual reutilizável em story/actors.js, com personagens nos objetivos e gestos durante diálogos.
- Enquadramentos alternados durante conversas; câmera panorâmica mantida na abertura.
- Modelos existentes reutilizados; sem animação facial ou teste WebGL nesta etapa.

## Etapa 12
- Estação aberta explorável em Northvale, bancos, postes, colisões e mapa.
- Objetivo do prólogo deslocado para a estação e introdução com três legendas.
- Validação estática; teste visual pendente.

## Correção de publicação
Index autossuficiente com scripts e CSS incorporados; módulos originais preservados em index-modular.html.

## Etapa 13 — Campanha completa, cutscenes, animações e Lowgram
### Concluído
- Build reproduzível: template.html + build.py geram index.html autossuficiente (24 módulos, CSS inline, THREE real embutido). vendor/three.full.js restaurado (antes vendor/three.min.js estava truncado em 20 KB).
- Motor de cutscenes (story/cinematics.js): letterbox, título de capítulo, legendas com tempo, fade, flash, tremor de câmera, pulo com Enter/Esc/Espaço/clique/botão, atores e props isolados em grupo próprio, câmera própria e bloqueio de entrada durante a cena.
- Prólogo em Northvale reescrito (story/northvale.js): banco com fachada sinalizada, pista de pouso com luzes e hangar, destroços do helicóptero com chamas, estação, praça da traição, partículas de neve, colisões e mapa.
- Campanha em 4 capítulos + epílogo (story/campaign.js): assalto ao banco e queda do helicóptero → morte de Davi → traição de Matheus na estação → fuga de avião → Tião apresenta o resgate → resgate de Pedro na Delegacia Central (guarda-costas, procurado) → reencontro na Mecânica → acerto de contas com Matheus → exploração livre. Chave lpc.story2 (compatível com lpc.story). Checkpoints, objetivos, GPS, HUD e desbloqueio progressivo de Matheus e Pedro.
- Cenas: CUT_PROLOGUE (5 planos), CUT_BETRAYAL (3), CUT_ESCAPE (3), CUT_TIAO (2), CUT_PEDRO_RESCUE (2), CUT_PEDRO_SAFE (1), CUT_TRUTH (1).
- Animações: animHuman reescrito (marcha/corrida com blend, braços, arma, pulo, aterrissagem, tronco, respiração, natação); veículos com faróis, freio, ré, setas, esterço de rodas e inclinação de suspensão; som de motor por tipo.
- Lowgram: feed com carregamento gradual, IntersectionObserver, fila de desenho, limite de vídeos simultâneos, blur condicional, redesenho só do necessário, limpeza ao sair, curtida sem re-render e 9 publicações iniciais + publicações ambientais a cada 55–110 s.
- Configurações gráficas: presets ajustam pixel ratio, sombras, fog, distância de câmera, NPCs e luzes.
- Correções: atores das cutscenes não eram criados (objeto errado passado ao motor → CINE agora expõe stage/actors/props/group); câmera das cenas com stage não recebia o parâmetro; casa de Northvale sobrepunha a fachada do banco; marcador e feixe de objetivo apareciam durante cutscenes; giro do mapa ao iniciar cutscene; câmeras do prólogo e das cenas na Mecânica/Delegacia reposicionadas para ruas abertas.
- Validado no navegador (desktop, WebGL): prólogo completo até o gameplay, capítulos 1–3 e epílogo via avanço de estado, todas as cutscenes renderizando atores, troca de elenco com J (Juan → Matheus → Pedro), Lowgram com 9 publicações, carregar mais e fechar, sem erros JavaScript.

### Pendências (não feitas)
- Reconstrução do mundo com ruas curvas/diagonais, rotatórias, pontes, túneis, viadutos, bairros e terrenos com colisão alinhada à malha visual.
- IA de trânsito/pedestres avançada (semáforos respeitados, faixas, mudança de faixa, rotas variadas).
- Aviação completa (frota variada, instrumentos, trem retrátil, câmeras), aeroporto reconstruído.
- Base militar com 5 estrelas e perseguição aérea/terrestre.
- Sites adicionais do navegador (loja de veículos, imobiliária, notícias, clima, banco, classificados, viagens, eletrônicos) — o navegador existente foi preservado.
- Interiores detalhados, abertura/fechamento de portas de veículos, testes em mobile real.
