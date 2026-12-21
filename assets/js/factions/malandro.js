// Malandro (o Vagabundo) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'malandro',
  name: 'Malandro',
  alias: 'o Vagabundo',
  box: 'base',
  emblem: 'raccoon',
  color: { base: '#E0BF8E', ink: '#76522C', emblem: '#CBA56E', hero: '#282015' },
  role: 'Aventura e oportunismo',
  pitch: 'O Malandro não tem exército nem clareias: tem um peão, uma mochila de itens e a simpatia (ou o medo) de todo mundo. Ele ajuda, explora ruínas, completa tarefas e muda de lado conforme a fama compensa.',
  complexity: { level: 3, label: 'Média', note: 'Regras próprias e muitas ações por turno: o segredo é gerenciar itens e relações.' },
  winBrief: 'Ganhe PV melhorando relações com Ajuda, completando Tarefas, explorando ruínas e ganhando Infâmia ao remover peças de facções Hostis. Chegue aos 30 PV — ou forme uma coalizão em 4+ jogadores.',
  quick: [
    { icon: 'footprints', label: 'No mapa', value: '1 peão: não governa, não bloqueia e nunca é removido' },
    { icon: 'swords', label: 'Itens = ações', value: 'Botas movem, espada batalha, tocha explora, besta ataca, martelo repara/cria' },
    { icon: 'trophy', label: 'Como pontua', value: 'Relações, Tarefas, ruínas (1 PV), itens artesanais e Infâmia' },
    { icon: 'sunrise', label: 'Amanhecer', value: 'Reanima 3 itens + 2 por chá e desliza de graça para clareira ou floresta adjacente' },
    { icon: 'heart-handshake', label: 'Relações', value: 'Indiferente → Aliado. Remover 1 guerreiro de facção não Hostil a torna Hostil' },
    { icon: 'package', label: 'Mochila', value: 'Limite de 6 itens + 2 por bolsa; itens danificados ocupam espaço' }
  ],
  summary: [
    'O Malandro é um peão sozinho no mapa, começando numa floresta, com três tarefas na mesa e um punhado de itens. Ele não governa clareias, não bloqueia ninguém e nunca é removido: quando recebe dano, danifica um item por dano e ignora o excedente. Se um efeito remover todas as peças inimigas de uma clareira onde ele está, ele danifica 3 itens.',
    'Itens são ações. Botas (M) movem — e exigem 1 bota extra para entrar em clareira com guerreiros Hostis. Espada (S) inicia batalha, e seu dano máximo é o número de espadas não danificadas. Tocha (F) explora ruínas (1 PV e um item) ou ativa a ação especial do seu personagem. Besta (X) remove 1 guerreiro inimigo na sua clareira ou, se não houver, uma construção ou marcador. Martelo (H) repara um item ou cria uma carta da mão. Qualquer item pode ser exaurido para Ajudar.',
    'Ajudar é entregar uma carta do naipe da sua clareia a uma facção presente ali (mesmo Hostil) e, opcionalmente, pegar um item artesanal dela. Se a facção não for Hostil, a relação sobe um passo e rende PV na hora — e chegar a Aliado traz vantagens: Ajudar rende 2 PV, você pode mover guerreiros aliados com você e tratá-los como seus em batalha. Mas cuidado: remover o primeiro guerreiro de uma facção não Hostil a torna Hostil imediatamente.',
    'Contra facções Hostis, cada peça removida em batalha no seu turno rende +1 PV de Infâmia (exceto o guerreiro que tornou a facção Hostil). No Amanhecer você reanima 3 itens + 2 por chá e pode deslizar de graça para uma clareira ou floresta adjacente; nas florestas, repara todos os itens danificados no início do Anoitecer. E há as Tarefas: exaure os 2 itens pedidos para pontuar 1 PV por tarefa já feita do mesmo naipe (incluindo a nova) ou comprar 2 cartas.'
  ],
  win: {
    intro: 'O Malandro não cresce no mapa: cresce na mochila e na mesa. Cada relação e cada tarefa é um degrau.',
    phases: [
      { icon: 'compass', title: '1. Fazer fama (0–8 PV)', text: 'Comece explorando a ruína mais próxima, faça Ajudas para subir relações baratas e cumpra tarefas de naipes repetidos. A primeira melhora de relação costuma custar só 1 Ajuda: é o ponto mais barato do jogo.' },
      { icon: 'heart-handshake', title: '2. Escolher lados (8–20 PV)', text: 'Decida em quem confiar: chegar a Aliado com uma facção rende bons PV e guerreiros extras em batalha. Ao mesmo tempo, Hostilizar quem está na frente rende Infâmia a cada peça removida em batalha.' },
      { icon: 'crown', title: '3. Lenda ou coalizão (20–30 PV)', text: 'No fim, alterne tarefas, relações e ataques a facções Hostis. Em partidas de 4+ jogadores, se o último colocado estiver muito atrás, uma coalizão com Domínio pode ser o caminho mais curto para a vitória compartilhada.' }
    ],
    signals: [
      'Você tem 2+ relações em Aliado ou perto disso, e tarefas de naipes repetidos na mesa.',
      'Sua mochila tem espadas suficientes para atacar e itens de sobra para reanimar todo turno.',
      'Há pelo menos uma facção Hostil com construções e guerreiros ao seu alcance.',
      'Você já passou dos 20 PV e ainda tem uma Tarefa de 3+ pontos ou uma relação quase fechada.'
    ]
  },
  map: {
    intro: 'O Malandro é o único que entra nas florestas — e é de lá que ele desliza para o melhor lugar a cada turno.',
    points: [
      { icon: 'trees', title: 'Comece pela floresta', text: 'Você escolhe qualquer floresta para começar. Prefira uma ao lado de uma ruína e de clareias com facções que valham a pena ajudar.' },
      { icon: 'search', title: 'Ruínas', text: 'Cada ruína esconde um item: explore com a tocha para ganhar 1 PV e um item novo. Quanto antes você tiver mais itens, mais ações por turno.' },
      { icon: 'users', title: 'Clareias movimentadas', text: 'Ajudar exige que a facção esteja na sua clareia, e atacar Hostis rende mais onde há construções. Fique perto do conflito, não nos cantos vazios.' },
      { icon: 'campfire', title: 'Florestas', text: 'No início do Anoitecer, se estiver numa floresta, você repara todos os itens danificados. Use florestas como "posto de cura" depois de uma briga.' }
    ]
  },
  tips: [
    'Reanime 3 itens + 2 por chá todo Amanhecer: chá é ação extra disfarçada.',
    'Deslizar de graça para uma floresta ao lado de uma ruína é um ótimo começo de turno.',
    'Ajudar é a ação mais versátil: sobe relação, rende PV e ainda pode render item artesanal.',
    'Só remova o primeiro guerreiro de uma facção não Hostil se você realmente quiser aquela facção como Hostil.',
    'A Infâmia só vale para peças de facções que já eram Hostis antes da batalha — o guerreiro que as tornou Hostis não conta.',
    'A mochila tem limite de 6 itens + 2 por bolsa; no Anoitecer, devolva o excesso.',
    'Cada Tarefa do mesmo naipe vale 1 PV extra: junte tarefas de coelhos, por exemplo, e pontue em bolo.',
    'Em 4+ jogadores, fique de olho no último colocado: uma coalizão pode valer mais que correr sozinho.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Reanimar: vire 2 itens exauridos para cima por cada chá (T) na trilha, depois mais 3 itens.',
      'Deslizar (opcional): mova-se para uma clareira ou floresta adjacente sem gastar botas — mesmo entrando em clareira Hostil.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Mover: exaure 1 botas (M) — +1 botas se o destino tiver guerreiros Hostis. Da floresta, só se move para clareira adjacente.',
      'Batalhar: exaure 1 espada (S). Dano máximo = espadas não danificadas; você é indefeso sem espadas.',
      'Explorar: exaure 1 tocha (F) na clareira com ruína — pegue o item e ganhe 1 PV; se for o último, remova a ruína.',
      'Atacar (besta, X): exaure 1 besta para remover 1 guerreiro inimigo na sua clareira ou, se não houver, uma construção ou marcador.',
      'Ajudar: exaure qualquer item e dê 1 carta do naipe da clareia a uma facção presente; opcionalmente pegue 1 item artesanal dela.',
      'Tarefas: exaure os 2 itens de uma tarefa do naipe da clareia e pontue 1 PV por tarefa já feita do mesmo naipe, ou compre 2 cartas.',
      'Martelo (H): exaure para reparar 1 item danificado ou criar uma carta da mão (todos os seus martelos valem o naipe da clareia).'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Se estiver numa floresta, repare todos os itens danificados.',
      'Compre 1 carta, mais 1 se a moeda (C) estiver disponível e não danificada.',
      'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.',
      'Devolva itens da mochila até o limite de 6 + 2 por bolsa.'
    ] }
  ],
  mistakes: [
    { title: 'Esquecer que todo item ajuda', text: 'Você não precisa de um item específico para Ajudar: qualquer item exaurido serve.' },
    { title: 'Hostilizar todo mundo', text: 'Cada facção Hostil fecha a porta das relações e das coalizões. Escolha bem quem vira inimigo.' },
    { title: 'Entrar em clareia Hostil sem botas extras', text: 'Entrar em clareia com qualquer guerreiro Hostil custa 1 bota adicional.' },
    { title: 'Acumular itens além do limite', text: 'A mochila só guarda 6 + 2 por bolsa. No Anoitecer, o excesso volta para a caixa.' },
    { title: 'Ignorar as tarefas', text: 'Tarefas são pontos "de graça" enquanto você faz o que já ia fazer.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'medio', text: 'Muitos guerreiros e construções: ótimo para Infâmia se você Hostilizar, mas atacar uma facção não Hostil a torna Hostil na hora. Ajudar os Marqueses costuma ser fácil — eles estão em todo lugar.' },
    { vs: 'rapinas', risk: 'medio', text: 'As Rapinas espalham ninhos e guerreiros; uma facção Hostil com muitos ninhos é uma mina de Infâmia. Só tome cuidado com suas próprias espadas: sem nenhuma não danificada, você fica indefeso.' },
    { vs: 'alianca', risk: 'baixo', text: 'A Guerrilha da Aliança dói em quem a ataca, e o peão do Malandro não dispara Ultraje ao se mover. Você pode remover simpatia com a besta sem batalhar — e sem sofrer dano.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Eles adoram vender serviços, mas não vendem para o Malandro: você não pode comprar Mercenários. Por outro lado, proteger os entrepostos deles (ou atacá-los) rende boas relações ou Infâmia.' },
    { vs: 'lagartos', risk: 'medio', text: 'Jardins são construções: se você Hostilizar os Lagartos, ataque jardins com a besta ou em batalha. As conspirações de Conversão e Cruzada não mexem com o seu peão.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Túneis não são construções nem marcadores, então não rendem Infâmia. As construções do Ducado, sim — e removê-las rende o PV normal por construção mais a Infâmia, se a facção já for Hostil.' }
  ],
  extras: {
    title: 'Personagens da caixa base',
    icon: 'users',
    intro: 'O personagem define seus itens iniciais e sua ação especial (ativada com 1 tocha). A caixa base traz três; as expansões adicionam outros.',
    items: [
      { name: 'Ladrão', badge: 'Botas, tocha, chá, espada', icon: 'footprints', text: 'Roubo: exaure 1 tocha para pegar uma carta aleatória da mão de um jogador na sua clareia. Ótimo para alimentar Tarefas e Ajudas.' },
      { name: 'Funileiro', badge: 'Botas, tocha, bolsa, martelo', icon: 'package', text: 'Dia de Trabalho: exaure 1 tocha para pegar do descarte uma carta do naipe da sua clareia (ou de pássaro, sempre). Excelente para achar a carta exata que falta.' },
      { name: 'Andarilho', badge: 'Botas, tocha, moeda, espada', icon: 'compass', text: 'Esconderijo: exaure 1 tocha para reparar até 3 itens e encerrar o Dia imediatamente, indo para o Anoitecer. Um "reset" no meio do turno — ótimo quando os itens acabam.' }
    ],
    note: 'As expansões trazem outros personagens (como o Vagabundo, que instiga batalhas entre outros jogadores). Aqui ficam só os da caixa base.'
  },
  next: 'ribeirinhos'
});
