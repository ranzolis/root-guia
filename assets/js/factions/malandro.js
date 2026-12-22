// Malandro (o Vagabundo) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'malandro',
  name: 'Malandro',
  alias: 'o Vagabundo',
  box: 'base',
  emblem: 'raccoon',
  color: { base: '#E0BF8E', ink: '#76522C', emblem: '#CBA56E', hero: '#282015' },
  role: 'Aventura e oportunismo',
  pitch: 'O Malandro não tem exército nem clareiras: tem um peão, uma mochila de itens e a simpatia de todo mundo. Ele ajuda, explora ruínas, completa tarefas e muda de lado conforme a fama compensa.',
  complexity: { level: 3, label: 'Média', note: 'Regras próprias e muitas ações por turno: o segredo é gerenciar itens, rotas de ruína e relações sem parecer indefeso cedo.' },
  profile: [3, 3, 3, 2, 3],
  mantra: 'Itens são ações; ações são pontos.',
  winBrief: 'Ganhe PV melhorando relações com Ajuda, completando Tarefas, explorando ruínas e ganhando Infâmia contra facções Hostis. Chegue aos 30 PV — ou forme uma coalizão em 4+ jogadores.',
  setup: {
    intro: 'Preparação Padrão do Malandro (manual, 9.3). O personagem define seus itens iniciais e sua ação especial; as ruínas e as tarefas são montadas antes do primeiro turno.',
    steps: [
      { title: 'Escolha o personagem', text: 'Escolha 1 carta de personagem e coloque-a no espaço apropriado do seu tabuleiro. Na Preparação Padrão você escolhe entre as opções disponíveis; na Avançada, usa o personagem sorteado.' },
      { title: 'Posicione o peão', text: 'Coloque o seu peão em qualquer floresta do mapa.' },
      { title: 'Receba as tarefas', text: 'Embaralhe as cartas de tarefa, compre 3 e deixe-as com a frente para cima, próximas do mapa.' },
      { title: 'Povoe as ruínas', text: 'Pegue as 4 ruínas do mapa e os itens B, M, H e S marcados com "R". Coloque 1 item abaixo de cada ruína, embaralhe e devolva-as aos respectivos locais no mapa.' },
      { title: 'Receba os itens iniciais', text: 'Receba os itens marcados com "S" da sua carta de personagem: T, X e B vão com a frente para cima nas respectivas trilhas; os demais listados vão para a mochila. Devolva os "S" restantes à caixa.' },
      { title: 'Ajuste as relações', text: 'Pegue 1 marcador de relação para cada facção em jogo (além dos Malandros) e coloque-o no espaço "Indiferente" da sua trilha de relação.' }
    ],
    advanced: 'As dicas deste guia vêm de um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Na Avançada, uma carta de personagem aleatória é revelada ao lado da carta de preparação do Malandro e deve ser usada por quem escolher a facção. Os passos acima seguem a Preparação Padrão do manual.'
  },
  quick: [
    { icon: 'footprints', label: 'No mapa', value: '1 peão: não governa, não bloqueia e nunca é removido' },
    { icon: 'swords', label: 'Itens = ações', value: 'Botas movem, espada batalha, tocha explora, besta ataca, martelo repara/cria' },
    { icon: 'trophy', label: 'Como pontua', value: 'Relações, Tarefas, ruínas (1 PV), itens artesanais e Infâmia' },
    { icon: 'heart-handshake', label: 'Relações', value: 'Indiferente → Aliado. Remover 1 guerreiro de facção não Hostil a torna Hostil' },
    { icon: 'package', label: 'Mochila', value: 'Limite de 6 itens + 2 por bolsa; itens danificados ocupam espaço' }
  ],
  summary: [
    'O Malandro é um motor de pontos que não precisa governar: a mesa tem de gastar ações reais para te atrasar. Ele anda pelas florestas, explora ruínas, ajuda facções, completa tarefas e muda de lado conforme a fama compensa.',
    'Seu plano é juntar uma economia de itens e transformá-la em pontos: Ajuda sobe relações, ruínas e Tarefas dão PV, e Hostilidade seletiva rende Infâmia. Se você gosta de improvisar, fazer várias ações por turno e não carregar exército, é a sua facção.'
  ],
  openings: [
    { icon: 'search', title: 'Planeje a rota das ruínas', text: 'Antes do turno 1, escolha uma floresta perto de uma ruína e de clareiras com facções úteis. A Tocha é o gargalo das ruínas: dano, exaustão ou rota ruim travam Explorar e sua renda.' },
    { icon: 'heart-handshake', title: 'Faça a primeira Ajuda barata', text: 'A primeira melhora de relação costuma custar só 1 Ajuda e é o ponto mais barato do jogo. Comece a Ajudar quem desacelera o jogo e quiser comprar seus itens artesanais.' },
    { icon: 'compass', title: 'Escolha parceiros e inimigos', text: 'Defina 1–2 parceiros e 1–2 inimigos e planeje cada passo de relação em um turno (1, 2 ou 3 Ajudas). Depois de Aliado, cada Ajuda rende 2 PV.' }
  ],
  beginner: {
    intro: 'Um plano simples para as primeiras partidas: ande pelo mapa, junte itens, explore ruínas e faça boas ações — sem se preocupar em brigar cedo.',
    goal: 'Você ganha PV explorando ruínas (1 PV por item), completando Tarefas, subindo relações com Ajuda e criando itens. Chegue aos 30 PV — Hostilidade seletiva rende pontos extras, mas não é obrigatória.',
    steps: [
      { icon: 'compass', title: 'Escolha onde começar', text: 'Comece numa floresta perto de uma ruína e de clareiras com facções. Seu primeiro objetivo é explorar ruínas com a Tocha e conseguir um Martelo para criar itens.' },
      { icon: 'heart-handshake', title: 'Faça fama com Ajuda', text: 'Use Ajuda para entregar cartas do naipe da clareira e subir sua relação com as facções. A primeira melhora costuma ser barata e, quando a relação chega a Aliado, cada Ajuda vale 2 PV.' },
      { icon: 'package', title: 'Complete Tarefas e cuide dos itens', text: 'Exaura os itens pedidos pelas Tarefas para pontuar e compre Tarefas novas. Mantenha sempre Botas para andar, Tocha para explorar e pelo menos uma Espada para não ficar indefeso.' }
    ],
    priority: [
      'No começo de cada turno, pergunte qual item você precisa para pontuar e vá atrás dele.',
      'Explore ruínas sempre que puder: é o jeito mais garantido de ganhar PV e itens.',
      'Ajudar quase sempre rende algo — relação, item artesanal ou carta; escolha as facções que estão por perto.',
      'Não gaste sua última Espada e não encerre o turno numa clareira onde atacar seja barato.'
    ],
    vs: {
      marqueses: 'Atrase o avanço dos gatos se for fácil, mas aproveite que eles estão em todo lugar: Ajudar os Marqueses é fácil e sobe a sua relação.',
      rapinas: 'Se o Decreto delas exigir Recrutar num naipe, ataque o único ninho desse naipe: sem ele, o Decreto pode falhar e elas caem em Tumulto.',
      alianca: 'Cuidado com Revoltas na clareira do seu peão — elas danificam até 3 itens seus. Se ficar Hostil com a Aliança, remover simpatia ou bases em batalha rende Infâmia.',
      ribeirinhos: 'Você paga com itens exauridos e não pode comprar Mercenários. Compre só o serviço que resolve o seu turno agora — uma carta ou um Bote — para não gastar ações à toa.',
      lagartos: 'Use a Besta para remover um guerreiro Lagarto sem batalha: assim ele não vira acólito. Eles não podem Converter o seu peão.',
      toupeiras: 'Bata em construções expostas do Ducado com a Besta ou em batalha para acionar o Preço da Derrota — derrubar uma construção faz eles perderem um ministro e uma coroa.'
    }
  },
  win: {
    signals: [
      'Você tem 2+ relações em Aliado ou perto disso.',
      'Sua mochila tem espadas para atacar e itens de sobra para reanimar todo turno.',
      'Você sabe qual item é o gargalo do próximo turno e já está roteando para consegui-lo.',
      'Passou dos 20 PV e ainda tem uma Tarefa de 3+ pontos, uma relação quase fechada ou uma Ajuda aliada pronta.'
    ]
  },
  tips: [
    'Planeje a rota das ruínas antes do turno 1. No começo de cada turno, pergunte qual único item cria a próxima linha de pontuação e vá atrás dele.',
    'A Tocha é o gargalo das ruínas; Martelo destrava a criação; Chá, Moeda e Bolsa dão economia; Botas dão ritmo; Espada e Besta impõem respeito.',
    'Proteja sua última Espada não danificada: sem espada você é indefeso. Repare com Martelo quando puder.',
    'Ajudar é a ação mais versátil: entregue carta do naipe da clareira, suba relação e, se quiser, pegue um item artesanal. Depois de Aliado, cada Ajuda rende 2 PV.',
    'Ajudar uma facção Hostil ainda serve para pegar um item artesanal, mas a relação continua Hostil. Você também pode formar coalizão com ela — o marcador vai para "Indiferente".',
    'A Infâmia dá +1 PV por peça de facção Hostil removida em batalha no seu turno, exceto o guerreiro que tornou a facção Hostil.',
    'Use o Deslizar do Amanhecer para entrar em clareira Hostil sem pagar a Bota extra e ignorar Armadilhas.',
    'Descansar na floresta só vale se o turno renovado render um surto grande. Não encerre turno indefeso onde atacar seja barato.',
    'A Bolsa evita perdas por limite de itens (6 + 2 por Bolsa) depois de grandes turnos de exploração e Ajuda.',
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
      'Tarefas: exaure os 2 itens de uma tarefa do naipe da clareira; pontue 1 PV por carta de tarefa que você possua do mesmo naipe (incluindo a nova), ou compre 2 cartas. Depois, compre uma nova tarefa.',
      'Criar ou reparar (martelo, H): exaure 1 martelo para mover um item danificado para a mochila ou trilha correspondente (sem mudar de lado), ou jogue uma carta da mão e exaure o martelo para criar o efeito. Todos os seus martelos valem o naipe da clareira.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Se estiver numa floresta, repare todos os itens danificados (mova-os para a mochila ou trilha correspondente, com a frente para cima).',
      'Compre 1 carta, mais 1 por cada besta (X) voltada para cima na sua trilha; depois descarte até ficar com 5.',
      'Verifique a capacidade: mochila + itens danificados não podem passar de 6 + 2 por bolsa (B) voltada para cima. Devolva o excesso à caixa.'
    ] }
  ],
  mistakes: [
    { title: 'Jogar só missões solo', text: 'As melhores partidas combinam ruínas, Ajuda, criação, Hostilidade seletiva e batalhas oportunistas. Tarefas são complemento, a menos que você tenha se construído para elas.' },
    { title: 'Achar que Hostil fecha todas as portas', text: 'Hostil impede subir relação por Ajuda, mas você ainda pode Ajudar para pegar item artesanal e formar coalizão (que move a relação para "Indiferente").' },
    { title: 'Entrar em clareira Hostil sem botas extras', text: 'Entrar em clareira com qualquer guerreiro Hostil custa 1 bota adicional — a menos que você use o Deslizar do Amanhecer.' },
    { title: 'Gastar a última espada ou terminar indefeso', text: 'Sem nenhuma Espada não danificada você é indefeso e não causa dano em batalha. Evite encerrar turnos onde atacar seja barato.' },
    { title: 'Descansar por qualquer coisa', text: 'Descanso na floresta só vale quando o turno renovado rende um surto grande. Reparos pequenos desperdiçam sua maior vantagem.' },
    { title: 'Acumular itens além do limite', text: 'A mochila mais os itens danificados só guardam 6 + 2 por bolsa. No Anoitecer, o excesso volta para a caixa.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'medio', text: 'Atrase Explorar se o espaço liberado der uma construção imediata aos Marqueses. Eles estão em todo lugar e são fáceis de Ajudar: use isso para subir relação e pegar itens artesanais.' },
    { vs: 'rapinas', risk: 'medio', text: 'Desvie das rotas de Batalha cedo. Se puder, bata no único ninho de um naipe que o Decreto exige para Recrutar. Contra o Funileiro, esconda as criações-chave numa coluna do Decreto que você consiga manter legal.' },
    { vs: 'alianca', risk: 'baixo', text: 'Simpatia isolada é PV fácil e ainda dispara Ultraje; prefira bases que cobrem imposto dos seus rivais. Lembre que revolta embaixo do peão danifica até 3 itens dele.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Compre cartas antes de reanimar seus itens, mas saiba que você nunca pode comprar Mercenários. Você paga com itens exauridos: pese o custo em ações antes de comprar.' },
    { vs: 'lagartos', risk: 'medio', text: 'Eles não podem Converter você. Ataque o último guerreiro de guarda de um jardim com a besta para não alimentar acólitos com a Vingança.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Bata numa construção para acionar o Preço da Derrota e numa toupeira isolada se isso tirar do Ducado uma clareira de que ele precisa para Influenciar. Túneis podem ser removidos; a Toca é intocável.' }
  ],
  extras: {
    title: 'Personagens da caixa base',
    icon: 'users',
    intro: 'O personagem define seus itens iniciais e sua ação especial (ativada com 1 tocha). A caixa base traz três; as expansões adicionam outros.',
    items: [
      { name: 'Ladrão', badge: 'Botas, tocha, chá, espada', icon: 'footprints', text: 'Roubo: exaure 1 tocha para pegar uma carta aleatória da mão de um jogador na sua clareira. Ótimo para alimentar Tarefas e Ajudas.' },
      { name: 'Funileiro', badge: 'Botas, tocha, bolsa, martelo', icon: 'package', text: 'Dia de Trabalho: exaure 1 tocha para pegar do descarte uma carta do naipe da sua clareira (ou de pássaro, sempre).' },
      { name: 'Andarilho', badge: 'Botas, tocha, moeda, espada', icon: 'compass', text: 'Esconderijo: exaure 1 tocha para reparar até 3 itens e encerrar o Dia imediatamente, indo para o Anoitecer.' }
    ],
    note: 'Na Preparação Avançada, a carta de personagem revelada aleatoriamente ao lado da carta de preparação do Malandro deve ser usada por quem escolher a facção.'
  },
  next: 'ribeirinhos'
});
