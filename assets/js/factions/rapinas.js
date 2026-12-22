// Dinastia das Rapinas (as Águias) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'rapinas',
  name: 'Dinastia das Rapinas',
  alias: 'as Águias',
  box: 'base',
  emblem: 'eagle',
  color: { base: '#8FC4F2', ink: '#2A5F91', emblem: '#78B3E8', hero: '#122334' },
  role: 'Decreto e domínio',
  pitch: 'As Rapinas são as Águias: espalham ninhos, governam empates e pontuam todo Anoitecer. O preço é o Decreto — um roteiro público de ações obrigatórias que cresce a cada turno e pune quem promete demais.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'Fácil de entender, traiçoeira de planejar: o Decreto precisa ser cumprido por inteiro toda rodada.' },
  profile: [2, 4, 2, 3, 2],
  mantra: 'Cada carta precisa de uma clareira. Cada clareira precisa de uma reserva.',
  winBrief: 'Pontue todo Anoitecer pelo espaço mais à direita descoberto na trilha de ninhos. Cada ninho novo acelera a renda — e cada carta no Decreto aumenta o risco de Tumulto.',
  setup: {
    intro: 'Preparação Padrão das Rapinas (manual, 7.3). Escolha onde o império nasce e qual líder vai conduzir o primeiro Decreto.',
    steps: [
      { title: 'Receba guerreiros', text: 'Forme um suprimento de 20 guerreiros ao seu lado.' },
      { title: 'Posicione ninho e guerreiros iniciais', text: 'Coloque 1 ninho e 6 guerreiros numa clareira de canto que não seja a inicial de outro jogador e, se possível, diagonalmente oposta a uma clareira inicial. Essa é a sua clareira inicial.' },
      { title: 'Escolha o líder', text: 'Escolha 1 das 4 cartas de líder (Déspota, Carismático, Construtor ou Comandante) e ponha-a no espaço de líder. Deixe as outras 3 com a face para cima, empilhadas ao seu lado.' },
      { title: 'Aloque os vizires', text: 'Posicione as 2 cartas de vizires leais nas colunas de Decreto acima do tabuleiro, conforme indicado na carta do líder escolhido.' },
      { title: 'Preencha a trilha de ninhos', text: 'Coloque os ninhos restantes nos espaços correspondentes da trilha de ninhos, da direita para a esquerda.' }
    ],
    advanced: 'As dicas deste guia vêm de um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Na Avançada, escolha uma clareira inicial com dois caminhos de saída e guarde cartas para a primeira construção e para uma rota alternativa. Os passos acima seguem a Preparação Padrão do manual.'
  },
  quick: [
    { icon: 'scroll-text', label: 'Decreto', value: 'Todo Amanhecer você adiciona 1 ou 2 cartas (no máx. 1 pássaro) e precisa cumprir todas no Dia' },
    { icon: 'trophy', label: 'Como pontua', value: 'Todo Anoitecer, pelo espaço mais à direita descoberto da trilha de ninhos' },
    { icon: 'crown', label: 'Líder', value: 'Define onde ficam os 2 vizires e um bônus passivo' },
    { icon: 'castle', label: 'Ninhos', value: 'Só 1 por clareira, em clareira que você governa; Recrutar e Construir exigem ninho' },
    { icon: 'triangle-alert', label: 'Tumulto', value: 'Falhou uma ação? Perde 1 PV por pássaro no Decreto, descarta o Decreto e troca de líder' }
  ],
  summary: [
    'As Rapinas são uma facção de presença: cada ninho no mapa aumenta o que você recebe no Anoitecer, e governar é fácil — os Lordes da Floresta vencem empates pela soma de guerreiros e construções. Espalhe ninhos por naipes diferentes e faça a renda crescer degrau a degrau.',
    'O desafio é o Decreto: todo Amanhecer você adiciona cartas da mão e, no Dia, precisa executar todas, coluna por coluna, em clareiras do naipe certo. Falhou uma? É Tumulto. Se você gosta de planejar com antecedência e jogar com um roteiro público, as Rapinas são para você.'
  ],
  openings: [
    { icon: 'crown', title: 'Escolha o líder pela mão', text: 'Déspota = construção segura; Carismático = lutas já neste e no próximo turno; Construtor = jogo longo com criação; Comandante = luta dura que abre local de ninho.' },
    { icon: 'scroll-text', title: 'Comece por Mover e Batalhar', text: 'No início, evite empilhar Recrutar ou Construir: Mover e Batalhar são as colunas mais fáceis. Use os vizires para ações garantidas e foque em erguer o 2º e o 3º ninho.' },
    { icon: 'castle', title: 'Três ninhos, três naipes', text: 'Mire 3 ninhos em naipes diferentes: diversidade de naipes evita Tumulto em cascata. Proteja o ninho que mantém uma coluna do Decreto legal, não só o que tem mais guerreiros.' }
  ],
  beginner: {
    intro: 'Um plano simples para as primeiras partidas: espalhe ninhos em naipes diferentes, cumpra o Decreto sem prometer demais e pontue todo Anoitecer.',
    goal: 'Você ganha PV no Anoitecer pelo espaço mais à direita descoberto na trilha de ninhos. Cada ninho novo aumenta sua renda — e para colocá-los você precisa cumprir o Decreto todas as rodadas.',
    steps: [
      { icon: 'crown', title: 'Escolha o líder e abra ninhos', text: 'Pegue um líder que combine com a sua mão e use os vizires para garantir as primeiras ações. Seu foco inicial é erguer um segundo e um terceiro ninho, de preferência em naipes diferentes.' },
      { icon: 'scroll-text', title: 'Prometa só o que dá para cumprir', text: 'A cada Amanhecer você adiciona cartas da mão ao Decreto. Coloque poucas cartas — Mover, Batalhar e Recrutar são as mais fáceis — e só avance quando tiver certeza de que consegue resolver todas.' },
      { icon: 'trophy', title: 'Deixe o Decreto trabalhar por você', text: 'Cada ninho no mapa aumenta o que você recebe no Anoitecer. Se falhar em uma ação, você cai em Tumulto e perde PV; na dúvida, adicione só 1 carta.' }
    ],
    priority: [
      'Antes de adicionar uma carta ao Decreto, confira a clareira do naipe certo que vai cumpri-la.',
      'Mantenha os ninhos guardados e espalhados por naipes diferentes.',
      'Resolva o Decreto da esquerda para a direita e use os vizires nas ações mais difíceis.',
      'Evite colocar pássaros no Decreto: cada um custa 1 PV se você cair em Tumulto.'
    ],
    vs: {
      marqueses: 'Vença os empates nas clareiras por onde os gatos passam madeira para cortar a rota deles, e disputar o espaço de construção deles pode travar o plano.',
      alianca: 'Com o líder Déspota, cada construção ou marcador que você remover em batalha vale 1 PV extra — inclusive simpatia. Só cuidado para não perder ninhos em revoltas.',
      malandro: 'Bata no Malandro quando ele tiver poucas espadas intactas: cada item danificado é uma ação que ele perde para consertar.',
      ribeirinhos: 'Bata em entrepostos expostos quando os Fundos deles estiverem altos — derrubar um entreposto custa metade dos Fundos a eles. Compre deles só se o serviço destravar o seu Decreto.',
      lagartos: 'Evite batalhas que só dão acólitos a eles e derrube jardins quando isso travar a compra ou a pontuação deles.',
      toupeiras: 'Bata em construções expostas do Ducado para acionar o Preço da Derrota: cada construção removida custa um ministro e uma coroa a eles.'
    }
  },
  win: {
    signals: [
      'Você resolve o Decreto inteiro com folga e ainda sobram cartas na mão.',
      'Tem 3+ ninhos no mapa, de preferência em naipes diferentes.',
      'Consegue nomear a clareira exata e uma reserva para cada carta do Decreto.',
      'Tem dois espaços livres em clareiras governadas diferentes e sem ninho.'
    ]
  },
  tips: [
    'Toda carta no Decreto precisa responder: “consigo cumprir isso daqui a dois turnos?”. Se não, não entra.',
    'Antes de adicionar uma carta, nomeie a clareira exata que a satisfaz e uma reserva caso um ninho caia. Sem as duas, pule a carta.',
    'Às vezes adicionar só 1 carta é o certo: uma carta a menos agora pode preservar quatro ações na próxima rodada.',
    'Build de naipe é o ponto clássico de falha; Build de pássaro é premium. Mover aceita naipe porque a origem é flexível.',
    'Reserve dois espaços livres em clareiras governadas diferentes e sem ninho. Se só uma clareira de raposa servir, use raposa lá e guarde o pássaro para a outra.',
    'Proteja o ninho que mantém uma coluna do Decreto legal, não só o que tem mais guerreiros.',
    'Mire 0–1 Tumulto. Se for inevitável, que venha depois de Recrutar/Mover/Batalhar e de preferência durante Construir.',
    'Conte até 30 antes de montar o Decreto. Cada pássaro (incluindo vizires) custa 1 PV no Tumulto; Batalha só entra onde ainda haja alvo depois da reação.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Ordens Emergenciais: se não tiver nenhuma carta na mão, compre 1.',
      'Adicione 1 ou 2 cartas da mão ao Decreto, em qualquer coluna — no máximo 1 pode ser de pássaro.',
      'Um Novo Ninho: se não tiver nenhum ninho no mapa, coloque 1 ninho e 3 guerreiros numa clareira com a menor quantidade de guerreiros onde todas essas peças possam ser posicionadas.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Ative ninhos para fabricar cartas da sua mão. Cada item criado vale só 1 PV (Desprezo pelo Comércio), exceto com o Construtor.',
      'Resolva o Decreto da coluna esquerda para a direita; em cada coluna, resolva as cartas na ordem que quiser.',
      'Para cada carta, faça a ação da coluna numa clareira do naipe da carta: Recrutar (1 guerreiro numa clareira com ninho do naipe; 2 com o Carismático), Mover (mova pelo menos 1 guerreiro de uma clareira do naipe), Batalhar (inicie uma batalha numa clareira do naipe) ou Construir (coloque 1 ninho numa clareira que você governa, do naipe e sem ninho).',
      'Se não puder realizar completamente uma ação, caia em Tumulto imediatamente: perca 1 PV por pássaro no Decreto (incluindo vizires), descarte todas as cartas do Decreto menos os vizires, vire o líder atual para baixo, escolha um novo líder entre os que estão com a face para cima (se nenhum, vire todos) e realoque os vizires. Depois, encerre o Dia e vá para o Anoitecer.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Receba PVs pelo espaço mais à direita descoberto da trilha de ninhos.',
      'Compre 1 carta, mais 1 por bônus de compra descoberto.',
      'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.'
    ] }
  ],
  mistakes: [
    { title: 'Prometer demais no Decreto', text: 'Cada carta é uma obrigação. Com pouca presença, 1 carta bem escolhida vale mais que 2 que podem falhar.' },
    { title: 'Ignorar o naipe das clareiras', text: 'O Decreto só funciona em clareiras do naipe certo. Sem ninho ou presença no naipe, não prometa Recrutar ou Construir ali.' },
    { title: 'Esquecer o bônus do líder', text: 'Déspota ganha +1 PV ao remover construções ou marcadores em batalha; Carismático recruta 2; Comandante causa +1 dano atacando; Construtor ignora o Desprezo pelo Comércio.' },
    { title: 'Deixar todos os ninhos expostos', text: 'Sem ninhos você não pontua e ainda depende do “Um Novo Ninho”. Proteja o ninho que mantém uma coluna do Decreto legal.' },
    { title: 'Recrutar sem saída', text: 'Com o Carismático, são 2 guerreiros por Recrutar. Se não tiverem para onde mover e lutar, viram alvos parados.' },
    { title: 'Cair em Tumulto sem plano', text: 'Tumulto repetido por acidente é a mesa resolvendo você. Mire 0–1 e, se for inevitável, que venha depois de Recrutar/Mover/Batalhar.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Vença os empates para cortar a rota de madeira dos gatos e coloque um ninho ali se isso segurar seu Decreto. Bata em serrarias quando isso impedir a próxima construção deles.' },
    { vs: 'alianca', risk: 'alto', text: 'Com o Déspota, lucre com simpatia exposta. Lembre que entrar e limpar simpatia dispara Ultraje duas vezes; bata numa base para cortar oficiais.' },
    { vs: 'malandro', risk: 'baixo', text: 'Bata nele se o dano aos itens puder forçar um descanso na floresta. Contra o Funileiro, guarde criações-chave numa coluna do Decreto que consiga manter legal.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Compre deles só se o serviço estabilizar seu Decreto (a carta do naipe certo ou Mercenários para governar). Remova entrepostos expostos quando os Fundos deles estiverem altos.' },
    { vs: 'lagartos', risk: 'medio', text: 'Evite batalhas inúteis que alimentam acólitos: cada guerreiro seu removido defendendo vira acólito. Mate jardins quando isso quebrar a compra ou a pontuação deles.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Bata em construções expostas para acionar o Preço da Derrota — cada construção removida custa um ministro e uma coroa ao Ducado.' }
  ],
  extras: null,
  next: 'alianca'
});
