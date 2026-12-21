// Dinastia das Rapinas (as Águias) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'rapinas',
  name: 'Dinastia das Rapinas',
  alias: 'as Águias',
  box: 'base',
  emblem: 'eagle',
  color: { base: '#8FC4F2', ink: '#2A5F91', emblem: '#78B3E8', hero: '#122334' },
  role: 'Decreto e domínio',
  pitch: 'As Rapinas querem restaurar o antigo império dos pássaros: espalham ninhos, pontuam por eles todo Anoitecer e governam clareiras mesmo empatadas. O preço é o Decreto — uma lista de ações obrigatórias que cresce a cada turno e cobra caro de quem promete demais.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'Fácil de entender, traiçoeira de planejar: o Decreto precisa ser sempre cumprido por inteiro.' },
  winBrief: 'Pontue todo Anoitecer pelo espaço mais à direita descoberto na trilha de ninhos. Cada ninho novo acelera a renda — e cada carta no Decreto aumenta o risco de Tumulto.',
  quick: [
    { icon: 'scroll-text', label: 'Decreto', value: 'Amanhecer: adicione 1 ou 2 cartas (no máx. 1 pássaro)' },
    { icon: 'trophy', label: 'Como pontua', value: 'Todo Anoitecer, pelo espaço mais à direita descoberto da trilha de ninhos' },
    { icon: 'crown', label: 'Líder', value: 'Define onde ficam os 2 vizires e o bônus passivo da vez' },
    { icon: 'castle', label: 'Ninhos', value: 'Só 1 por clareira, em clareira que você governa; Recrutar e Construir exigem ninho' },
    { icon: 'users', label: 'Recrutar', value: '1 guerreiro por carta, em clareira do naipe com ninho (2 com o Carismático)' },
    { icon: 'triangle-alert', label: 'Tumulto', value: 'Falhou uma ação? Perde 1 PV por pássaro no Decreto, descarta o Decreto e troca de líder' }
  ],
  summary: [
    'As Rapinas são uma facção de presença: cada ninho no mapa aumenta o que você recebe no Anoitecer, e a trilha de ninhos é um termômetro — quanto mais à direita o espaço descoberto, maior a renda. Governar clareiras é fácil para você, porque os Lordes da Floresta vencem empates de presença (desde que você tenha pelo menos uma peça na clareira).',
    'O problema é o Decreto. Todo Amanhecer você adiciona 1 ou 2 cartas da mão ao Decreto (só uma pode ser pássaro) e, no Dia, precisa resolver todas elas coluna por coluna, da esquerda para a direita: Recrutar, Mover, Batalhar e Construir. Se não conseguir resolver qualquer ação por inteiro, cai em Tumulto.',
    'No Tumulto você perde 1 PV por carta de pássaro no Decreto, descarta todas menos os dois vizires, vira o líder atual para baixo e escolhe outro entre os que estão com a face para cima. O líder define em que colunas os vizires começam e dá um bônus passivo — e o Decreto é montado em cima disso.',
    'Sua economia de cartas é simples: compre no Anoitecer e gaste no Amanhecer. O segredo é escolher cartas cujo naipe você consegue cumprir com folga, especialmente na coluna Mover, que é a mais segura. E lembre-se: as Rapinas têm Desprezo pelo Comércio, então cada item fabricado vale só 1 PV (o Construtor ignora isso).'
  ],
  win: {
    intro: 'As Rapinas crescem em degraus: cada ninho aumenta a renda do Anoitecer, mas também o tamanho do Decreto.',
    phases: [
      { icon: 'plant-seed', title: '1. Estabelecer (0–8 PV)', text: 'Escolha um líder que combine com sua mão, use os vizires para ações garantidas e foque em erguer o 2º e o 3º ninho. Mover e Batalhar são as colunas mais fáceis de cumprir; evite empilhar Recrutar ou Construir cedo.' },
      { icon: 'castle', title: '2. Consolidar (8–20 PV)', text: 'Com 3–4 ninhos no mapa a renda cresce rápido. Mantenha guerreiros suficientes nas clareias dos naipes que você tem na mão. Use o líder a seu favor: Carismático enche o mapa, Comandante vence batalhas, Déspota lucra atacando construções.' },
      { icon: 'crown', title: '3. Decolar (20–30 PV)', text: 'Continue colocando 1–2 cartas por turno, mas sem ganância: se um naipe está fraco na sua mão, não prometa uma ação que não consegue pagar. Às vezes vale a pena cair em Tumulto de propósito — desde que seja depois de um Anoitecer lucrativo.' }
    ],
    signals: [
      'Você resolve o Decreto inteiro com folga e ainda sobram cartas na mão.',
      'Tem 3+ ninhos no mapa e pelo menos 1 guerreiro nas clareias dos naipes que usa no Decreto.',
      'Seu líder atual combina com as cartas que você tem na mão.',
      'Você já passou dos 20 PV sem precisar do "Um Novo Ninho" para voltar ao mapa.'
    ]
  },
  map: {
    intro: 'O mapa das Rapinas é uma teia de ninhos: cada ninho é um ponto de renda e uma base de operações.',
    points: [
      { icon: 'castle', title: 'Onde erguer ninhos', text: 'Clareiras que você já governa, de preferência com 2+ espaços e perto de outras clareiras dos naipes que você costuma ter na mão.' },
      { icon: 'route', title: 'Clareiras por naipe', text: 'O Decreto cobra ações em clareiras do naipe da carta. Tenha presença em clareias de todos os naipes que costumam aparecer na sua mão.' },
      { icon: 'crossed-swords', title: 'Clareiras de combate', text: 'Um ninho em clareira disputada é forte, mas precisa de guerreiros. Batalhar é uma das colunas mais fáceis de cumprir — desde que você tenha com quem lutar.' },
      { icon: 'triangle-alert', title: 'Sem ninhos, sem renda', text: 'Se todos os seus ninhos saírem do mapa, o Amanhecer devolve 1 ninho e 3 guerreiros na clareira com menos guerreiros. Evite chegar a esse ponto.' }
    ]
  },
  tips: [
    'Só coloque no Decreto ações que você consegue cumprir por inteiro — meia ação é Tumulto.',
    'A coluna Mover é a mais segura: quase sempre dá para mover pelo menos 1 guerreiro.',
    'Não empilhe cartas na mesma coluna sem necessidade: cada coluna é resolvida inteira.',
    'Pássaro no Decreto serve como qualquer naipe, mas custa 1 PV no Tumulto — e só 1 pássaro pode entrar por Amanhecer.',
    'Use os vizires a seu favor: são ações garantidas nas colunas em que começam.',
    'Recrute com frequência: exército é o que permite cumprir Batalhar e Mover sem susto.',
    'Troque de líder de propósito às vezes: o bônus certo para a mão certa vale mais que um líder "perfeito".',
    'Se for cair em Tumulto, que seja depois de um Anoitecer lucrativo — e nunca com pássaros demais no Decreto.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Ordens Emergenciais: se não tiver nenhuma carta na mão, compre 1.',
      'Adicione 1 ou 2 cartas da mão ao Decreto, em qualquer coluna — no máximo 1 pode ser de pássaro.',
      'Um Novo Ninho: se não tiver nenhum ninho no mapa, coloque 1 ninho e 3 guerreiros numa clareira com poucos guerreiros.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Primeiro, você pode fabricar cartas usando ninhos.',
      'Depois, resolva o Decreto da coluna esquerda para a direita; em cada coluna, resolva todas as cartas na ordem que quiser.',
      'Para cada carta, faça a ação da coluna numa clareira do naipe da carta: Recrutar (1 guerreiro em clareira com ninho), Mover (mova pelo menos 1 guerreiro), Batalhar (inicie uma batalha), Construir (coloque 1 ninho em clareira que você governa e sem ninho).',
      'Se não puder realizar completamente uma ação, caia em Tumulto imediatamente.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Receba PVs pelo espaço mais à direita descoberto da trilha de ninhos.',
      'Compre 1 carta, mais 1 por bônus de compra descoberto.',
      'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.'
    ] }
  ],
  mistakes: [
    { title: 'Prometer demais no Decreto', text: 'Adicionar 2 cartas todo turno é tentador, mas cada carta é uma obrigação. Com pouca presença, 1 carta bem escolhida vale mais que 2 que podem falhar.' },
    { title: 'Ignorar o naipe das clareias', text: 'O Decreto só funciona em clareias do naipe certo. Se você não tem presença em clareias de um naipe, não use cartas dele.' },
    { title: 'Esquecer o bônus do líder', text: 'O líder não é só onde ficam os vizires: Carismático recruta 2, Comandante causa +1 dano atacando, Déspota ganha +1 PV ao remover construções ou marcadores em batalha, e Construtor ignora o Desprezo pelo Comércio.' },
    { title: 'Deixar todos os ninhos expostos', text: 'Sem ninhos você não pontua e ainda depende do "Um Novo Ninho". Mantenha pelo menos 1 guerreiro de guarda nos ninhos mais valiosos.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Os Marqueses têm muitos guerreiros e atacam seus ninhos em várias frentes. Como eles vencem empates por causa das construções, você precisa de superioridade real. Atacar construções também rende pontos extras com o Déspota e atrasa o motor de madeira deles.' },
    { vs: 'alianca', risk: 'alto', text: 'A simpatia da Aliança atrapalha seu controle e as Revoltas podem derrubar ninhos inteiros. Ataque bases em clareias onde você já tem ninhos e guerreiros, e não deixe a Aliança espalhar simpatia nos naipes que você usa no Decreto.' },
    { vs: 'malandro', risk: 'baixo', text: 'Ele não disputa clareias com você, então raramente é um problema direto. Cuidado só com ataques a ninhos isolados: um ninho removido é renda perdida.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Os entrepostos deles ocupam espaços e os Mercenários podem virar guerreiros extras contra você. Se os rios estiverem cheios de Fundos, ataque entrepostos em clareias que você governa.' },
    { vs: 'lagartos', risk: 'medio', text: 'Os Peregrinos governam clareias com jardim mesmo contra seus Lordes, e a Santificação transforma suas construções em jardins. Ataque jardins em clareias onde você tem vantagem numérica.' },
    { vs: 'toupeiras', risk: 'medio', text: 'As tocas do Ducado são intocáveis e as cidadelas podem aparecer rápido. O risco é ver o Ducado disparar enquanto você gasta turnos cumprindo o Decreto. Pressione cedo as construções dele em clareias que você governa.' }
  ],
  extras: null,
  next: 'alianca'
});
