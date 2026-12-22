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

## Etapa 14 — Reconstrução do mundo, trânsito, clima, aviação, base militar e sites
### Concluído
- Mapa/terreno: platô e estrada de acesso à base militar a nordeste (x 572..862, z -508..-192) e área plana do posto LowFuel na rodovia do aeroporto.
- Ruas (world/roads.js): rotatórias em cruzamentos largos, semáforos sincronizados (ciclo de 16 s com verde/amarelo/vermelho), trânsito que para no vermelho e no amarelo (main.js `updCar`), placas com texto (`rSign`) e Posto LowFuel (cobertura, bombas, loja, ponto de interação).
- Base militar Fort Lowliad (world/military.js): pátio, pista, 2 hangares, torre, torres de vigia, tanques de combustível, caças, cargueiro, helicóptero, 4 tanques de guerra, 3 caminhões, guarita, cerca com portão, placas e colisões; guarnição de 3 soldados; invasão da área restrita gera 5 estrelas e resposta com até 6 soldados e 2 viaturas militares. Desenhada no mapa e minimapa.
- Clima dinâmico (world/weather.js): céu limpo/nublado/chuva/neblina com troca a cada 65–130 s, 42 nuvens low-poly em InstancedMesh, 1500 partículas de chuva, neblina que afeta o fog, relâmpagos com trovão à noite, temperatura, vento e previsão de 5 dias.
- Aviação (world/aviation.js): aeronaves estáticas no pátio (jato comercial, jato executivo, caminhões de bagagem), 4 aeronaves NPC voando (jato comercial, cargueiro, jatinho e helicóptero de TV com rotores), trem de pouso retrátil no monomotor do jogador, câmera de asa (C) e HUD com velocidade vertical e estado do trem.
- Celular/Navegador: 9 sites novos funcionais — LowCity News (manchetes dinâmicas do estado do jogo), Tempo Low (clima atual e previsão via WEATHER), LowLar Imóveis (compra de imóveis com aluguel diário creditado no banco), Classificados LowCity (carros entregues na hora, itens médicos, lanches e coletes), LowTrip (passagens que teleportam para Northvale, aeroporto ou marina), Banco Low Online (depósito, saque e extrato), LowTech (Lowphone Pro com borda dourada e papéis de parede no celular), Zuera LowCity (piadas com contexto do jogo) e LowCorp (empresas da bolsa). Novos dados salvos no localStorage.
- Build: template.html e build.py atualizados (27 módulos; marcadores sincronizados); index-modular.html com a ordem nova.
- Validado no navegador (desktop, WebGL): carregamento sem erros; compra de imóvel/veículo/upgrade, depósito, piada e viagem; save/restauração dos campos novos; invasão da base (5 estrelas, soldados e viaturas); clima chuva/neblina com neblina, chuva e retorno ao limpo; nuvens e 4 aeronaves NPC; avião do jogador com 3 rodas, trem recolhendo/baixando e câmera C; semáforos (ciclo g→y observado) e lightStops; todos os 13 sites renderizando.
### Pendências (não feitas)
- Interiores detalhados e exploração de interiores.
- Abertura/fechamento de portas de veículos.
- Faixas de pedestres e IA de pedestres avançada; mudança de faixa e rotas variadas de trânsito; mais pontes, túneis e viadutos; mundo curvo amplo.
- Perseguição aérea militar; tráfego aéreo com pousos/decolagens.
- Testes em mobile real.

## Etapa 15 — Modelos 3D dos veículos (Kenney Car Kit)
### Concluído
- Carros com modelos .glb do Kenney Car Kit (CC0) em assets/cars/: sedan, hatchback-sports (Compacto), sedan-sports (Esportivo), truck (Picape), van, delivery (Sedan Antigo) e police (Viatura). Textura colormap em assets/cars/Textures/.
- GLTFLoader (vendor/GLTFLoader.js) embutido no index.html pelo build.py (marcador /*__GLTF__*/) e incluído no index-modular.html.
- vehicles.js: makeCarGlb/makeCarModel criam o carro com o modelo GLB (escala 1.45, rodas girando e esterçando, volante, assento, luzes de farol/freio/ré/seta, sirene na viatura) e caem no carro de caixas se o GLB não estiver carregado; upgradeCarsGlb troca os carros já existentes quando o modelo chega; cinematics.js usa makeCarModel.
- Créditos a Kenney (CC0) no menu e no README.
### Pendências (não feitas)
- Portas abrindo nos carros GLB (o grupo g.door existe, mas sem malha de porta) e interior detalhado.
- Prédios, vegetação, aeroporto, aeronaves, lancha e moto ainda usam geometria de caixas.
- Testes em mobile real.

## Etapa 16 — Cidade viva (prédios Kenney, vida urbana, loja dividida, delegacias, animações)
### Concluído
- Prédios genéricos (sem interior) usam modelos .glb do Kenney City Kit (Commercial, CC0) em assets/city/: 19 variantes carregadas em world/cityglb.js e aplicadas por InstancedMesh em 513 lotes, com escala, rotação e tinta por prédio; caixa de reserva escondida quando todos os lotes são preenchidos.
- Prédios com interior continuam procedurais, agora com faixas entre andares, parapeito, degrau e estilo próprio de delegacia (faixa azul e placa "POLÍCIA CIVIL").
- Sete delegacias espalhadas pela cidade (Centro, Centro Norte, Vila Oeste, Jardim Central, Zona Sul, Orla Leste e 2º Distrito). Perto do jogador, cada uma ganha policial e viatura estacionada.
- world/life.js: lixeiras, bancos, hidrantes e pontos de ônibus instanciados; carros estacionados nas calçadas; +10 pedestres e +5 veículos no trânsito (desktop); batedores extras em perseguições.
- Aviação e base militar com modelos próprios em world/models3d.js: caça, jato comercial, cargueiro, jatinho, helicóptero, tanque e caminhão militar (ex.: 3 caças e 4 tanques na base, 2 caças NPC, helicóptero de TV, aviões do aeroporto). Cargas do jogador e dos NPCs ajustadas; fogo do pós-combustor visível.
- Carros GLB: moto e scooter arredondadas; avião monomotor detalhado; lanchas com modelos Kenney Watercraft Kit (assets/boats/) e nova Lancha Esportiva (boat2); tamanho das lanchas corrigido no assento e no volante.
- Ruas e semáforos: faixa central dupla amarela, linhas de retenção, semáforos em 4 cantos com cabeças e lentes orientadas corretamente, mantendo o ciclo e a parada no sinal; verso das placas de rua corrigido (texto sem espelho).
- Animações do personagem: postura de dirigir (respiração, acompanha o volante, inclina o tronco na curva) para carros, moto, lancha e avião; ao sair o personagem volta ao normal; andar/correr com passada, braços opostos, tronco inclinado, salto e aterrissagem; nado; transição suave de velocidade.
- Loja de veículos dividida em duas no navegador do celular: "Lowcars Terrestres" (carros, picape, van, moto, scooter) e "Lowcars Náuticos & Aéreos" (lanchas e avião), com fotos reais dos modelos em assets/thumbs/ (12 PNGs) e miniaturas no painel da concessionária.
- Créditos atualizados para Kenney (Car Kit, Watercraft Kit e City Kit Commercial, CC0); README e PROGRESS atualizados.
- Corrigido: modelo 3D dos militares não aparecia (argumentos trocados em chamadas de cilindro/cone); três módulos finais (characters, actors, save) ficavam de fora do build porque faltavam marcadores no template; build.py agora barra contagem de marcadores diferente da lista de módulos.
- Validado no navegador (desktop, WebGL): 19 modelos de cidade, 513 instâncias, sem caixa de reserva; grupos 3D presentes (jatos, cargueiro, helicóptero, tanques, caminhões, aviões); base, aeroporto e rua conferidos por screenshot; loja Terrestres (8 fotos) e Náuticos & Aéreos (3 fotos) com todas as imagens carregadas; 7 delegacias; personagem anda/corre e senta na lancha com postura; lancha acelera e navega; sem erros JS no console.
### Pendências (não feitas)
- Testes em celular real e ajuste de desempenho dos prédios com sombra no desktop.
- Interiores detalhados, abertura de portas e IA avançada de pedestres/trânsito.
- Fotos dos veículos são renders simples (fundo liso claro), sem cenário.

## Etapa 17 — Veículos militares dirigíveis
### Concluído
- Tanques de guerra e caminhões militares da base Fort Lowliad agora são veículos dirigíveis (spawnCar com ids `tank` e `miltruck`), com entradas/saídas, física, colisão e painel de velocidade; os sólidos estáticos desses veículos foram removidos para permitir movimento.
- Novos tipos em CARS: `tank` (Tanque de Guerra) e `miltruck` (Caminhão Militar), com makeCarModel dedicado usando makeTankModel/makeMilTruckModel e assento definido.
- Sintaxe validada com Bun.Transpiler; build.js (porta JS do build.py) gerou index.html (1.303.186 bytes, 30 módulos).
### Pendências (não feitas)
- Demais categorias do pedido (colheitadeiras, veículos de construção) ainda não existem como veículos dirigíveis; exigem novos modelos e ajuste de física.
- Expansão do mapa para ilha gigante com regiões distintas e reconstrução completa do terreno (escopo amplo, a fazer por etapas).

## Etapa 18 — Região desértica/rochosa e portas de veículos
### Concluído
- Nova região desértica/rochosa a oeste (platô nivelado, estrada de terra, rochas instanciadas, arbustos, abrigos de pedra e colisões).
- Terreno nivelado (terrainH retorna 0 na região) para evitar buracos.
- Portas dos veículos animam (abrem ao entrar, fecham ao sair) via updCar.
### Pendências (não feitas)
- Demais regiões (industrial, portuária, residencial rica) ainda não criadas.
- Interiores detalhados, IA avançada de pedestres/trânsito.

## Etapa 19 — Região rural/fazenda a leste
### Concluído
- Nova região rural a leste (platô nivelado, estrada de terra, celeiros, árvores, cercas, plantações e colisões).
- Terreno nivelado para a região.
### Pendências (não feitas)
- Região portuária ainda não criada.
- Interiores detalhados, IA avançada de pedestres/trânsito.

## Etapa 20 — Região industrial ao norte
### Concluído
- Nova região industrial ao norte (platô nivelado, fábricas, chaminés, contêineres e colisões).
- Terreno nivelado para a região.
### Pendências (não feitas)
- Interiores detalhados, IA avançada de pedestres/trânsito.

## Etapa 21 — Região portuária ao sul
### Concluído
- Nova região portuária ao sul (platô nivelado, cais, água, guindastes, contêineres, navio e colisões).
- Terreno nivelado para a região.
### Pendências (não feitas)
- Interiores detalhados, IA avançada de pedestres/trânsito.

## Etapa 22 — Bairro residencial rico ao noroeste
### Concluído
- Nova região residencial rica ao noroeste (mansões, árvores, jardins e colisões).
- Terreno nivelado para a região.
### Pendências (não feitas)
- Interiores detalhados, IA avançada de pedestres/trânsito.

## Etapa 23 — Sistema de combustível
### Concluído
- Veículos do jogador têm combustível (100) que consome ao andar e impede aceleração quando vazio.
- Reabastecimento automático ao parar perto do posto LowFuel (x=-142, z=556).
- Aviso de combustível baixo e exibição de porcentagem no painel.
### Pendências (não feitas)
- IA avançada de pedestres/trânsito (parar em semáforos).

## Etapa 24 — Evitar atropelamento de pedestres
### Concluído
- Pedestres param quando há carro muito perto (reduz atropelamentos).
### Pendências (não feitas)
- IA avançada de pedestres/trânsito (parar em semáforos).

## Etapa 25 — Veículos de construção e agrícolas
### Concluído
- Novos veículos dirigíveis: caminhão basculante (dumptruck) e colheitadeira (harvester), com spawn estacionado.
### Pendências (não feitas)
- IA avançada de pedestres/trânsito (parar em semáforos).
- Interiores detalhados, gráficos/otimização.

## Etapa 26 — Menu inicial estilo GTA 5
### Concluído
- Menu inicial redesenhado: título grande, menu vertical com MODO HISTÓRIA, ONLINE (em desenvolvimento), OPÇÕES, CRÉDITOS, COMO JOGAR, NOVO JOGO.
- Estilo visual tipo GTA 5 (hover, destaque dourado).
### Pendências (não feitas)
- IA avançada de pedestres/trânsito (parar em semáforos).
- Interiores detalhados, gráficos/otimização.

## Etapa 27 — Relevo estilo GTA 5
### Concluído
- Cordilheira ao norte (montanhas mais altas no norte).
- Deserto ao nordeste (platô nivelado).
- Terreno mais variado e menos simétrico.
- Formato da ilha mais irregular (islandR com mais termos).
- Lago ao norte.
### Pendências (não feitas)
- Reposicionamento da cidade para o sul (Los Santos style) e oceano ao redor.
- IA avançada de pedestres/trânsito (parar em semáforos).
- Interiores detalhados, gráficos/otimização.

## Etapa 30 — Mapa novo (relevo completamente redesenhado)
### Concluído
- Relevo totalmente redesenhado: ilha alongada norte-sul, cordilheira gigante ao norte, deserto ao nordeste, floresta ao noroeste, planícies rurais a leste, península a sudeste, dois lagos, falésias costeiras, oceano ao redor.
- Formato da ilha mais irregular e natural.
### Pendências (não feitas)
- Novas estradas seguindo o novo relevo.
- Novas regiões (industrial, rural, residencial) adaptadas.
- IA avançada de pedestres/trânsito (parar em semáforos).
- Interiores detalhados, gráficos/otimização.

## Etapa 31 — Cidade expandida
### Concluído
- Grade da cidade expandida: N de 18 para 26, HALF de 504 para 640 (cidade ~50% maior).
- Aeroporto e base militar reposicionados para fora da nova grade.
- Cidade agora ocupa mais da ilha.
### Pendências (não feitas)
- Distritos variados e prédios de diferentes estilos.
- Novas avenidas e cruzamentos não retangulares.
- IA avançada de pedestres/trânsito (parar em semáforos).
- Interiores detalhados, gráficos/otimização.

## Etapa 32 — Distritos urbanos
### Concluído
- Cidade dividida em distritos: centro financeiro (arranha-céus 40-95), residencial de luxo (oeste), popular (sul), comercial (leste), industrial (norte), suburbano (periferia).
- Altura e tipo de prédio variam por distrito.
### Pendências (não feitas)
- Avenidas não retangulares, rotatórias, viadutos.
- IA avançada de pedestres/trânsito (parar em semáforos).
- Interiores detalhados, gráficos/otimização.

## Etapa 33-39 — Cidade, infraestrutura e detalhes
### Concluído
- Semáforos nos cruzamentos (visual) e pedestres respeitam o vermelho.
- 4 avenidas diagonais (ruas não retangulares).
- Viaduto sobre o vale ao norte e ponte sobre o lago central.
- Túnel ao norte (corredor nivelado + mesh).
- Ilha pequena a leste.
- Distritos urbanos com alturas variadas.
### Pendências (não feitas)
- Viadutos adicionais e túneis extras.
- Interiores detalhados, gráficos/otimização.

## Etapas 40-43 — Infraestrutura e ilhas
### Concluído
- Ponte sobre o lago sul.
- Mais pedestres e trânsito (PEDN 48→64, TRN 30→42).
- Passagem de montanha (estrada nivelada).
- Mais ilhas pequenas (sul e norte).
### Pendências (não feitas)
- Interiores detalhados, gráficos/otimização.

## Etapa 44 — Cores por distrito
### Concluído
- Cores de prédios variam por distrito (financeiro, luxo, industrial, comercial, popular, suburbano).
### Pendências (não feitas)
- Interiores detalhados, gráficos/otimização.

## Etapas 45-64 — Detalhes, infraestrutura e pontos de interesse
### Concluído
- Detalhes de interior (tapete e quadro).
- Otimização do terreno (TS 320→240).
- Ambulância e caminhão de bombeiros dirigíveis.
- Hospitais maiores com cruz vermelha.
- Shopping Low City, Universidade Low, Arena Low City, Cinema Low, Hotel Low City, Museu Low City, Restaurante Low, Farmácia Low, Barbearia Low, Biblioteca Central, Igreja Low City.
- Letreiros luminosos (cinema, shopping, hotel, arena, museu).
- Torre da igreja e bandeira da universidade.
- Mais ilhas (sul e norte).
- Passagem de montanha.
- Mais pedestres e trânsito.
### Pendências (não feitas)
- Interiores com múltiplos andares.
- Otimização avançada (LOD, culling).
- Áudio adicional.
