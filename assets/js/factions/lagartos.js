// Lagartos Cultistas (os Lagartos) — facção da expansão Ribeirinha.
window.ROOT_FACTIONS.push({
  id: 'lagartos',
  name: 'Lagartos Cultistas',
  alias: 'os Lagartos',
  box: 'ribeirinha',
  emblem: 'lizard',
  color: { base: '#CDA6EF', ink: '#5D3886', emblem: '#B88CE2', hero: '#22172F' },
  role: 'Rituais e fé',
  pitch: 'Os Lagartos não lutam com números: rezam. Cada carta revelada vira um ritual, os descartes de todo mundo alimentam as Almas Perdidas e os jardins fincam o domínio dos fiéis.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'O básico é simples, mas o timing é traiçoeiro: depende do descarte alheio, do Pária e de proteger jardins que sustentam compra, pontuação e governo.' },
  profile: [5, 2, 4, 3, 5],
  mantra: 'Cuide dos jardins. Direcione o Pária.',
  winBrief: 'Construa jardins, pontue com rituais e controle o Pária. Cada jardim do naipe do Pária fabrica itens no Anoitecer, e o segundo jardim de um naipe aumenta suas compras.',
  setup: {
    intro: 'Preparação Padrão dos Lagartos Cultistas (manual, 10.3). Um jardim inicial no canto, guerreiros nas clareiras vizinhas e o Pária escolhido antes de a fé se espalhar.',
    steps: [
      { title: 'Receba guerreiros', text: 'Forme um suprimento de 25 guerreiros ao seu lado.' },
      { title: 'Posicione os guerreiros e o jardim inicial', text: 'Coloque 4 guerreiros e 1 jardim do naipe impresso correspondente numa clareira de canto que não seja a inicial de outro jogador e, se possível, diagonalmente oposta a uma clareira inicial. Depois, coloque 1 guerreiro em cada clareira adjacente.' },
      { title: 'Escolha o Pária', text: 'Posicione o marcador de Pária em qualquer naipe na seção Pária do seu tabuleiro de facção.' },
      { title: 'Complete as trilhas de jardins', text: 'Posicione os 14 jardins restantes nos espaços correspondentes das trilhas de jardins, da direita para a esquerda.' }
    ],
    advanced: 'As dicas deste guia vêm de um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Os passos acima seguem a Preparação Padrão do manual.'
  },
  quick: [
    { icon: 'trophy', label: 'Como pontua', value: 'Rituais de Pontuar (trilha de jardins do naipe) e construções/marcadores inimigos removidos' },
    { icon: 'eye', label: 'Pária', value: 'Naipe mais comum nas Almas Perdidas (sem pássaros). Se repetir ou empatar, fica Odiado — conspirações custam 1 acólito a menos' },
    { icon: 'layers', label: 'Rituais no Dia', value: 'Revele cartas da mão: Construir, Recrutar, Pontuar ou Sacrificar' },
    { icon: 'shield', label: 'Peregrino', value: 'Você governa qualquer clareira com seu jardim — e isso supera os Lordes da Floresta das Rapinas' },
    { icon: 'swords', label: 'Vingança', value: 'Guerreiro seu removido DEFENDENDO vira acólito, não volta ao suprimento' }
  ],
  summary: [
    'Os Lagartos são uma economia de naipes com mecânica de vingança: cada carta que alguém gasta ou descarta vai para as Almas Perdidas, de onde sai o Pária. Seus jardins governam clareiras, podem fabricar itens e destravam rituais de pontuação.',
    'Você vence construindo jardins, pontuando com rituais do naipe certo e usando acólitos em conspirações para atrasar ou virar o controle da mesa. Se você gosta de planejar naipes, reagir ao descarte alheio e transformar ataques em vantagem, é a sua facção.'
  ],
  openings: [
    { icon: 'plant-seed', title: 'Clareira inicial e primeiro par', text: 'Comece numa clareira de 2 espaços que combine com a mão, de preferência ao lado de outra de 2 espaços de naipe útil. Mire o segundo jardim do mesmo naipe para ganhar +1 compra.' },
    { icon: 'flame', title: 'Guarde acólitos para a hora certa', text: 'Procure uma Santificação com Pária Odiado cedo para destravar a compra. Se o novo jardim for cair antes do próximo turno, guarde os acólitos.' },
    { icon: 'eye', title: 'Conte as Almas Perdidas', text: 'Acompanhe os descartes ignorando pássaros: empate ou repetição deixa o naipe atual Odiado. Tenha presença nas clareiras que podem virar Pária.' }
  ],
  beginner: {
    intro: 'Um plano simples para as primeiras partidas: construa jardins, faça rituais todos os turnos e use o Pária para pontuar mais.',
    goal: 'Você ganha PV principalmente com rituais de Pontuar (gastando cartas nas Almas Perdidas) e com peças inimigas removidas. Os jardins governam clareiras e destravam pontos cada vez maiores na trilha de cada naipe.',
    steps: [
      { icon: 'plant-seed', title: 'Firme os jardins', text: 'Coloque o primeiro jardim numa clareira boa e tente construir um segundo jardim do mesmo naipe. Com dois jardins iguais você compra mais cartas e começa a pontuar melhor.' },
      { icon: 'flame', title: 'Faça rituais todo turno', text: 'No Dia, revele cartas da mão para Construir, Recrutar ou Pontuar. Pontuar gasta a carta do naipe certo nas Almas Perdidas e rende PV; use pássaros para Sacrificar e conseguir acólitos.' },
      { icon: 'eye', title: 'Acompanhe o Pária', text: 'No Amanhecer, o naipe mais comum nas Almas Perdidas vira o Pária. Jardins desse naipe fabricam itens no Anoitecer, e com Pária Odiado as conspirações (Cruzada, Conversão e Santificação) custam 1 acólito a menos.' }
    ],
    priority: [
      'Sempre que puder, faça pelo menos um ritual de Pontuar por turno.',
      'Guarde cartas de um mesmo naipe para construir o segundo jardim e somar bônus de compra.',
      'Use Recrutar para manter 2–3 guerreiros de guarda em cada jardim importante.',
      'Junte acólitos com Sacrificar e gaste em conspirações só quando isso atrapalhar bastante um oponente.'
    ],
    vs: {
      marqueses: 'Santifique uma construção importante dos gatos — um recrutador ou uma peça na rota de madeira — e mantenha 3 guerreiros de guarda em cada jardim.',
      rapinas: 'Santifique o único ninho delas num naipe que o Decreto exige para Recrutar: sem o ninho, o Decreto pode falhar. Lembre que o seu Peregrino governa a clareira do jardim mesmo contra os Lordes da Floresta.',
      alianca: 'Santifique uma base da Aliança que você consiga segurar. E não deixe a Aliança juntar 2 apoiadores do naipe de um jardim seu: uma Revolta ali remove todas as suas peças, inclusive o jardim.',
      malandro: 'Se o Malandro estiver numa clareira do Pária, use Cruzada para atacá-lo quando ele tiver poucos itens intactos; o peão dele não pode ser convertido nem removido.',
      ribeirinhos: 'Compre só o naipe que você precisa para Pontuar e cuidado com o governo que os Mercenários dão a eles. Em troca, ataque entrepostos e guerreiros ribeirinhos mal guardados com Cruzada e Conversão.',
      toupeiras: 'Santifique uma construção do Ducado para acionar o Preço da Derrota e Converta uma toupeira isolada quando isso tirar deles uma clareira de que precisam para Influenciar.'
    }
  },
  win: {
    signals: [
      'Você tem 2+ jardins em naipes diferentes e pelo menos 2 acólitos.',
      'O Pária está Odiado num naipe em que você tem jardim — ou você já sabe qual será o próximo.',
      'Você faz pelo menos 2 rituais de Pontuar por turno em naipes diferentes.',
      'Seus jardins de pontuação têm cerca de 3 guerreiros de guarda e a mesa evita atacá-los.'
    ]
  },
  tips: [
    'Comece numa clareira de 2 espaços que combine com a mão, ao lado de outra de 2 espaços de um naipe útil.',
    'Construa um segundo jardim do mesmo naipe para ganhar +1 compra e guarde uma carta separada desse naipe se quiser Pontuar naquele turno.',
    'Conte as Almas Perdidas todo turno, ignorando pássaros: empate ou repetição deixa o naipe atual Odiado. Acompanhe os descartes para prever o próximo Pária.',
    'Procure uma Santificação com Pária Odiado cedo para destravar a compra. Se o jardim novo for cair antes do próximo turno, guarde os acólitos.',
    'Acólitos são orçamento de ameaça: Convert e Cruzada custam 2, Santificação custa 3, e o Pária Odiado reduz cada custo em 1.',
    'Use Cruzada para mover de uma clareira Pária a uma adjacente de qualquer naipe (respeitando o governo na origem ou no destino) e batalhar lá se valer a pena.',
    'Guarde jardins de pontuação com cerca de 3 guerreiros de base e some guardas contra ataques múltiplos ou dano extra.',
    'Pássaros não são curingas nos rituais, mas são ótimos para Sacrificar ou para cartas de Domínio. Troque um por uma carta de Domínio de naipe quando ela estiver disponível.',
    'Ative Domínio só se conseguir segurar a resposta da mesa: você precisa governar o que a carta exige no começo do próximo Amanhecer.',
    'Conte até 30: peças removidas no Amanhecer, um Pontuar por naipe no Dia e as criações que o Pária atual permite no Anoitecer.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Ajuste o Pária: olhe as Almas Perdidas ignorando pássaros. O naipe com a maior quantidade de cartas vira o novo Pária; se já era o Pária, vire o marcador para o lado Odiado. Se nenhum naipe tiver maioria absoluta, o marcador permanece onde está e vira para o lado Odiado, se ainda não estiver.',
      'Descarte as Almas Perdidas: descarte todas as cartas do baralho das Almas Perdidas para o monte de descarte (cartas de Domínio ficam disponíveis para serem tomadas).',
      'Conspirações (gaste acólitos, em qualquer ordem e quantidade, em clareiras do naipe do Pária): Cruzada (2) — inicie 1 batalha numa clareira Pária ou mova pelo menos 1 guerreiro de uma clareira Pária e, se quiser, batalhe no destino (o movimento segue a regra normal de governo); Conversão (2) — substitua 1 guerreiro inimigo por 1 seu; Santificação (3) — substitua 1 construção inimiga por 1 jardim do naipe correspondente. Com Pária Odiado, cada conspiração custa 1 acólito a menos.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Revele qualquer quantidade de cartas da mão e faça 1 ritual para cada carta revelada, em qualquer ordem, quantidade ou combinação. Cartas reveladas não podem ser usadas para outros propósitos durante o Dia.',
      'Construir (carta do naipe): coloque 1 jardim do naipe correspondente numa clareira que você governa e que combine com a carta revelada.',
      'Recrutar (carta do naipe): coloque 1 guerreiro numa clareira que combine com a carta revelada.',
      'Pontuar (gaste a carta revelada, colocando-a nas Almas Perdidas): receba os PVs acima do espaço de jardim vazio mais à direita da trilha do naipe correspondente — no máximo 1× por rodada, por naipe.',
      'Sacrificar (carta de pássaro): coloque 1 guerreiro do suprimento no espaço de acólitos.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Retorne todas as cartas reveladas para a mão (as usadas para Pontuar já foram gastas).',
      'Criar: ative jardins cujo naipe impresso corresponda ao naipe do Pária.',
      'Compre 1 carta, mais 1 por bônus de compra revelado; depois descarte até ficar com 5.'
    ] }
  ],
  mistakes: [
    { title: 'Deixar jardins sem guarda', text: 'Com 1 guerreiro, qualquer ataque tira seu jardim e ainda força um descarte aleatório. Use cerca de 3 guerreiros como base e some guardas contra ataques múltiplos.' },
    { title: 'Ignorar as Almas Perdidas', text: 'Empate ou repetição deixa o naipe atual Odiado. Conte os descartes todo turno para prever o próximo Pária e escolher onde ter presença.' },
    { title: 'Abrir um segundo naipe cedo demais', text: 'Abra um segundo naipe só quando conseguir defendê-lo; faça um par ali para somar compra e pontuação. Se o jardim novo for cair, guarde os acólitos.' },
    { title: 'Revelar cartas sem plano', text: 'Cada carta revelada só serve para um ritual naquele Dia. Revele só o que vai usar.' },
    { title: 'Gastar acólitos sem alvo', text: 'Acólitos são orçamento de ameaça: guarde para uma jogada que vire o governo, proteja um jardim ou atrase o líder.' },
    { title: 'Perseguir Domínio', text: 'Ative Domínio só se conseguir segurar a resposta da mesa: você precisa governar o que a carta exige no começo do próximo Amanhecer.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Santifique um recrutador se isso custar uma compra aos Marqueses, ou uma construção numa rota de madeira. Eles têm muitos guerreiros: mantenha 3 de guarda por jardim e Emboscadas na mão.' },
    { vs: 'rapinas', risk: 'medio', text: 'Santifique o único ninho delas num naipe que o Decreto exige para Recrutar. Os Peregrinos são sua arma secreta: jardins governam mesmo contra os Lordes da Floresta.' },
    { vs: 'alianca', risk: 'medio', text: 'Santifique uma base que você consiga segurar para cortar oficiais e apoiadores. A Revolta remove todas as suas peças de uma clareira simpática, inclusive jardins: não deixe juntarem 2 apoiadores do naipe de um jardim seu.' },
    { vs: 'malandro', risk: 'baixo', text: 'Use Cruzada se o dano aos itens puder forçar um descanso na floresta. O peão não pode ser convertido nem removido; o risco é ele atacar seus jardins com a besta ou em batalha.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Compre o naipe de que você precisa para Pontuar ou Mercenários que garantam governo para uma Construção — e pese os Fundos que entrega a eles. Entrepostos e Fundos são alvos fáceis para Cruzada e Conversão.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Santifique uma construção para acionar o Preço da Derrota. Converta uma toupeira isolada quando isso tirar do Ducado uma clareira de que ele precisa para Influenciar. A Toca é intocável.' }
  ],
  extras: null,
  next: 'toupeiras'
});
