// Aliança da Floresta (a Rebelião) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'alianca',
  name: 'Aliança da Floresta',
  alias: 'a Rebelião',
  box: 'base',
  emblem: 'plant-seed',
  color: { base: '#B4D889', ink: '#3D6A2A', emblem: '#98C46B', hero: '#14261A' },
  role: 'Revolta e guerrilha',
  pitch: 'A Aliança não invade: ela desperta. Espalha simpatia, transforma apoiadores em revoltas e usa a própria floresta como exército. Joga com pouco material e muita paciência — e pune cada passo em falso dos opressores.',
  complexity: { level: 3, label: 'Média', note: 'Poucas peças, muitas decisões: quando gastar apoiadores, quando revoltar e quando organizar.' },
  winBrief: 'Espalhe simpatia e faça revoltas para colocar bases no mapa. Simpatia rende pontos na trilha, revoltas rendem pontos por peça removida e cada base abre novas operações.',
  quick: [
    { icon: 'trophy', label: 'Como pontua', value: 'Simpatia (trilha), Revolta (1 PV por construção/marcador removido) e Organizar' },
    { icon: 'layers', label: 'No Dia', value: 'Criar, Mobilizar, Treinar e distribuir simpatia — sem limite de ações' },
    { icon: 'users', label: 'Oficiais', value: 'Cada oficial = 1 operação no Anoitecer (Mover, Batalhar, Recrutar ou Organizar)' },
    { icon: 'shield', label: 'Guerrilha', value: 'Defendendo, a Aliança causa o dano do dado MAIOR e o atacante do menor' },
    { icon: 'swap-bag', label: 'Ultraje', value: 'Quem remove simpatia ou move guerreiros para clareira simpática paga carta do naipe' },
    { icon: 'scroll', label: 'Apoiadores', value: 'Ilimitados com base no mapa; sem base, no máximo 5' }
  ],
  summary: [
    'A Aliança começa sem nenhuma peça no mapa: só três bases no tabuleiro e três apoiadores. Tudo o que ela faz nasce da simpatia — e a simpatia nasce dos apoiadores. No Amanhecer você gasta apoiadores para distribuir simpatia ou para incitar revoltas; no Dia, usa cartas da mão para criar itens, mobilizar mais apoiadores, treinar oficiais e continuar espalhando simpatia.',
    'Distribuir simpatia coloca um marcador numa clareira neutra adjacente a uma clareira simpática e rende os PVs mostrados na trilha de simpatia — que ficam melhores a cada marcador colocado. Há duas pegadinhas: a clareira da Torre da Guarda não pode receber simpatia, e a Lei Marcial encarece a operação em 1 apoiador sempre que a clareira tem 3+ guerreiros de um mesmo oponente.',
    'A Revolta é o golpe: numa clareira simpática de um naipe em que você ainda tem base no tabuleiro, gaste 2 apoiadores do naipe, remova todas as peças inimigas dali (1 PV por construção ou marcador), coloque a base, posicione 1 guerreiro por clareira simpática daquele naipe (incluindo a da revolta) e 1 oficial. Cada base no mapa libera uma base de operações e permite treinar mais oficiais.',
    'No Anoitecer, cada oficial vale uma operação: Mover, Batalhar, Recrutar (1 guerreiro em cada clareira com base) ou Organizar (trocar 1 guerreiro por 1 simpatia numa clareira neutra, pontuando). Defendendo, a Guerrilha inverte os dados a seu favor. E quem remove sua simpatia ou move guerreiros para uma clareira simpática paga o Ultraje: entrega uma carta do naipe para seus apoiadores — ou mostra a mão e você compra uma.'
  ],
  win: {
    intro: 'A Aliança começa devagar e cresce em ondas: primeiro simpatia, depois bases, depois um exército de oficiais.',
    phases: [
      { icon: 'plant-seed', title: '1. Semear (0–8 PV)', text: 'Espalhe simpatia em clareiras baratas (as primeiras da trilha custam pouco) e mobilize apoiadores todo turno. Mire uma clareira de canto ou de 2 espaços para a primeira revolta: remova peças inimigas e ganhe pontos de graça.' },
      { icon: 'trees', title: '2. Enraizar (8–20 PV)', text: 'Com 1–2 bases no mapa, treine oficiais todo turno e use Organizar para pontuar e ocupar clareias. Revolte quando a clareira tiver construções para remover ou quando a base extra abrir mais operações. Lembre: o Ultraje enche seus apoiadores.' },
      { icon: 'flag', title: '3. Rebelar (20–30 PV)', text: 'Com 3 bases e oficiais suficientes, cada turno rende uma simpatia nova (ou uma revolta) e várias operações. Distribua simpatia em clareias de alto custo só se estiver protegido; muitas vezes é melhor Organizar e deixar a mesa pagar Ultraje para você.' }
    ],
    signals: [
      'Você tem 2+ bases no mapa e pelo menos 2 oficiais prontos para o Anoitecer.',
      'Há 3+ marcadores de simpatia no mapa, de preferência em naipes diferentes.',
      'Seus oponentes evitam mover guerreiros para as suas clareias simpáticas.',
      'Você consegue fazer uma revolta e ainda terminar o turno com apoiadores para o próximo.'
    ]
  },
  map: {
    intro: 'A Aliança joga no mapa inteiro, mas começa pequena: escolha bem onde fincar a primeira simpatia e a primeira base.',
    points: [
      { icon: 'map-pin', title: 'Onde começar', text: 'A primeira simpatia pode ir em qualquer clareira (se não houver nenhuma no mapa). Prefira clareias com poucos guerreiros inimigos e perto de outras clareias baratas.' },
      { icon: 'castle', title: 'Clareira da Torre', text: 'A clareira com a Torre da Guarda nunca pode receber simpatia. Não conte com ela para revolta nem para simpatia.' },
      { icon: 'trees', title: 'Cantos e clareias de 2 espaços', text: 'São ótimas para bases: mais fáceis de defender com a Guerrilha e menos expostas a ataques vindos de vários lados.' },
      { icon: 'shield', title: 'Lei Marcial (3+ guerreiros)', text: 'Clareias com 3+ guerreiros de um mesmo oponente custam 1 apoiador extra. Às vezes vale a pena esperar o exército sair ou atacar antes de espalhar simpatia ali.' },
      { icon: 'heart-handshake', title: 'Ameaça às bases', text: 'Se uma base é removida, você descarta todos os apoiadores daquele naipe (incluindo pássaros) e perde metade dos oficiais, arredondado para cima. Proteja suas bases.' }
    ]
  },
  tips: [
    'Mobilize apoiadores todos os turnos em que puder: apoiador é o combustível de tudo.',
    'Pássaros são curingas: use-os para completar o custo de simpatia ou de revolta quando faltar o naipe.',
    'A simpatia em clareia com 3+ guerreiros de um oponente custa +1: às vezes é melhor começar por outro lugar.',
    'Revolte em clareias com construções ou marcadores: além da base, você ganha 1 PV por peça removida.',
    'Treine oficiais cedo: sem oficiais você não tem operações no Anoitecer.',
    'Organizar é a operação mais confiável: pontua, espalha simpatia e não depende de dados.',
    'Lembre do Ultraje: cada vez que alguém mexe na sua simpatia, você ganha apoiador (ou compra carta).',
    'Se for perder uma base, gaste antes os apoiadores daquele naipe e os oficiais que puder.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Revolta (quantas quiser): numa clareira simpática de um naipe com base disponível, gaste 2 apoiadores do naipe; remova todas as peças inimigas dali; coloque a base, 1 guerreiro por clareira simpática daquele naipe e 1 oficial.',
      'Distribua Simpatia (quantas quiser): escolha clareira neutra adjacente a uma simpática (ou qualquer uma, se não houver nenhuma); gaste apoiadores do naipe conforme a trilha, +1 se houver 3+ guerreiros de um oponente (Lei Marcial); coloque o marcador e pontue.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Criar: ative marcadores de simpatia para fabricar cartas da mão.',
      'Mobilizar: adicione 1 carta da mão ao baralho de apoiadores.',
      'Treinar: gaste 1 carta do naipe de uma base no mapa para colocar 1 oficial.',
      'Você pode fazer essas ações em qualquer ordem e quantas vezes quiser, desde que pague os custos.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Operações militares: até 1 por oficial — Mover, Batalhar, Recrutar (1 guerreiro em cada clareira com base) ou Organizar (remova 1 guerreiro de clareira neutra e coloque 1 simpatia ali, pontuando).',
      'Compre 1 carta, mais 1 por bônus de compra descoberto.',
      'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.'
    ] }
  ],
  mistakes: [
    { title: 'Revoltar cedo demais', text: 'Gastar 2 apoiadores numa revolta sem construções por perto rende poucos pontos e ainda deixa a base exposta. Espere uma clareira com construções ou marcadores.' },
    { title: 'Esquecer os oficiais', text: 'Sem oficiais, você não move nem batalha no Anoitecer. Treinar é tão importante quanto espalhar simpatia.' },
    { title: 'Empilhar simpatia num naipe só', text: 'Se uma base cai, você perde todos os apoiadores daquele naipe. Espalhe simpatia por naipes diferentes.' },
    { title: 'Contar com a clareira da Torre', text: 'A clareira com a Torre da Guarda não pode receber simpatia. Planeje suas rotas sem ela.' },
    { title: 'Subestimar a Lei Marcial', text: 'Clareias com 3+ guerreiros de um oponente custam +1 apoiador. Deixe-as para quando o exército passar.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'É o seu alvo preferido: muitas clareias com 3+ guerreiros (a Lei Marcial encarece, mas rendem Ultraje) e construções para a Revolta remover. Revolte em clareias com serrarias e recrutadores e pressione as bordas do império deles, já que a clareira da Torre é intocável.' },
    { vs: 'rapinas', risk: 'medio', text: 'As Rapinas precisam de ninhos e clareias governadas, então sua simpatia atrapalha o Decreto delas. Cuidado com ataques coordenados às bases: sem base você perde apoiadores e oficiais.' },
    { vs: 'malandro', risk: 'baixo', text: 'O peão dele não dispara Ultraje ao se mover e ele não governa clareias. O risco é ele atacar sua simpatia ou suas bases com a besta — e a simpatia removida por ele também gera Ultraje.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Os Mercenários deles contam como guerreiros do comprador nas clareias simpáticas, o que pode ativar a Lei Marcial. Entrepostos em clareias com sua simpatia também são alvos fáceis para Revolta.' },
    { vs: 'lagartos', risk: 'medio', text: 'Os Peregrinos governam clareias com jardim, atrapalhando seu controle. As conspirações podem trocar seus guerreiros, e a Santificação troca sua base por um jardim — cuidado com bases isoladas.' },
    { vs: 'toupeiras', risk: 'medio', text: 'As tocas são intocáveis, mas as construções do Ducado fora delas são alvos de Revolta. Fique de olho no Parlamento: quanto mais ministros influenciados, mais rápido o Ducado pontua.' }
  ],
  extras: null,
  next: 'malandro'
});
