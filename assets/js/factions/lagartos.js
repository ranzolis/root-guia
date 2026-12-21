// Lagartos Cultistas (os Lagartos) — facção da expansão Ribeirinha.
window.ROOT_FACTIONS.push({
  id: 'lagartos',
  name: 'Lagartos Cultistas',
  alias: 'os Lagartos',
  box: 'ribeirinha',
  emblem: 'lizard',
  color: { base: '#CDA6EF', ink: '#5D3886', emblem: '#B88CE2', hero: '#22172F' },
  role: 'Rituais e fé',
  pitch: 'Os Lagartos não lutam com números: rezam. Cada carta revelada vira um ritual, os descartes de todo mundo alimentam suas Almas Perdidas e os jardins fincam o domínio dos fiéis. São pacientes, imprevisíveis e perigosos quando ninguém presta atenção.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'O básico é simples, mas depende do descarte alheio e de timing: fácil de ficar sem boas ações.' },
  winBrief: 'Construa jardins, pontue com rituais e controle o Pária. Cada jardim do naipe do Pária fabrica itens no Anoitecer, e o segundo jardim de um naipe aumenta suas compras.',
  quick: [
    { icon: 'trophy', label: 'Como pontua', value: 'Rituais de Pontuar (trilha de jardins do naipe) e peças removidas' },
    { icon: 'eye', label: 'Pária', value: 'Naipe mais comum nas Almas Perdidas (sem pássaros). Se repetir, vira Odiado — conspirações custam 1 acólito a menos' },
    { icon: 'layers', label: 'Rituais no Dia', value: 'Revele cartas da mão: Construir, Recrutar, Pontuar ou Sacrificar' },
    { icon: 'shield', label: 'Peregrino', value: 'Você governa qualquer clareira com seu jardim — e isso vence os Lordes da Floresta das Rapinas' },
    { icon: 'swords', label: 'Vingança', value: 'Guerreiro seu removido DEFENDENDO vira acólito, não volta ao suprimento' },
    { icon: 'feather', label: 'Ódio aos Pássaros', value: 'Pássaros não são curingas nos rituais (mas são ótimos para Sacrificar)' }
  ],
  summary: [
    'Os Lagartos Cultistas jogam com as cartas que todo mundo descarta. Sempre que alguém gasta ou descarta uma carta, ela vai para as Almas Perdidas, e é de lá que sai o Pária: o naipe mais comum no monte, ignorando pássaros. Se o mesmo naipe se repetir, o Pária vira Odiado — e suas conspirações ficam 1 acólito mais baratas.',
    'Seu motor principal é o Dia: revele qualquer quantidade de cartas da mão e faça um ritual para cada uma. Construir coloca um jardim numa clareira que você governa e que combine com a carta (você governa qualquer clareira com jardim, mesmo contra os Lordes das Rapinas); Recrutar coloca um guerreiro numa clareia do naipe; Pontuar gasta a carta revelada para marcar os PVs do espaço mais à direita descoberto da coluna de jardins daquele naipe — no máximo uma vez por naipe por turno; e Sacrificar troca uma carta de pássaro por um acólito. As cartas reveladas voltam para a mão no Anoitecer (as usadas para pontuar, não).',
    'No Amanhecer, ajuste o Pária e depois gaste acólitos em conspirações em clareias do naipe do Pária: Cruzada (2 acólitos: batalhe numa clareia do Pária ou mova guerreiros de lá e, se quiser, batalhe no destino), Conversão (2 acólitos: troque um guerreiro inimigo por um seu) e Santificação (3 acólitos: troque uma construção inimiga por um jardim). São suas formas "diretas" de agir — e a Vingança ajuda: cada guerreiro seu removido defendendo vira acólito.',
    'Os jardins são tudo: eles governam, permitem construir e criam no Anoitecer. Você só cria ativando jardins do naipe do Pária, e o segundo jardim de cada naipe aumenta seu bônus de compra. Mas jardins são frágeis: quando um é removido, você descarta uma carta aleatória da mão (Medo dos Fiéis).'
  ],
  win: {
    intro: 'Os Lagartos crescem como raízes: devagar no começo, difíceis de arrancar depois.',
    phases: [
      { icon: 'plant-seed', title: '1. Fincar os pés (0–8 PV)', text: 'Proteja seu jardim inicial, recrute com rituais e tente construir o segundo jardim num naipe diferente para ter duas frentes de pontuação. Guarde pássaros para Sacrificar ou para emergências.' },
      { icon: 'flame', title: '2. Rezar e pontuar (8–20 PV)', text: 'Alterne rituais de Pontuar com Construir. Mire o segundo jardim dos naipes que você mais tem na mão e use as conspirações para não deixar ninguém crescer perto dos seus jardins. Cada jardim do Pária no Anoitecer pode fabricar uma carta.' },
      { icon: 'crown', title: '3. Colher almas (20–30 PV)', text: 'Com jardins em 2–3 naipes, cada turno rende pontos altos na trilha e itens fabricados. Mantenha 2–3 guerreiros por jardim, controle o que entra nas Almas Perdidas e feche o jogo com rituais de Pontuar em sequência.' }
    ],
    signals: [
      'Você tem 2+ jardins em naipes diferentes e pelo menos 2 acólitos para conspirações.',
      'O Pária está Odiado num naipe em que você tem jardim.',
      'Você faz pelo menos 2 rituais de Pontuar por turno em naipes diferentes.',
      'Seus jardins têm 2–3 guerreiros de guarda e a mesa evita atacá-los por causa da Vingança.'
    ]
  },
  map: {
    intro: 'Os jardins são seus castelos: escolha clareias de 2 espaços, perto do canto e fáceis de defender.',
    points: [
      { icon: 'tree-deciduous', title: 'Clareias de 2 espaços', text: 'Jardim + 2 espaços livres para crescer. Clareias de 3 espaços também servem, mas são mais disputadas.' },
      { icon: 'map-pin', title: 'Perto do canto', text: 'Clareias iniciais de canto e suas vizinhas são mais fáceis de defender com poucos guerreiros.' },
      { icon: 'eye', title: 'Onde o Pária manda', text: 'Suas conspirações só funcionam em clareias do naipe do Pária. Tenha presença e guerreiros nessas clareias.' },
      { icon: 'layers', title: 'Almas Perdidas', text: 'Você influencia o descarte: os naipes que você e a mesa gastam viram o próximo Pária. Acompanhe o monte antes de planejar o turno.' }
    ]
  },
  tips: [
    'Pássaros não são curingas nos rituais: use-os para Sacrificar e gerar acólitos.',
    'O segundo jardim de cada naipe aumenta seu bônus de compra: mire 2 jardins em 2–3 naipes.',
    'Cada jardim do naipe do Pária no Anoitecer pode fabricar uma carta.',
    'Guarde Emboscadas: seus jardins são alvos e a Vingança transforma defensores em acólitos.',
    'Mantenha 2–3 guerreiros por jardim para não perder o controle da clareia.',
    'Prefira conspirações em clareias do Pária Odiado: custam 1 acólito a menos.',
    'Cuidado: cada jardim removido custa uma carta aleatória da mão.',
    'Às vezes vale a pena não pontuar um naipe para guardar a carta para Construir ou Recrutar.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Ajuste o Pária: veja as Almas Perdidas (ignorando pássaros); o naipe mais comum vira o Pária. Se repetir, vira Odiado; sem maioria absoluta, fica onde está e vira Odiado se ainda não for.',
      'Descarte as Almas Perdidas (cartas de Domínio ficam disponíveis para serem tomadas).',
      'Conspirações (gaste acólitos, em qualquer quantidade): Cruzada (2) — batalhe em clareia do Pária ou mova guerreiros de lá e, se quiser, batalhe no destino; Conversão (2) — troque 1 guerreiro inimigo em clareia do Pária por 1 seu; Santificação (3) — troque 1 construção inimiga em clareia do Pária por 1 jardim. Se o Pária é Odiado, cada conspiração custa 1 acólito a menos.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Revele qualquer quantidade de cartas da mão e faça 1 ritual para cada uma, em qualquer ordem.',
      'Construir (carta do naipe): coloque 1 jardim numa clareira que você governa e que combine com a carta.',
      'Recrutar (carta do naipe): coloque 1 guerreiro numa clareira que combine com a carta.',
      'Pontuar (gaste a carta revelada): ganhe os PVs do espaço mais à direita descoberto da coluna de jardins daquele naipe — máx. 1× por naipe por turno.',
      'Sacrificar (carta de pássaro): coloque 1 guerreiro do suprimento como acólito.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Retorne todas as cartas reveladas para a mão.',
      'Criar: ative jardins cujo naipe corresponda ao Pária.',
      'Compre 1 carta, mais 1 por bônus de compra revelado; descarte até ficar com 5.'
    ] }
  ],
  mistakes: [
    { title: 'Revelar cartas sem plano', text: 'Cada carta revelada só serve para um ritual naquele Dia. Revele só o que vai usar, porque elas não podem servir para mais nada até o Anoitecer.' },
    { title: 'Deixar jardins sem guarda', text: 'Jardins são suas únicas peças de controle. Com 1 guerreiro, qualquer ataque tira seu jardim — e você ainda descarta uma carta aleatória.' },
    { title: 'Ignorar as Almas Perdidas', text: 'O Pária muda todo Amanhecer conforme o que a mesa gasta e descarta. Acompanhe o monte e planeje conspirações para o naipe que vai dominar.' },
    { title: 'Esquecer a Vingança', text: 'Guerreiros removidos defendendo viram acólitos. Às vezes vale a pena deixar um jardim ser atacado para converter defensores em conspirações.' },
    { title: 'Gastar pássaros como curinga', text: 'Pássaros não substituem outros naipes em rituais. Guarde-os para Sacrificar ou para Emboscadas.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Muitos guerreiros e construções por perto: suas conspirações têm alvos de sobra, e a Santificação adora um recrutador ou serraria. Cuidado com ataques em massa aos jardins: mantenha 2–3 guerreiros de guarda e Emboscadas na mão.' },
    { vs: 'rapinas', risk: 'medio', text: 'Contra as Rapinas, os Peregrinos são sua arma secreta: jardins governam mesmo contra os Lordes da Floresta. Elas costumam atacar jardins para atrapalhar, então use a Vingança a seu favor.' },
    { vs: 'alianca', risk: 'medio', text: 'A Revolta da Aliança remove todas as suas peças de uma clareia simpática, inclusive jardins. Não deixe a Aliança juntar 2 apoiadores do naipe de um jardim seu; use conspirações para enfraquecer as bases antes disso.' },
    { vs: 'ribeirinhos', risk: 'baixo', text: 'Eles não têm muito interesse em suas clareias, mas entrepostos e Fundos são alvos fáceis para Cruzada e Conversão. Se os rios encherem de guerreiros, uma conversão bem colocada muda o controle da clareia.' },
    { vs: 'malandro', risk: 'baixo', text: 'O peão dele não pode ser convertido nem removido, então não conte com conspirações contra ele. O risco é ele atacar seus jardins com a besta ou em batalha — cada jardim removido custa uma carta aleatória.' },
    { vs: 'toupeiras', risk: 'medio', text: 'As tocas são intocáveis, mas as cidadelas e mercados fora delas podem ser trocados por jardins via Santificação. O Ducado costuma ter poucos guerreiros em clareias do Pária — uma Conversão certeira pode virar uma clareia inteira.' }
  ],
  extras: null,
  next: 'toupeiras'
});
