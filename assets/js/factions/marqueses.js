// Marqueses (os Gatos) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'marqueses',
  name: 'Marqueses',
  alias: 'os Gatos',
  box: 'base',
  emblem: 'cat',
  color: { base: '#F09A4B', ink: '#9A4A12', emblem: '#E7893C', hero: '#2B1B12' },
  role: 'Indústria e expansão',
  pitch: 'Os Marqueses transformam a floresta numa máquina de guerra: madeira vira construção, construção vira ponto e exército. É a facção mais direta do jogo — e uma facção de logística antes de ser de combate.',
  complexity: { level: 2, label: 'Fácil de aprender', note: 'Regras simples; o desafio é logística: levar madeira até os espaços de construção e escolher quais brigas realmente valem a ação.' },
  profile: [1, 3, 2, 1, 1],
  mantra: 'Construa. Proteja a madeira. Construa de novo.',
  winBrief: 'Construa sem parar: cada serraria, oficina ou recrutador vale mais pontos do que o anterior do mesmo tipo. Chegue aos 30 PV antes que a floresta se organize contra você.',
  setup: {
    intro: 'Preparação Padrão dos Marqueses (manual, 6.3). Monte seu canto do tabuleiro antes de a floresta começar a se mexer.',
    steps: [
      { title: 'Receba guerreiros e madeira', text: 'Forme um suprimento com 25 guerreiros e 8 marcadores de madeira ao seu lado.' },
      { title: 'Posicione a Torre da Guarda', text: 'Coloque a Torre da Guarda em qualquer uma das 4 clareiras de canto do mapa. Essa é a sua clareira inicial.' },
      { title: 'Guarnição inicial', text: 'Coloque 1 guerreiro em cada clareira, exceto na clareira diagonalmente oposta à da Torre da Guarda.' },
      { title: 'Posicione as construções iniciais', text: 'Coloque 1 serraria, 1 oficina e 1 recrutador na clareira da Torre ou nas clareiras adjacentes a ela, em qualquer combinação (não precisam ficar todas na mesma clareira).' },
      { title: 'Preencha as trilhas de construção', text: 'Coloque as 5 serrarias, 5 oficinas e 5 recrutadores restantes nos espaços correspondentes das trilhas, da direita para a esquerda. O espaço mais à esquerda de cada trilha fica vazio.' }
    ],
    advanced: 'As dicas de estratégia deste guia foram inspiradas em um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Os passos acima seguem a Preparação Padrão do manual — na Avançada (Apêndice A), o mapa e as mãos iniciais mudam, e a facção prepara a partir de uma carta de preparação.'
  },
  quick: [
    { icon: 'layers', label: 'Ações no Dia', value: '3 ações + 1 por pássaro gasto, após as 3 — seu gargalo é ação' },
    { icon: 'trophy', label: 'Como pontua', value: 'Erguendo construções — quanto mais do mesmo tipo, mais valem' },
    { icon: 'wood-pile', label: 'Motor', value: 'Serrarias dão madeira no Amanhecer; madeira estocada é uma "piñata de PV"' },
    { icon: 'users', label: 'Recrutar', value: '1 guerreiro em cada recrutador (1× por turno)' },
    { icon: 'castle', label: 'Torre da Guarda', value: 'Só Marqueses posicionam ali; abriga os Hospitais de Batalha' },
    { icon: 'swords', label: 'Postura', value: 'Logística, não combate: lute por rotas de madeira, espaços de construção ou para parar o líder' },
    { icon: 'scroll', label: 'Mão e compras', value: 'Compra só no Anoitecer; limite de 5 cartas' }
  ],
  summary: [
    'Você não é "a facção de combate": você é a facção da logística. Seu teto de PV vem de construções repetidas; seu teto de defesa vem dos recrutadores e dos Hospitais de Batalha; e seu gargalo são as ações. Lute só para proteger rotas de madeira, abrir ou manter espaços de construção, ou parar alguém que está disparando na frente.',
    'A partida começa com a Torre da Guarda num canto, um guerreiro em quase todas as clareiras e três construções no tabuleiro. A madeira sai das serrarias no Amanhecer e só pode ser gasta em clareiras que você governa, vinda da própria clareira ou de outras clareiras governadas ligadas a ela. Antes do Amanhecer terminar, nomeie o caminho da serraria até o espaço de construção: origem, bloqueios e a clareira que o oponente pode cortar. Tenha sempre um espaço alternativo que possa usar a mesma madeira.',
    'A escada de construções é clara: recrutadores compram cartas e tempo, serrarias compram PV futuro e oficinas só se justificam quando a sua mão permite criar cartas de verdade. Gaste madeira todo turno — estoque parado é uma piñata de PV. Uma serraria só é boa se a madeira dela puder ser gasta em 1–2 turnos. Use o pássaro para turnos de "mover + batalhar + construir", não para escaramuças aleatórias, e conte até 30 antes de gastá-lo.',
    'No tabuleiro, pareça útil: seja o âncora que põe ordem na mesa e só policie quem está disparando quando isso também proteger a sua infraestrutura. Ofertas em torno dos corredores de madeira ("não corte este caminho e eu bato no líder") costumam valer mais que defesa bruta. Contra facções famintas por itens, conter a criação é defesa: não construa o motor dos outros por 2 PV. E não convide ninguém para "farmar" construções suas se reconstruí-las não valer claramente mais do que os PVs e o controle que você entrega.',
    'A Torre da Guarda ancora o fluxo de madeira e nega posicionamento inimigo na sua economia, mas não impede que inimigos entrem marchando. Os Hospitais de Batalha servem para preservar ritmo e clareiras decisivas, não para trocar automaticamente 1 guerreiro por 1 carta. No fim, planeje as suas duas últimas construções um turno antes: mantenha os espaços governados, a madeira conectada e um pássaro na mão. Reconstruções tardias só valem quando superam os PVs e o tempo que você deu de presente aos oponentes.'
  ],
  win: {
    intro: 'Os Marqueses crescem em três tempos: fincar um hub defensável, transformar madeira em construções repetidas e fechar os 30 PV antes que a mesa reaja.',
    phases: [
      { icon: 'plant-seed', title: '1. Arranque (0–8 PV)', text: 'Escolha um canto ou hub lateral defensável, com espaços de construção adjacentes valiosos — não "meio a todo custo". Posicione serraria protegida, recrutador perto da pressão futura e oficina só se a mão justificar. O turno 1 é flexível: faça madeira ou recrutadores conforme a mão e o mapa. Chegue rápido ao limiar de 2 compras por turno, mas sem parar de pontuar.' },
      { icon: 'castle', title: '2. Expanda (8–20 PV)', text: 'Mantenha um bloco contínuo de clareiras governadas. Coloque serrarias onde a madeira viaje com segurança e gaste madeira todo turno. Use oficinas para cartas de impacto: compra de cartas, ações extras, defesa ou pontos que você realmente consegue criar. Pássaros extras são para turnos de mover + batalhar + construir. Antes da simpatia da Aliança se espalhar, ponha 3+ gatos nos hubs de construção.' },
      { icon: 'crown', title: '3. Feche o jogo (20–30 PV)', text: 'Conte até 30 antes de gastar um pássaro: some primeiro os PVs que consegue criar, depois a madeira e as ações para as construções finais. Planeje as duas últimas construções um turno antes, com espaços governados, madeira conectada e um pássaro pronto. Use os Hospitais para não perder o ritmo e corra antes que Rapinas, Aliança ou Ducado tomem a mesa.' }
    ],
    signals: [
      'Você tem 2 recrutadores e compra 2 cartas por turno sem sofrer.',
      'Você consegue nomear a rota da madeira até a próxima construção e um espaço alternativo que use a mesma madeira.',
      'Suas 3 ações do turno quase sempre incluem pontuar ou preparar pontuação.',
      'Suas construções estão em clareiras de 2+ espaços e com pelo menos 1 guerreiro de guarda.',
      'Você já cruzou os 20 PV com madeira sobrando e uma construção pronta para o próximo turno.'
    ]
  },
  map: {
    intro: 'Os Marqueses não escolhem clareiras isoladas: escolhem um hub e um corredor de madeira. O objetivo é dominar uma região contínua e bem conectada.',
    points: [
      { icon: 'castle', title: 'Hub de canto ou lado', text: 'Escolha um canto ou lado defensável com espaços de construção adjacentes valiosos. A Torre ancora o movimento de madeira e nega posicionamento inimigo na sua economia, mas não impede que inimigos entrem marchando — e não deve virar um canto bonito que não constrói mais.' },
      { icon: 'route', title: 'Corredor de madeira', text: 'A madeira só atravessa clareiras que você governa. Mantenha uma corrente de clareiras suas entre as serrarias e as obras, e saiba qual elo o oponente pode cortar.' },
      { icon: 'tree-deciduous', title: 'Clareiras de 2 e 3 espaços', text: 'Dê prioridade a clareiras com mais espaços para construção. Uma clareira de 3 espaços bem guardada vale mais que três clareiras espalhadas; evite preencher todo espaço vulnerável só porque está vago.' },
      { icon: 'wood-pile', title: 'Serrarias com prazo de validade', text: 'Serraria boa é a que consegue escoar a madeira em 1–2 turnos. Gaste primeiro a madeira exposta: pague com a madeira que o oponente poderia destruir ou cortar no próximo turno.' },
      { icon: 'flag', title: 'Trilhas de construção', text: 'Pense na ordem das construções para facilitar o movimento futuro de madeira, não só no PV imediato. Planeje as duas últimas construções um turno antes, com espaços governados e um pássaro na mão.' },
      { icon: 'triangle-alert', title: 'Ruínas e bordas', text: 'Ruínas bloqueiam espaços até serem exploradas, e clareiras na borda do mapa são difíceis de socorrer. Deixe-as para depois, a menos que abram um espaço de construção excepcional.' }
    ]
  },
  tips: [
    'Abra com serraria, Hora Extra e recrutador (o famoso S.O.R.). O turno 1 é flexível: faça madeira ou recrutadores conforme a mão e o mapa.',
    'Recrute uma vez por turno, sempre que puder: é 1 guerreiro por recrutador.',
    'Construa o segundo recrutador cedo: duas compras por turno são o motor de cartas da facção. Só não exagere a ponto de parar de pontuar.',
    'Antes do Amanhecer terminar, nomeie o caminho da serraria até o espaço de construção: origem, bloqueios e a clareira que o oponente pode cortar.',
    'Gaste madeira todo turno e prefira a madeira exposta primeiro. Serraria cuja madeira não sai em 1–2 turnos é isca com barra de vida.',
    'Tenha sempre um espaço de construção alternativo que possa usar a mesma madeira se a rota for cortada.',
    'Use pássaro para turnos de "mover + batalhar + construir", não para escaramuças aleatórias. Conte até 30 antes de gastar um pássaro.',
    'Oficinas só valem com cartas de impacto que você consegue criar de verdade: compra de cartas, ação extra, defesa ou pontos.',
    'Batalha certa é a que abre espaço de construção, reconecta a madeira, salva a sua compra ou para o líder; caso contrário, pule.',
    'Uma Marcha pode resolver dois problemas: reconectar a madeira e ocupar o espaço de construção.',
    'Contra facções famintas por itens, conter a criação é defesa: não construa o motor dos outros por 2 PV.',
    'Hospitais de Batalha preservam ritmo e clareiras decisivas, não são troca automática 1-por-1. Guarde uma carta do naipe da Torre para salvar seus guerreiros.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: ['Coloque 1 marcador de madeira em cada serraria que você tem no mapa.'] },
    { name: 'Dia', icon: 'sun', items: [
      'Primeiro, você pode ativar oficinas para fabricar cartas da sua mão.',
      'Depois, realize até 3 ações, em qualquer ordem: Batalhar; Marcha (até 2 movimentos); Recrutamento (1 guerreiro em cada recrutador, só 1× por turno); Erguer (construção em clareira que você governa, pagando a madeira — ela pode vir da própria clareira ou de outras clareiras governadas conectadas a ela); Hora Extra (gaste 1 carta do naipe de uma serraria para pôr 1 madeira ali).',
      'Ações extras: depois das 3 ações, gaste 1 carta de pássaro por ação adicional (que não seja parte de outra ação).'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: ['Compre 1 carta, mais 1 por bônus de compra descoberto.', 'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.'] }
  ],
  mistakes: [
    { title: 'Espalhar construções demais', text: 'Construção longe da Torre e sem madeira por perto vira alvo fácil e não completa o bloco. Prefira construir na ordem que facilita o próximo movimento de madeira.' },
    { title: 'Gastar pássaros por gastar', text: 'Pássaro é ação extra, mas também é carta de qualquer naipe. Sem plano de construção no turno, guarde para os Hospitais ou para um turno decisivo — e conte até 30 antes.' },
    { title: 'Ignorar a Aliança da Floresta', text: 'Coloque 3+ gatos nos hubs de construção antes que a simpatia se espalhe e limpe simpatia que cortaria a sua rota de madeira. Cada revolta tira suas construções do mapa e ainda rende pontos à Aliança.' },
    { title: 'Deixar construções sem guarda', text: 'Um único guerreiro na clareira já obriga o atacante a gastar dano para tirá-lo, e ainda habilita os Hospitais. Construção sozinha é presente.' },
    { title: 'Não contar até 30', text: 'Gastar pássaro, madeira ou ação sem somar os PVs que faltam para fechar o jogo abre tempo para a mesa te parar. Some primeiro os PVs de criação, depois a madeira e as ações.' },
    { title: 'Construir para a mão dos outros', text: 'Oficina sem carta de impacto vira só mais uma construção exposta. Contra facções que compram itens, contenha a criação em vez de entregar o motor delas.' },
    { title: 'Deixar a Torre virar um canto bonito', text: 'A Torre ancora a madeira, mas não impede inimigos de entrar marchando. Não fique só atrás dela enquanto o resto do mapa produz.' }
  ],
  matchups: [
    { vs: 'rapinas', risk: 'alto', text: 'Mire o único ninho delas num naipe que o Decreto exige para Recrutar enquanto outro ninho ainda está de pé, e supere-as no último local legal de Construir para forçá-las ao Tumulto. Cada ninho removido também atrasa a renda do Anoitecer delas.' },
    { vs: 'alianca', risk: 'alto', text: 'Antes que a simpatia se espalhe, ponha 3+ gatos nos hubs de construção — assim fica mais caro espalhar simpatia ali, mas lembre que ainda pode haver Revolta. Limpe simpatia se uma Revolta fosse cortar sua rota de madeira e não deixe a Aliança juntar 2 apoiadores do naipe de uma serraria.' },
    { vs: 'malandro', risk: 'baixo', text: 'Bata nele quando não tiver nenhuma espada intacta: sem espada ele é indefeso, não causa dano e você acerta um golpe extra. Também atrase a criação do chá ou das botas de que o motor dele precisa.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Não compre demais: cada guerreiro seu na seção de Pagamentos vira Fundo deles. Bata em entrepostos expostos quando os Fundos estiverem altos — um entreposto perdido custa metade dos Fundos deles. Governar os corredores de madeira também evita que você dependa de Mercenários para marchar.' },
    { vs: 'lagartos', risk: 'medio', text: 'Antes de bater em um jardim, conte os acólitos que você vai alimentar: com 3 (ou 2 se o Pária estiver Odiado), eles podem Santificar uma construção-chave sua no próximo Pária. Ataque quando a troca realmente tirar um jardim de pontuação ou de domínio.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Elimine toupeiras isoladas e puna construções antes que o Ducado influencie os Lordes — cada construção removida aciona o Preço da Derrota. Não deixe as Toupeiras manterem 2–3 clareiras seguras de construção: pressione as frentes onde elas ainda não têm guarnição.' }
  ],
  extras: null,
  next: 'rapinas'
});
