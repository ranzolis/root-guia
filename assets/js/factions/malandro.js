// Malandro (o Vagabundo) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'malandro',
  name: 'Malandro',
  alias: 'o Vagabundo',
  box: 'base',
  emblem: 'raccoon',
  color: { base: '#E0BF8E', ink: '#76522C', emblem: '#CBA56E', hero: '#282015' },
  role: 'Aventura e oportunismo',
  pitch: 'O Malandro não tem exército nem clareiras: tem um peão, uma mochila de itens e a simpatia (ou o medo) de todo mundo. Ele ajuda, explora ruínas, completa tarefas e muda de lado conforme a fama compensa.',
  complexity: { level: 3, label: 'Média', note: 'Regras próprias e muitas ações por turno: o segredo é gerenciar itens, rotas de ruína e relações sem parecer indefeso cedo.' },
  profile: [3, 3, 3, 2, 3],
  mantra: 'Itens são ações; ações são pontos.',
  winBrief: 'Ganhe PV melhorando relações com Ajuda, completando Tarefas, explorando ruínas e ganhando Infâmia ao remover peças de facções Hostis. Chegue aos 30 PV — ou forme uma coalizão em 4+ jogadores.',
  setup: {
    intro: 'Preparação Padrão do Malandro (manual, 9.3). O personagem define seus itens iniciais e sua ação especial; as ruínas e as tarefas são montadas antes do primeiro turno.',
    steps: [
      { title: 'Escolha o personagem', text: 'Escolha 1 carta de personagem e coloque-a no espaço apropriado do seu tabuleiro. Na Preparação Padrão você escolhe entre as opções disponíveis; na Avançada, usa o personagem sorteado.' },
      { title: 'Posicione o peão', text: 'Coloque o seu peão em qualquer floresta do mapa.' },
      { title: 'Receba as tarefas', text: 'Embaralhe as cartas de tarefa, compre 3 e deixe-as com a frente para cima, próximas do mapa.' },
      { title: 'Povoe as ruínas', text: 'Pegue as 4 ruínas do mapa e os itens B, M, H e S marcados com "R". Coloque 1 item abaixo de cada ruína, embaralhe e devolva-as aos respectivos locais no mapa.' },
      { title: 'Receba os itens iniciais', text: 'Receba os itens marcados com "S" mostrados na sua carta de personagem. Coloque T, X e B com a frente para cima nas respectivas trilhas do tabuleiro; os demais itens listados vão com a frente para cima para a mochila. Devolva à caixa os itens "S" restantes.' },
      { title: 'Ajuste as relações', text: 'Pegue 1 marcador de relação para cada facção em jogo (além dos Malandros) e coloque-o no espaço "Indiferente" da sua trilha de relação.' }
    ],
    advanced: 'As dicas de estratégia deste guia foram inspiradas em um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Na Avançada (Apêndice A), uma carta de personagem aleatória é revelada ao lado da carta de preparação do Malandro e deve ser usada por quem escolher a facção; os passos acima seguem a Preparação Padrão do manual.'
  },
  quick: [
    { icon: 'footprints', label: 'No mapa', value: '1 peão: não governa, não bloqueia e nunca é removido' },
    { icon: 'swords', label: 'Itens = ações', value: 'Botas movem, espada batalha, tocha explora, besta ataca, martelo repara/cria' },
    { icon: 'trophy', label: 'Como pontua', value: 'Relações, Tarefas, ruínas (1 PV), itens artesanais e Infâmia' },
    { icon: 'sunrise', label: 'Amanhecer', value: 'Reanima 3 itens + 2 por chá e desliza de graça para clareira ou floresta adjacente' },
    { icon: 'heart-handshake', label: 'Relações', value: 'Indiferente → Aliado. Remover 1 guerreiro de facção não Hostil a torna Hostil' },
    { icon: 'package', label: 'Mochila', value: 'Limite de 6 itens + 2 por bolsa; itens danificados ocupam espaço' },
    { icon: 'eye', label: 'Postura', value: 'Pareça útil até já estar rápido: a mesa precisa gastar ações reais para te atrasar' }
  ],
  summary: [
    'O Malandro é um motor de pontos que não precisa governar: a mesa tem de gastar ações reais para te atrasar, então seu trabalho é parecer útil até já estar rápido. Não jogue só "missões solo": as melhores partidas combinam ruínas, Ajuda, criação de itens, Hostilidade seletiva e batalhas oportunistas. Ser útil é camuflagem — a mesa deve se sentir ajudada até sua economia de itens já estar de pé.',
    'No mapa você é um peão sozinho, começando numa floresta, com três tarefas na mesa e um punhado de itens. Não governa clareiras, não bloqueia ninguém e nunca é removido: quando recebe dano, danifica um item por dano e ignora o excedente. Se um efeito remover todas as peças inimigas de uma clareira onde você está, você danifica 3 itens. Itens são ações: Botas (M) movem — e exigem 1 bota extra para entrar em clareira com guerreiros Hostis, a menos que você use o Deslizar do Amanhecer. Espada (S) inicia batalha, e seu dano máximo é o número de espadas não danificadas. Tocha (F) explora ruínas (1 PV e um item). Besta (X) remove 1 guerreiro inimigo na sua clareira ou, se não houver guerreiro, uma construção ou marcador. Martelo (H) repara um item ou cria uma carta da mão. Qualquer item pode ser exaurido para Ajudar.',
    'Ajudar é entregar uma carta do naipe da sua clareira a uma facção presente ali (mesmo Hostil) e, opcionalmente, pegar um item artesanal dela. Se a facção não for Hostil, a relação sobe um passo e rende PV na hora — e, ao chegar a Aliado, cada Ajuda rende 2 PV, você pode mover guerreiros aliados com você e tratá-los como seus em batalha. Mas cuidado: remover o primeiro guerreiro de uma facção não Hostil a torna Hostil imediatamente. Contra facções Hostis, cada peça removida em batalha no seu turno rende +1 PV de Infâmia, exceto o guerreiro que fez a facção se tornar Hostil. Hostil não fecha todas as portas: você não pode subir a relação dela por Ajuda, mas ainda pode Ajudá-la para pegar itens artesanais, e pode formar coalizão com uma facção Hostil — nesse caso, o marcador de relação dela vai para "Indiferente".',
    'A rota importa desde o turno 1: planeje o caminho das ruínas antes de começar, explore com eficiência e atrase liberar espaços de construção dos Marqueses ou do Ducado quando isso fizer diferença. O Martelo destrava a criação; Chá, Moeda e Bolsa aumentam a economia; Botas mantêm o ritmo; Espada e Besta fazem os oponentes te respeitarem. Se estiver indefeso, evite encerrar turnos onde atacar seja barato ou politicamente atraente — e descansar na floresta deve ser raro, só quando o turno renovado render um surto grande. No fim, conte até 30: some primeiro os PVs de Ajuda, criação e Tarefas, confira as Botas e o resultado mínimo de batalha de que precisa. Tarefas são complemento, a menos que você tenha se construído para elas; não gaste sua melhor economia de itens em tarefas de pouco ritmo.'
  ],
  win: {
    intro: 'O Malandro não cresce no mapa: cresce na mochila e na mesa. Cada item, relação e tarefa é um degrau.',
    phases: [
      { icon: 'compass', title: '1. Fazer fama (0–8 PV)', text: 'Planeje o caminho das ruínas antes do turno 1 e explore com eficiência; atrase liberar espaços de construção dos Marqueses ou do Ducado quando isso importar. O Martelo destrava a criação; Chá, Moeda e Bolsa aumentam a economia; Botas mantêm o ritmo; Espada e Besta fazem os oponentes te respeitarem. A primeira melhora de relação costuma custar só 1 Ajuda e é o ponto mais barato do jogo: comece a Ajudar quem desacelera o jogo, não necessariamente o jogador mais simpático.' },
      { icon: 'heart-handshake', title: '2. Escolher lados (8–20 PV)', text: 'Escolha 1–2 parceiros e 1–2 inimigos e planeje cada passo de relação em um único turno (1, 2 ou 3 Ajudas). Depois de Aliado, cada Ajuda rende 2 PV — construa correntes de PV com seus parceiros. Fique Hostil quando os golpes puderem pontuar: a Infâmia rende +1 PV por peça Hostil removida em batalha no seu turno, exceto o guerreiro que tornou a facção Hostil. Ajudar uma facção Hostil ainda serve para pegar um item artesanal importante, e ela continua Hostil. Se o ritmo do jogo desacelerar, adapte: Tarefas boas e criações seguras continuam valendo.' },
      { icon: 'crown', title: '3. Lenda ou coalizão (20–30 PV)', text: 'Conte até 30 antes de gastar seus melhores itens ou encerrar o turno: some os PVs legais de Ajuda, criação e Tarefas, confira suas Botas e o dano mínimo que a batalha precisa. Se a mesa te bloquear um tipo de item, mude para correntes de Ajuda, Tarefas seguras, criações e Hostilidade seletiva. Em partidas de 4+ jogadores, a partir de 10+ PV, considere uma coalizão com um rival em último lugar que ainda consiga pontuar sob pressão. Descansar só vale se o turno renovado render um surto grande; descansar por reparos pequenos desperdiça sua maior vantagem. E não vire o problema coletivo da mesa antes de sobreviver a uma rodada inteira de ataques.' }
    ],
    signals: [
      'Você tem 2+ relações em Aliado ou perto disso, e tarefas de naipes repetidos na mesa.',
      'Sua mochila tem espadas suficientes para atacar e itens de sobra para reanimar todo turno.',
      'Você sabe qual item é o gargalo do seu próximo turno e já está roteando para consegui-lo.',
      'Há pelo menos uma facção Hostil com construções e guerreiros ao seu alcance — ou uma coalizão viável.',
      'Você passou dos 20 PV e ainda tem uma Tarefa de 3+ pontos, uma relação quase fechada ou uma Ajuda aliada pronta.'
    ]
  },
  map: {
    intro: 'O Malandro é o único que anda pelas florestas — e é de lá que ele desliza para o melhor lugar a cada turno. O mapa é uma rota de ruínas, itens e relações.',
    points: [
      { icon: 'trees', title: 'Comece pela floresta', text: 'Você escolhe qualquer floresta. Prefira uma ao lado de uma ruína e de clareiras com facções que valham a pena ajudar. Termine turnos onde atacar seja caro ou politicamente desinteressante: encerrar indefeso cedo convida a mesa a te policiar de graça.' },
      { icon: 'search', title: 'Ruínas e rota de itens', text: 'As ruínas escondem os itens "R" (B, M, H e S). A Tocha é o gargalo das ruínas: má rota, dano ou exaustão travam Explorar e a renda de itens. Planeje a rota antes do turno 1; no Pântano há quatro ruínas. Contra as Centenas, as ruínas são recurso disputado: se demorar, seus itens futuros viram o Tesouro delas.' },
      { icon: 'users', title: 'Clareiras movimentadas', text: 'Ajudar exige que a facção esteja na sua clareira, e atacar Hostis rende mais onde há construções e marcadores. Fique perto do conflito, não nos cantos vazios. Ser útil é camuflagem: a mesa deve se sentir ajudada até sua economia de itens estar funcionando.' },
      { icon: 'campfire', title: 'Florestas', text: 'No início do Anoitecer, se estiver numa floresta, você repara todos os itens danificados. Ainda assim, descanso na floresta deve ser raro — só quando o turno renovado rende um surto grande. O Deslizar do Amanhecer ignora efeitos que impedem movimento (como Armadilhas) e não paga a Bota extra para entrar em clareira Hostil.' },
      { icon: 'package', title: 'Gargalo de itens', text: 'No começo de cada turno pergunte qual único item cria a próxima linha de pontuação e route para ele. Proteja sua última Espada não danificada: sem espada você é indefeso. A Bolsa não é só flexibilidade — evita perdas por limite de itens depois de grandes turnos de exploração e Ajuda. Contra as Centenas, disputa as ruínas ou perde os itens para o Tesouro.' }
    ]
  },
  tips: [
    'Planeje a rota das ruínas antes do turno 1; explore com eficiência e atrase liberar espaços de construção dos Marqueses ou do Ducado quando importar.',
    'A Tocha é o gargalo das ruínas: dano, exaustão ou rota ruim travam Explorar e sua renda. Martelo destrava a criação; Chá, Moeda e Bolsa dão economia; Botas dão ritmo; Espada e Besta impõem respeito.',
    'No começo de cada turno, pergunte qual único item cria a próxima linha de pontuação e vá atrás dele. Não gaste itens premium em tarefas de baixo valor.',
    'Proteja sua última Espada não danificada: sem espada você é indefeso. Reparar com Martelo deixa o item exaurido com a face para baixo.',
    'A Bolsa não é só flexibilidade: ela evita perdas por limite de itens (6 + 2 por Bolsa) depois de grandes turnos de exploração e Ajuda.',
    'Se a mesa negar um tipo de item, mude para Ajuda em cadeia, tarefas seguras, criações e Hostilidade seletiva.',
    'Ajudar é a ação mais versátil: entregue carta do naipe da clareira, suba relação e, se quiser, pegue um item artesanal. Escolha 1–2 parceiros e 1–2 inimigos e planeje cada passo de relação em um turno (1, 2 ou 3 Ajudas).',
    'Depois de Aliado, cada Ajuda rende 2 PV. Construa correntes de PV com seus parceiros e ajude quem desacelera o jogo, não necessariamente o mais simpático.',
    'Ajudar uma facção Hostil para pegar um item artesanal é permitido, mas a relação continua Hostil. Você também pode formar coalizão com uma facção Hostil — o marcador dela vai para "Indiferente".',
    'Fique Hostil quando os golpes puderem pontuar: a Infâmia dá +1 PV por peça de facção Hostil removida em batalha no seu turno, exceto o guerreiro que fez a facção se tornar Hostil.',
    'Usar o Deslizar do Amanhecer evita a Bota extra para entrar em clareira com guerreiros Hostis e ignora Armadilhas.',
    'Descansar só vale se o turno renovado render um surto grande; reparos pequenos desperdiçam sua maior vantagem. Se estiver indefeso, não encerre o turno onde atacar seja barato.',
    'Conte até 30: some primeiro os PVs legais de Ajuda, criação e Tarefas; confira suas Botas e o dano mínimo de batalha. Tarefas são complemento, a menos que você tenha se construído para elas.',
    'Em 4+ jogadores, a partir de 10+ PV, considere uma coalizão com um rival em último lugar que ainda pontue sob pressão.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Reanimar: vire dois itens exauridos para cima por cada chá (T) voltado para cima na trilha, depois mais 3 itens exauridos.',
      'Deslizar (opcional): mova-se para uma floresta ou clareira adjacente sem exaurir botas — mesmo entrando em clareira Hostil e ignorando efeitos que impeçam movimento, como Armadilhas.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Mover: exaure 1 bota (M) — +1 bota se o destino tiver guerreiros Hostis. Da floresta, só se move para clareira adjacente.',
      'Batalhar: exaure 1 espada (S). Dano máximo = espadas não danificadas; você é indefeso sem espadas.',
      'Explorar: exaure 1 tocha (F) na clareira com ruína — pegue o item e ganhe 1 PV; se for o último item da ruína, remova a ruína.',
      'Atacar (besta, X): exaure 1 besta para remover 1 guerreiro inimigo na sua clareira ou, se não houver guerreiro, uma construção ou marcador dele.',
      'Ajudar: exaure qualquer item e dê 1 carta do naipe da clareira a uma facção presente (mesmo Hostil); opcionalmente pegue 1 item artesanal dela.',
      'Tarefas: exaure os 2 itens de uma tarefa do naipe da clareira; pontue 1 PV por carta de tarefa que você possua do mesmo naipe (incluindo a nova), ou compre 2 cartas. Depois, compre uma nova tarefa e deixe-a próxima ao mapa.',
      'Criar ou reparar (martelo, H): exaure 1 martelo para mover um item danificado para a mochila ou trilha correspondente (sem mudar de lado), ou jogue uma carta da mão e exaure o martelo para criar o efeito. Todos os seus martelos valem o naipe da clareira.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Se estiver numa floresta, repare todos os itens danificados (mova-os para a mochila ou trilha correspondente, com a frente para cima).',
      'Compre 1 carta, mais 1 por cada besta (X) voltada para cima na sua trilha.',
      'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.',
      'Verifique a capacidade de itens: mochila + itens danificados não podem passar de 6 + 2 por bolsa (B) voltada para cima. Devolva o excesso à caixa.'
    ] }
  ],
  mistakes: [
    { title: 'Jogar só missões solo', text: 'As melhores partidas do Malandro combinam ruínas, Ajuda, criação, Hostilidade seletiva e batalhas oportunistas. Tarefas são complemento, a menos que você tenha se construído para elas.' },
    { title: 'Achar que Hostil fecha todas as portas', text: 'Hostil não impede Ajudar para pegar um item artesanal nem formar coalizão (que move a relação para "Indiferente"). O que Hostil impede é subir a relação por Ajuda — e cada inimigo a mais é mais mesa te policiando.' },
    { title: 'Entrar em clareira Hostil sem botas extras', text: 'Entrar em clareira com qualquer guerreiro Hostil custa 1 bota adicional — a menos que você use o Deslizar do Amanhecer, que ignora esse custo e também Armadilhas.' },
    { title: 'Esquecer que todo item ajuda', text: 'Você não precisa de um item específico para Ajudar: qualquer item exaurido serve. E para Ficar Hostil, o guerreiro que tornou a facção Hostil não rende Infâmia.' },
    { title: 'Gastar a última espada ou terminar indefeso', text: 'Sem nenhuma Espada não danificada você é indefeso e não causa dano em batalha. Evite encerrar turnos onde atacar seja barato: isso convida a mesa a te policiar de graça.' },
    { title: 'Descansar por qualquer coisa', text: 'Descanso na floresta deve ser raro: só quando o turno renovado rende um surto grande. Reparos pequenos desperdiçam sua maior vantagem.' },
    { title: 'Acumular itens além do limite', text: 'A mochila mais os itens danificados só guardam 6 + 2 por bolsa. No Anoitecer, o excesso volta para a caixa.' },
    { title: 'Ignorar o gargalo de itens', text: 'Se a mesa te bloquear um tipo de item, não insista na mesma rota: mude para Ajuda em cadeia, tarefas seguras, criações e Hostilidade seletiva.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'medio', text: 'Atrase Explorar se o espaço liberado der aos Marqueses uma construção imediata. Bata em construções expostas quando conseguir lidar com a contraofensiva. Por outro lado, eles estão em todo lugar e costumam ser fáceis de Ajudar — use isso para subir relação e pegar itens artesanais enquanto parecer útil.' },
    { vs: 'rapinas', risk: 'medio', text: 'Desvie das rotas de Batalha cedo. Se os outros rivais não agirem, bata no único ninho delas num naipe que o Decreto exige para Recrutar enquanto outro ninho ainda está de pé. Se o dano aos itens puder forçar um descanso na floresta, isso custa um turno do motor delas. Contra o Funileiro, esconda as criações-chave numa coluna do Decreto que você consiga manter legal.' },
    { vs: 'alianca', risk: 'baixo', text: 'Simpatia isolada é PV fácil e ainda dispara Ultraje — mas respeite a Guerrilha e prefira bases que cobrem imposto dos seus rivais. O peão não dispara Ultraje ao entrar em clareira simpática; remover simpatia, sim. Guarde fichas-chave e, se a base aguentar, revolta embaixo do peão danifica até 3 itens dele. Depois que você fica Hostil, a simpatia alimenta sua Infâmia, mas não dê pontos de graça sem resposta da mesa.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Compre cartas antes de reanimar seus itens e lembre: você nunca pode comprar Mercenários. Não financie a vitória deles por uma conveniência pequena. Você paga com itens exauridos, então pese o custo em ações antes de comprar.' },
    { vs: 'lagartos', risk: 'medio', text: 'Eles não podem Converter você. Ataque o último guerreiro de guarda de um jardim com a besta para não alimentar acólitos com a Vingança. Se o dano aos itens puder forçar um descanso na floresta, o jardim vira um alvo ainda melhor.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Remova uma construção para acionar o Preço da Derrota — cada construção perdida custa um ministro e uma coroa ao Ducado. Bata numa toupeira isolada se isso tirar deles uma clareira necessária para Influenciar. Túneis são marcadores e podem ser removidos em batalha; a Toca é intocável. Se o Ducado criar itens de graça, não vire o bufê de itens que ele Ajuda a conseguir.' }
  ],
  extras: {
    title: 'Personagens da caixa base',
    icon: 'users',
    intro: 'O personagem define seus itens iniciais e sua ação especial (ativada com 1 tocha). A caixa base traz três; as expansões adicionam outros.',
    items: [
      { name: 'Ladrão', badge: 'Botas, tocha, chá, espada', icon: 'footprints', text: 'Roubo: exaure 1 tocha para pegar uma carta aleatória da mão de um jogador na sua clareira. Ótimo para alimentar Tarefas e Ajudas.' },
      { name: 'Funileiro', badge: 'Botas, tocha, bolsa, martelo', icon: 'package', text: 'Dia de Trabalho: exaure 1 tocha para pegar do descarte uma carta do naipe da sua clareira (ou de pássaro, sempre). Excelente para achar a carta exata que falta.' },
      { name: 'Andarilho', badge: 'Botas, tocha, moeda, espada', icon: 'compass', text: 'Esconderijo: exaure 1 tocha para reparar até 3 itens e encerrar o Dia imediatamente, indo para o Anoitecer. Um "reset" no meio do turno — ótimo quando os itens acabam.' }
    ],
    note: 'Na caixa base ficam estes três. Na Preparação Avançada, a carta de personagem revelada aleatoriamente ao lado da carta de preparação do Malandro deve ser usada por quem escolher a facção. As expansões trazem outros personagens.'
  },
  next: 'ribeirinhos'
});
