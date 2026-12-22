// Marqueses (os Gatos) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'marqueses',
  name: 'Marqueses',
  alias: 'os Gatos',
  box: 'base',
  emblem: 'cat',
  color: { base: '#F09A4B', ink: '#9A4A12', emblem: '#E7893C', hero: '#2B1B12' },
  role: 'Indústria e expansão',
  pitch: 'Os Marqueses são a facção da logística: madeira vira construção, construção vira ponto e exército. Expanda um bloco de clareiras, construa sem parar e proteja suas rotas de madeira.',
  complexity: { level: 2, label: 'Fácil de aprender', note: 'Regras simples; o desafio é logística: levar madeira até os espaços de construção e escolher quais brigas valem a ação.' },
  profile: [1, 3, 2, 1, 1],
  mantra: 'Construa. Proteja a madeira. Construa de novo.',
  winBrief: 'Construa o máximo que puder: cada tipo de construção vale mais PV conforme você repete o tipo. Chegue aos 30 PV antes que a mesa reaja.',
  setup: {
    intro: 'Preparação Padrão dos Marqueses (manual, 6.3). Monte seu canto do tabuleiro antes de a floresta começar a se mexer.',
    steps: [
      { title: 'Receba guerreiros e madeira', text: 'Forme um suprimento com 25 guerreiros e 8 marcadores de madeira ao seu lado.' },
      { title: 'Posicione a Torre da Guarda', text: 'Coloque a Torre da Guarda em qualquer clareira de canto do mapa. Essa é a sua clareira inicial.' },
      { title: 'Guarnição inicial', text: 'Coloque 1 guerreiro em cada clareira, exceto na diagonalmente oposta à da Torre da Guarda.' },
      { title: 'Construções iniciais', text: 'Coloque 1 serraria, 1 oficina e 1 recrutador na clareira da Torre ou nas adjacentes a ela, em qualquer combinação.' },
      { title: 'Preencha as trilhas de construção', text: 'Coloque as 5 serrarias, 5 oficinas e 5 recrutadores restantes nos espaços das trilhas, da direita para a esquerda. O espaço mais à esquerda de cada trilha fica vazio.' }
    ],
    advanced: 'As dicas deste guia vêm de um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Os passos acima seguem a Preparação Padrão do manual.'
  },
  quick: [
    { icon: 'trophy', label: 'Como pontua', value: 'Erguendo construções: quanto mais do mesmo tipo, mais valem' },
    { icon: 'layers', label: 'Ações no Dia', value: '3 ações + 1 por pássaro gasto, após as 3' },
    { icon: 'wood-pile', label: 'Seu motor', value: 'Serrarias dão madeira no Amanhecer; recrutadores dão guerreiros e cartas' },
    { icon: 'triangle-alert', label: 'Cuidado com', value: 'Madeira estocada e construções sem guarda' }
  ],
  summary: [
    'Os Marqueses são a facção da logística: transformam madeira em construções, construções em pontos e pontos em exército. Você não precisa caçar briga — precisa de um bloco de clareiras governadas, madeira chegando e espaços livres para construir.',
    'O objetivo é subir a trilha de construções o mais rápido possível, repetindo o mesmo tipo para ganhar cada vez mais PV, e chegar aos 30 antes que a mesa se organize contra você. Se você gosta de planejar rotas, proteger o que construiu e ver o motor crescendo, é a sua facção.'
  ],
  openings: [
    { icon: 'trophy', title: 'Abertura S.O.R.', text: 'Serraria + Hora Extra + recrutador no turno 1 (o famoso S.O.R.). Garante madeira e um recrutador desde já; se a mão pedir, só troque a ordem.' },
    { icon: 'users', title: 'Segundo recrutador cedo', text: 'Mire o segundo recrutador para comprar 2 cartas por turno. Duas compras são o motor de cartas da facção — só não pare de pontuar para chegar lá.' },
    { icon: 'castle', title: 'Onde se instalar', text: 'Escolha um canto ou hub defensável, com clareiras de 2–3 espaços por perto. Prefira construir onde a madeira viaja fácil e as construções se protegem entre si.' }
  ],
  beginner: {
    intro: 'Um plano simples que funciona na maioria das mesas: cresça num canto do mapa, gaste madeira construindo e não deixe a mesa te atrapalhar.',
    goal: 'Você ganha PV erguendo construções — e cada construção do mesmo tipo vale mais que a anterior. Chegue aos 30 PV construindo mais rápido do que a mesa consegue te atrapalhar.',
    steps: [
      { icon: 'castle', title: 'Fique num canto', text: 'Escolha um canto ou um conjunto de 2–3 clareiras conectadas e tente mantê-las governadas. É dali que vão sair sua madeira, seus recrutas e suas construções.' },
      { icon: 'wood-pile', title: 'Monte o motor', text: 'Coloque serrarias onde a madeira chegue fácil e recrutadores perto delas. No Amanhecer as serrarias dão madeira; no Dia, gaste essa madeira construindo e use Hora Extra quando sobrar carta.' },
      { icon: 'trophy', title: 'Construa até o fim', text: 'Repita o mesmo tipo de construção para ganhar cada vez mais PV. Oficinas só valem se você tiver cartas boas para fabricar; no começo, foque em serrarias e recrutadores.' }
    ],
    priority: [
      'Proteja suas serrarias: sem madeira, você não constrói.',
      'Gaste a madeira todo turno, começando pela que estiver mais exposta.',
      'Use as ações para construir ou preparar a próxima construção; brigue só se isso abrir espaço para construir.',
      'Deixe pelo menos 1 guerreiro em cada construção importante — ele obriga o atacante a gastar dano.',
      'Guarde pássaros para um turno em que eles rendam uma construção extra.'
    ],
    vs: {
      rapinas: 'Se o Decreto delas exigir Construir num naipe, encha de construções as clareiras com ninho desse naipe: sem espaço livre, elas não cumprem a ação e caem em Tumulto e perdem PV. Bater em ninhos-chave também ajuda a forçar o Tumulto.',
      alianca: 'Não deixe a simpatia aparecer perto das suas serrarias: bata nas clareiras simpáticas para limpá-la antes da Revolta e derrube bases mal guardadas (se uma base cai, a Aliança perde oficiais e apoiadores). Nas clareiras que precisa proteger, mantenha 3 ou mais gatos para encarecer a simpatia (Lei Marcial).',
      malandro: 'Bata nele quando ele estiver sem espada intacta: sem espada o Malandro é indefeso e você consegue um golpe extra.',
      ribeirinhos: 'Bata em entrepostos expostos quando eles estiverem com muitos Fundos: cada entreposto derrubado custa metade dos Fundos deles e sai do jogo para sempre.',
      lagartos: 'Antes de bater num jardim, conte os acólitos que você vai alimentar: cada guerreiro Lagarto removido defendendo vira acólito, e com 3 deles (2 se o Pária estiver Odiado) eles podem Santificar uma construção sua.',
      toupeiras: 'Derrube construções do Ducado sempre que puder: cada construção removida aciona o Preço da Derrota, que faz eles devolverem um ministro e perderem uma coroa.'
    }
  },
  win: {
    signals: [
      'Você tem 2 recrutadores e compra 2 cartas por turno.',
      'Sabe nomear a rota da madeira até a próxima construção — e um espaço alternativo.',
      'Suas 3 ações quase sempre incluem pontuar ou preparar pontuação.',
      'Passou dos 20 PV com madeira sobrando e uma construção pronta para o próximo turno.'
    ]
  },
  tips: [
    'Antes do Amanhecer terminar, aponte o caminho da serraria até a obra: origem, bloqueios e onde o oponente pode cortar.',
    'Gaste madeira todo turno, começando pela madeira exposta. Estoque parado é uma piñata de PV.',
    'Recrute 1× por turno sempre que puder: é 1 guerreiro por recrutador.',
    'Tenha um espaço de construção alternativo que use a mesma madeira se a rota for cortada.',
    'Use pássaro para turnos de “mover + batalhar + construir”, não para escaramuças. Conte até 30 antes de gastar.',
    'Batalha certa é a que abre espaço de construção, reconecta a madeira, salva sua compra ou para o líder; caso contrário, pule.',
    'Dê prioridade a clareiras de 2–3 espaços. Construção sem guarda é presente; 1 guerreiro já obriga o atacante a gastar dano.',
    'Oficinas só valem com cartas de impacto que você consegue criar de verdade: compra, ação extra, defesa ou pontos.',
    'Contra facções famintas por itens, conter a criação é defesa: não construa o motor dos outros por 2 PV.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: ['Coloque 1 marcador de madeira em cada serraria que você tem no mapa.'] },
    { name: 'Dia', icon: 'sun', items: [
      'Oficinas (opcional): ative oficinas para fabricar cartas da mão.',
      'Depois, realize até 3 ações, em qualquer ordem: Batalhar; Marcha (até 2 movimentos); Recrutamento (1 guerreiro em cada recrutador, 1× por turno); Erguer (construção numa clareira que você governa, pagando a madeira — ela pode vir da própria clareira ou de outras clareiras governadas conectadas a ela); Hora Extra (gaste 1 carta do naipe de uma serraria para pôr 1 madeira ali).',
      'Depois das 3 ações, gaste 1 carta de pássaro por ação extra (que não seja parte de outra ação).'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: ['Compre 1 carta, mais 1 por bônus de compra descoberto.', 'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.'] }
  ],
  mistakes: [
    { title: 'Espalhar construções demais', text: 'Construção longe da Torre e sem madeira por perto vira alvo fácil. Prefira um bloco conectado e construa na ordem que facilita o próximo movimento de madeira.' },
    { title: 'Gastar pássaros por gastar', text: 'Pássaro é ação extra, mas também é carta curinga e combustível dos Hospitais. Guarde para um turno decisivo e conte até 30 antes.' },
    { title: 'Deixar construções sem guarda', text: 'Um único guerreiro já obriga o atacante a gastar dano e habilita os Hospitais de Batalha. Construção sozinha é presente.' },
    { title: 'Ignorar a Aliança da Floresta', text: 'Antes que a simpatia se espalhe, ponha 3+ gatos nos hubs de construção e limpe simpatia que cortaria sua rota de madeira. Cada revolta tira construções e rende PV à Aliança.' },
    { title: 'Construir para a mão dos outros', text: 'Oficina sem carta de impacto vira só mais uma construção exposta. Contra facções que compram itens, não construa o motor delas por 2 PV.' },
    { title: 'Achar que a Torre é uma fortaleza', text: 'A Torre ancora a madeira, mas não impede inimigos de entrar marchando. Não fique só atrás dela enquanto o mapa produz.' }
  ],
  matchups: [
    { vs: 'rapinas', risk: 'alto', text: 'Bata no ninho de um naipe que o Decreto exige para Recrutar e dispute o último local legal de Construir para forçá-las ao Tumulto.' },
    { vs: 'alianca', risk: 'alto', text: 'Ponha 3+ gatos nos hubs de construção antes que a simpatia se espalhe e limpe simpatia que cortaria sua madeira. Não deixe juntarem 2 apoiadores do naipe de uma serraria.' },
    { vs: 'malandro', risk: 'baixo', text: 'Ataque quando ele não tiver espada intacta: sem espada é indefeso e você ganha um golpe extra. Atrase o chá e as botas de que ele precisa.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Não compre demais: cada guerreiro seu em Pagamentos vira Fundo deles. Bata em entrepostos expostos quando os Fundos estiverem altos.' },
    { vs: 'lagartos', risk: 'medio', text: 'Antes de bater num jardim, conte os acólitos que vai alimentar: com 3 (ou 2 com Pária Odiado) eles podem Santificar uma construção sua.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Elimine toupeiras isoladas e puna construções cedo: cada construção removida aciona o Preço da Derrota. Não deixe o Ducado manter 2–3 clareiras seguras de construção.' }
  ],
  extras: null,
  next: 'rapinas'
});
