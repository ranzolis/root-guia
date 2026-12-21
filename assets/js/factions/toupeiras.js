// Ducado Subterrâneo (as Toupeiras) — facção da expansão Submundo.
window.ROOT_FACTIONS.push({
  id: 'toupeiras',
  name: 'Ducado Subterrâneo',
  alias: 'as Toupeiras',
  box: 'submundo',
  emblem: 'mole',
  color: { base: '#F0C56A', ink: '#7D5612', emblem: '#E2AE4D', hero: '#2B2112' },
  role: 'Infraestrutura e política',
  pitch: 'O Ducado Subterrâneo cava túneis, ergue cidadelas e mercados e compra ministros com cartas reveladas. É uma facção de crescimento silencioso: parece lenta até o Parlamento começar a render pontos e ações em cascata.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'Muitas peças e decisões: túneis, construção, ministros e o Preço da Derrota, que pune cada construção perdida.' },
  winBrief: 'Construa cidadelas e mercados, influencie ministros com cartas reveladas e pontue com o Parlamento e com a trilha de influência. Tudo começa na Toca e nos três túneis.',
  quick: [
    { icon: 'castle', label: 'Toca', value: 'Clareira sem naipe adjacente a todo túnel: só peças do Ducado e sempre governada por você' },
    { icon: 'route', label: 'Túneis', value: '3 túneis; com todos no mapa, pode remover um antes de cavar outro' },
    { icon: 'trophy', label: 'Como pontua', value: 'Influenciar ministros, ações de ministros (Barão, Conde, Duquesa, Banqueiro) e construções removidas' },
    { icon: 'layers', label: 'No Dia', value: 'Até 2 ações básicas (Construir, Recrutar, Mover, Batalhar, Escavar), depois Parlamento e 1 Influenciar' },
    { icon: 'users', label: 'Ministros', value: '9 ministros em 3 níveis (comum, nobre, lorde); 3 coroas por nível' },
    { icon: 'triangle-alert', label: 'Preço da Derrota', value: 'Construção removida? Perde o ministro de maior nível, a coroa dele sai do jogo e descarta 1 carta aleatória' }
  ],
  summary: [
    'O Ducado joga em duas camadas. Embaixo, a Toca: uma clareira sem naipe, adjacente a todo túnel, onde só peças do Ducado podem ficar e que você sempre governa. Em cima, os túneis, as cidadelas e os mercados que você espalha pelas clareias. Todo Amanhecer você coloca 1 guerreiro na Toca, mais 1 por ícone de guerreiro descoberto na sua trilha de cidadelas — até 6 no total.',
    'No Dia você tem até 2 ações básicas: Construir (revele uma carta para pôr uma cidadela ou mercado numa clareia que você governa), Recrutar (1 guerreiro na Toca), Mover, Batalhar ou Escavar (gaste uma carta para pôr um túnel numa clareia sem túnel e mova até 4 guerreiros da Toca para lá). Depois vem o Parlamento, em que cada ministro influenciado trabalha uma vez, e por fim você pode Influenciar um novo ministro.',
    'Influenciar é o coração da facção: escolha um ministro não influenciado cujo nível você tenha coroa disponível, revele 2 (comum), 3 (nobre) ou 4 (lorde) cartas — uma por clareia diferente do naipe correspondente onde você tenha qualquer peça, e o túnel conta — e coloque o ministro com a coroa, pontuando na hora. Cada nível tem 3 coroas: quando elas acabam, aquele nível fecha.',
    'O Preço da Derrota é cruel: sempre que uma construção sua é removida, você descarta uma carta aleatória, devolve o ministro influenciado de maior nível (lorde, depois nobre, depois comum) e remove a coroa dele do jogo para sempre. Por isso, proteger cidadelas e mercados vale mais do que parece. No Anoitecer você descarta os pássaros revelados, devolve as demais cartas reveladas, cria usando cidadelas e mercados, compra 1 carta + 1 por bônus descoberto e descarta até ficar com 5.'
  ],
  win: {
    intro: 'O Ducado cresce de baixo para cima: primeiro a Toca e os túneis, depois as construções e por fim o gabinete de ministros.',
    phases: [
      { icon: 'route', title: '1. Cavar e construir (0–8 PV)', text: 'Posicione os túneis em clareias de 2 espaços e centrais, construa a primeira cidadela e o primeiro mercado e comece a influenciar os ministros mais baratos, que custam só 2 cartas.' },
      { icon: 'landmark', title: '2. Montar o gabinete (8–20 PV)', text: 'Com 2–3 ministros influenciados, o Parlamento rende ações e pontos todo turno. Priorize Banqueiro (PV por cartas do mesmo naipe), Brigadeiro (2 movimentos ou 2 batalhas) e Prefeito (repete a ação de um ministro). Continue construindo para desbloquear mais recrutas e compras.' },
      { icon: 'crown', title: '3. Colher impostos (20–30 PV)', text: 'Com Barão (1 PV por mercado), Conde (1 PV por cidadela) e Duquesa (2 PV com os 3 túneis no mapa) influenciados, cada turno rende muitos pontos. Proteja as construções para não pagar o Preço da Derrota e feche os 30 PV.' }
    ],
    signals: [
      'Você tem 3+ ministros influenciados e o Parlamento rende pontos ou ações todo turno.',
      'Os 3 túneis estão no mapa e suas construções têm guerreiros de guarda.',
      'Seus mercados e cidadelas estão em clareias que você governa com folga.',
      'Você já passou dos 20 PV e ainda tem coroas e ministros de alto nível para influenciar.'
    ]
  },
  map: {
    intro: 'O Ducado cresce a partir da Toca: cada túnel é uma porta de saída para até 4 guerreiros.',
    points: [
      { icon: 'route', title: 'Onde cavar túneis', text: 'Prefira clareias de 2 espaços, centrais e fáceis de defender. Evite clareias de canto com muitos inimigos e a clareira da Torre.' },
      { icon: 'castle', title: 'A Toca é o quartel', text: 'Recrutar e Escavar põem guerreiros na Toca; Escavar move até 4 para a clareia do túnel novo. Mantenha a Toca cheia antes de escavar.' },
      { icon: 'shield', title: 'Construções protegidas', text: 'Cidadelas e mercados ficam em clareias que você governa. Deixe 1–2 guerreiros de guarda: cada construção perdida aciona o Preço da Derrota.' },
      { icon: 'eye', title: 'Clareias para Influenciar', text: 'Você precisa de peças do Ducado em clareias de naipes diferentes. Um túnel já conta como peça — espalhe túneis para ter naipes variados e influenciar ministros mais caros.' }
    ]
  },
  tips: [
    'Cave os 3 túneis cedo em clareias de naipes diferentes: eles servem de base para construir e para Influenciar.',
    'Use o Brigadeiro e o Prefeito para multiplicar ações: são os ministros que mais mudam o turno.',
    'O Banqueiro transforma cartas repetidas do mesmo naipe em PV — não descarte cartas do mesmo naipe sem pensar.',
    'Barão da Terra, Conde da Pedra e Duquesa da Lama rendem pontos todo Parlamento: priorize-os quando puder.',
    'Cidadelas dão mais recrutas no Amanhecer; mercados dão mais compras e habilitam o Barão. Equilibre as duas.',
    'Cada construção perdida custa caro: mantenha guarda e não construa em clareias que você não consegue defender.',
    'Pássaros revelados no Dia vão para o descarte: evite revelá-los se não for usá-los para construir.',
    'Planeje quais coroas gastar: cada nível tem só 3, e a coroa do ministro perdido sai do jogo para sempre.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Coloque 1 guerreiro na Toca, mais 1 por ícone de guerreiro descoberto na sua trilha de cidadelas (máximo de 6 no total).'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Montar: até 2 ações básicas, em qualquer ordem — Construir (revele uma carta para pôr cidadela ou mercado numa clareia correspondente que você governa); Recrutar (1 guerreiro na Toca); Mover; Batalhar; Escavar (gaste uma carta para pôr um túnel numa clareia sem túnel e mova até 4 guerreiros da Toca para lá; se os 3 túneis já estiverem no mapa, pode remover um antes).',
      'Parlamento: use a ação de cada ministro influenciado uma vez, em qualquer ordem.',
      'Influenciar (1× por turno): escolha um ministro não influenciado com coroa disponível do nível; revele 2 (comum), 3 (nobre) ou 4 (lorde) cartas, 1 por clareia diferente do naipe com peça sua (túnel conta); coloque o ministro e a coroa; pontue.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Descarte os pássaros revelados e devolva as demais cartas reveladas para a mão.',
      'Criar: ative cidadelas e/ou mercados para fabricar cartas.',
      'Compre 1 carta, mais 1 por bônus de compra descoberto (cada mercado dá +1); descarte até ficar com 5.'
    ] }
  ],
  mistakes: [
    { title: 'Construir sem guarda', text: 'Cada construção removida aciona o Preço da Derrota: ministro de maior nível devolvido, coroa fora do jogo e carta aleatória descartada.' },
    { title: 'Revelar pássaros sem necessidade', text: 'Pássaros revelados não voltam para a mão no Anoitecer — vão para o descarte.' },
    { title: 'Gastar coroas sem plano', text: 'Cada nível tem 3 coroas. Se um ministro influenciado é perdido, a coroa dele não volta, então pense duas vezes antes de construir em clareia exposta.' },
    { title: 'Ignorar o Banqueiro', text: 'Cartas repetidas do mesmo naipe viram PV com o Banqueiro. Guarde-as e use o Parlamento para converter.' },
    { title: 'Cavar longe da Toca', text: 'Os túneis só ajudam se você conseguir abastecê-los pelo Escavar. Não abra frentes que a Toca não alcança.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Eles têm muitos guerreiros e adoram atacar construções — e cada construção sua removida aciona o Preço da Derrota. Proteja cidadelas e mercados, e use o Brigadeiro para reagir rápido.' },
    { vs: 'rapinas', risk: 'medio', text: 'As Rapinas crescem em ninhos e atacam em várias frentes. Seus túneis e construções são alvos, mas cada ataque delas também gasta recursos. Fique de olho no Decreto: forçá-las ao Tumulto é uma boa forma de respirar.' },
    { vs: 'alianca', risk: 'medio', text: 'A Revolta remove todas as suas peças de uma clareia simpática, inclusive construções — um desastre com o Preço da Derrota. Não deixe a Aliança espalhar simpatia nas clareias das suas cidadelas e mercados.' },
    { vs: 'malandro', risk: 'baixo', text: 'O peão dele não mexe com seus planos diretamente, mas a besta pode remover suas construções e acionar o Preço da Derrota. Se ele ficar agressivo, uma batalha no lugar certo resolve.' },
    { vs: 'ribeirinhos', risk: 'baixo', text: 'Eles ocupam clareias e vendem serviços, mas não têm interesse nas suas construções. Cuidado com Mercenários vendidos aos seus inimigos: eles podem virar uma clareia contra você.' },
    { vs: 'lagartos', risk: 'medio', text: 'A Santificação troca uma construção sua por um jardim — Preço da Derrota na certa. E os Peregrinos disputam o controle das clareias. Ataque jardins antes que eles dominem suas clareias de construção.' }
  ],
  extras: {
    title: 'Os 9 ministros',
    icon: 'landmark',
    intro: 'Cada ministro influenciado trabalha uma vez por Dia no Parlamento. São 9 ministros em três níveis — comum, nobre e lorde —, e influenciar custa 2, 3 ou 4 cartas reveladas, respectivamente.',
    items: [
      { name: 'Capataz', badge: 'Ação', icon: 'scroll-text', text: 'Revele qualquer carta para colocar uma cidadela ou mercado em qualquer clareia que você governa (não precisa ser do naipe da carta).' },
      { name: 'Capitão', badge: 'Ação', icon: 'swords', text: 'Inicie 1 batalha.' },
      { name: 'Marechal', badge: 'Ação', icon: 'route', text: 'Realize 1 movimento.' },
      { name: 'Banqueiro', badge: 'Pontos', icon: 'coins', text: 'Gaste qualquer quantidade de cartas do mesmo naipe para ganhar 1 PV por carta.' },
      { name: 'Prefeito', badge: 'Ação', icon: 'landmark', text: 'Realize a ação de qualquer ministro nobre ou comum influenciado.' },
      { name: 'Brigadeiro', badge: 'Ação', icon: 'footprints', text: 'Realize até 2 movimentos ou inicie até 2 batalhas.' },
      { name: 'Duquesa da Lama', badge: 'Pontos', icon: 'mountain', text: 'Receba 2 PV se os 3 túneis estiverem no mapa.' },
      { name: 'Barão da Terra', badge: 'Pontos', icon: 'package', text: 'Receba 1 PV por cada mercado no mapa.' },
      { name: 'Conde da Pedra', badge: 'Pontos', icon: 'castle', text: 'Receba 1 PV por cada cidadela no mapa.' }
    ],
    note: 'Ministro perdido pelo Preço da Derrota volta para o baralho de não influenciados, mas a coroa dele sai do jogo permanentemente.'
  },
  next: 'marqueses'
});
