// Marqueses (os Gatos) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'marqueses',
  name: 'Marqueses',
  alias: 'os Gatos',
  box: 'base',
  emblem: 'cat',
  color: { base: '#F09A4B', ink: '#9A4A12', emblem: '#E7893C', hero: '#2B1B12' },
  role: 'Indústria e expansão',
  pitch: 'Os Marqueses transformam a floresta numa máquina de guerra: madeira vira construção, construção vira ponto e exército. É a facção mais direta do jogo — e a que mais rápido aprende a se defender de todo mundo.',
  complexity: { level: 2, label: 'Fácil de aprender', note: 'Regras simples; o desafio é administrar a madeira e não se esticar no mapa.' },
  winBrief: 'Construa sem parar: cada serraria, oficina ou recrutador vale mais pontos do que o anterior do mesmo tipo. Chegue aos 30 PV antes que a floresta se organize contra você.',
  quick: [
    { icon: 'layers', label: 'Ações no Dia', value: '3 ações + 1 por pássaro gasto, após as 3' },
    { icon: 'trophy', label: 'Como pontua', value: 'Erguendo construções — quanto mais do mesmo tipo, mais valem' },
    { icon: 'wood-pile', label: 'Motor', value: 'Serrarias dão madeira no Amanhecer; a madeira paga construções' },
    { icon: 'users', label: 'Recrutar', value: '1 guerreiro em cada recrutador (1× por turno)' },
    { icon: 'castle', label: 'Torre da Guarda', value: 'Só Marqueses posicionam ali; abriga os Hospitais de Batalha' },
    { icon: 'scroll', label: 'Mão e compras', value: 'Compra só no Anoitecer; limite de 5 cartas' }
  ],
  summary: [
    'Você começa com a Torre da Guarda num canto do mapa, um guerreiro em quase todas as clareiras e três construções já no tabuleiro. A partir daí a lógica é uma só: produzir madeira, erguer mais construções e pontuar. Cada construção nova rende mais PV do que a anterior do mesmo tipo, então repetir o mesmo prédio é ótimo — desde que a madeira chegue até ele.',
    'A madeira sai das serrarias no Amanhecer e só pode ser gasta em clareiras que você governa, vinda da própria clareira ou de outras clareiras governadas ligadas a ela. Por isso seu mapa ideal é um bloco contínuo de clareiras suas: quanto mais conectado e mais perto da Torre, mais fácil erguer.',
    'Você também é a facção com mais guerreiros no começo, e Recrutar coloca um guerreiro em cada recrutador de uma vez. Esse exército serve para duas coisas: proteger as construções e atrapalhar quem tenta crescer — especialmente a Aliança da Floresta, que se alimenta do caos.',
    'A Torre da Guarda é o seu porto seguro. Ninguém mais pode posicionar peças naquela clareira (podem entrar movendo), e os Hospitais de Batalha deixam você gastar uma carta do naipe da clareira para devolver para a Torre todos os seus guerreiros que seriam removidos dali. É o que transforma uma derrota feia numa segunda chance.'
  ],
  win: {
    intro: 'Nem todo mundo joga só pelos pontos — então pense em três fases.',
    phases: [
      { icon: 'plant-seed', title: '1. Arranque (0–8 PV)', text: 'Abra com serraria, Hora Extra e recrutador. Faça o primeiro Recrutamento completo e cresça para 2 recrutadores o quanto antes: duas compras por turno mudam o jogo.' },
      { icon: 'castle', title: '2. Expanda (8–20 PV)', text: 'Mantenha um bloco de clareiras conectadas e governadas. Serrarias perto da Torre, oficinas para fabricar itens e construções de alto valor em clareiras de 2+ espaços. Não abra frentes longe demais.' },
      { icon: 'crown', title: '3. Feche o jogo (20–30 PV)', text: 'Com o motor rodando, cada turno rende uma construção nova. Proteja as clareiras que pontuam, use os Hospitais para não perder o ritmo e corra para os 30 PV antes que a Aliança ou as Rapinas tomem a mesa.' }
    ],
    signals: [
      'Você tem 2 recrutadores e compra 2 cartas por turno sem sofrer.',
      'A madeira chega às clareiras de construção sem passar por clareias inimigas.',
      'Suas construções estão em clareiras de 2+ espaços e com pelo menos 1 guerreiro de guarda.',
      'Você já cruza os 20 PV com madeira sobrando e uma construção pronta para o próximo turno.'
    ]
  },
  map: {
    intro: 'Os Marqueses não escolhem clareiras isoladas: escolhem um bloco. O objetivo é dominar uma região contínua e bem conectada.',
    points: [
      { icon: 'castle', title: 'A clareira da Torre', text: 'Comece por ela e pelas adjacentes. A Torre é o único lugar onde só você posiciona peças e o destino dos Hospitais de Batalha — quanto mais útil ela for, melhor.' },
      { icon: 'route', title: 'Corredor de madeira', text: 'A madeira só atravessa clareias que você governa. Mantenha uma corrente de clareias suas entre as serrarias e as obras.' },
      { icon: 'tree-deciduous', title: 'Clareiras de 2 e 3 espaços', text: 'Dê prioridade a clareiras com mais espaços para construção. Uma clareira de 3 espaços bem guardada vale mais que três clareiras espalhadas.' },
      { icon: 'triangle-alert', title: 'Ruínas e bordas', text: 'Ruínas bloqueiam espaços até serem exploradas, e clareias na borda do mapa são difíceis de socorrer. Deixe-as para depois.' }
    ]
  },
  tips: [
    'Abra com serraria, Hora Extra e recrutador (o famoso S.O.R.).',
    'Faça Recrutar uma vez por turno, sempre que puder: é 1 guerreiro por recrutador.',
    'Construa o segundo recrutador cedo: duas compras por turno são o motor de cartas da facção.',
    'Use pássaro para a Hora Extra só quando a madeira extra virar construção no mesmo turno.',
    'Não gaste pássaro como ação extra se for deixar uma clareira importante desguarnecida.',
    'Guarde uma carta do naipe da clareira da Torre: ela salva todos os guerreiros removidos dali.',
    'Antes de erguer, confira se a madeira chega: o caminho inteiro precisa ser seu.',
    'Fique de olho em quem tem 2+ simpatia: a Aliança cresce onde você está ocupado.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: ['Coloque 1 marcador de madeira em cada serraria que você tem no mapa.'] },
    { name: 'Dia', icon: 'sun', items: [
      'Primeiro, você pode ativar oficinas para fabricar cartas da sua mão.',
      'Depois, realize até 3 ações, em qualquer ordem: Batalhar; Marcha (até 2 movimentos); Recrutamento (1 guerreiro em cada recrutador, só 1× por turno); Erguer (construção em clareira que você governa, pagando a madeira); Hora Extra (gaste 1 carta do naipe de uma serraria para pôr 1 madeira ali).',
      'Ações extras: depois das 3 ações, gaste 1 carta de pássaro por ação adicional.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: ['Compre 1 carta, mais 1 por bônus de compra descoberto.', 'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.'] }
  ],
  mistakes: [
    { title: 'Espalhar construções demais', text: 'Construção longe da Torre e sem madeira por perto vira alvo fácil e não completa o bloco.' },
    { title: 'Gastar pássaros por gastar', text: 'Pássaro é ação extra, mas também é carta de qualquer naipe. Sem plano de construção no turno, guarde para os Hospitais ou para uma emboscada.' },
    { title: 'Ignorar a Aliança da Floresta', text: 'Clareias suas com 3+ guerreiros ficam mais caras para a Aliança espalhar simpatia — e cada revolta tira suas construções do mapa. Cerque ou pressione cedo.' },
    { title: 'Deixar construções sem guarda', text: 'Um único guerreiro na clareira já obriga o atacante a gastar dados para tirá-lo, e ainda habilita os Hospitais. Construção sozinha é presente.' }
  ],
  matchups: [
    { vs: 'rapinas', risk: 'alto', text: 'Elas pontuam por ninhos todo Anoitecer e adoram clareiras mal guardadas. Ataque ninhos onde você tenha vantagem e tente forçá-las ao Tumulto — cada Tumulto atrasa muito as Rapinas.' },
    { vs: 'alianca', risk: 'alto', text: 'É o confronto mais perigoso: a simpatia se espalha onde você tem 3+ guerreiros, e a Revolta remove todas as suas peças da clareira. Pressione as bases, evite deixar clareiras cheias sem necessidade e não deixe a Aliança juntar 3+ simpatia do mesmo naipe.' },
    { vs: 'malandro', risk: 'baixo', text: 'Ele não governa nem bloqueia clareiras, mas pode atacar suas construções com a besta e lucrar com cada peça sua que remover. Se ficar agressivo demais, um ataque bem colocado costuma resolver.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Eles vendem serviços para a mesa inteira, inclusive para quem está atrás de você. Se puder, tome entrepostos em clareiras importantes; se não, pelo menos não deixe os rios cheios de Fundos inimigos.' },
    { vs: 'lagartos', risk: 'medio', text: 'Os jardins deles atrapalham seu controle de clareiras e as conspirações podem mover ou converter seus guerreiros. Atacar jardins rende ponto e enfraquece os Lagartos, mas cuidado com as Emboscadas.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Cidadelas e mercados ficam em clareiras que elas governam, e as tocas são intocáveis. Não deixe suas linhas de madeira passarem por clareias com muitos guerreiros do Ducado e ataque construções enquanto estão fracas.' }
  ],
  extras: null,
  next: 'rapinas'
});
