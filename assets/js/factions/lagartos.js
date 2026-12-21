// Lagartos Cultistas (os Lagartos) — facção da expansão Ribeirinha.
window.ROOT_FACTIONS.push({
  id: 'lagartos',
  name: 'Lagartos Cultistas',
  alias: 'os Lagartos',
  box: 'ribeirinha',
  emblem: 'lizard',
  color: { base: '#CDA6EF', ink: '#5D3886', emblem: '#B88CE2', hero: '#22172F' },
  role: 'Rituais e fé',
  pitch: 'Os Lagartos não lutam com números: rezam. Cada carta revelada vira um ritual, os descartes de todo mundo alimentam as Almas Perdidas e os jardins fincam o domínio dos fiéis. São uma economia de naipes com mecânica de vingança: deixam o mapa cada vez mais incômodo e transformam ataques em vantagem.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'O básico é simples, mas o timing é traiçoeiro: depende do descarte alheio, do Pária e de proteger jardins que sustentam compra, pontuação e governo.' },
  profile: [5, 2, 4, 3, 5],
  mantra: 'Cuide dos jardins. Direcione o Pária.',
  winBrief: 'Construa jardins, pontue com rituais e controle o Pária. Cada jardim do naipe do Pária fabrica itens no Anoitecer, e o segundo jardim de um naipe aumenta suas compras.',
  setup: {
    intro: 'Preparação Padrão dos Lagartos Cultistas (manual, 10.3). Um jardim inicial no canto, guerreiros nas clareiras vizinhas e o Pária escolhido antes de a fé se espalhar.',
    steps: [
      { title: 'Receba guerreiros', text: 'Forme um suprimento de 25 guerreiros ao seu lado.' },
      { title: 'Posicione os guerreiros e o jardim inicial', text: 'Coloque 4 guerreiros e 1 jardim do naipe impresso correspondente numa clareira de canto que não seja a clareira inicial de outro jogador e, se possível, diagonalmente oposta a uma clareira inicial. Essa é a sua clareira inicial. Depois, coloque 1 guerreiro em cada clareira adjacente.' },
      { title: 'Escolha o Pária', text: 'Posicione o marcador de Pária em qualquer naipe na seção Pária do seu tabuleiro de facção.' },
      { title: 'Complete as trilhas de jardins', text: 'Posicione os 14 jardins restantes nos espaços correspondentes das trilhas de jardins, da direita para a esquerda.' }
    ],
    advanced: 'As dicas de estratégia deste guia foram inspiradas em um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Os passos acima seguem a Preparação Padrão do manual — na Avançada (Apêndice A), as clareiras iniciais e as mãos mudam, e cada facção prepara a partir de uma carta de preparação.'
  },
  quick: [
    { icon: 'trophy', label: 'Como pontua', value: 'Rituais de Pontuar (trilha de jardins do naipe) e construções/marcadores inimigos removidos' },
    { icon: 'eye', label: 'Pária', value: 'Naipe mais comum nas Almas Perdidas (sem pássaros). Se repetir ou empatar, fica Odiado — conspirações custam 1 acólito a menos' },
    { icon: 'layers', label: 'Rituais no Dia', value: 'Revele cartas da mão: Construir, Recrutar, Pontuar ou Sacrificar' },
    { icon: 'shield', label: 'Peregrino', value: 'Você governa qualquer clareira com seu jardim — e isso supera os Lordes da Floresta das Rapinas' },
    { icon: 'swords', label: 'Vingança', value: 'Guerreiro seu removido DEFENDENDO vira acólito, não volta ao suprimento' },
    { icon: 'feather', label: 'Ódio aos Pássaros', value: 'Pássaros não são curingas nos rituais (mas são ótimos para Sacrificar)' },
    { icon: 'heart-handshake', label: 'Motor', value: 'Jardins + qualidade da mão: o 2º jardim do mesmo naipe dá +1 compra; perdeu um jardim? Descarte aleatório' }
  ],
  summary: [
    'Os Lagartos Cultistas são uma economia de naipes com mecânica de vingança. Eles deixam o mapa cada vez mais incômodo e depois transformam ataques em vantagem. Seu ritmo vem dos jardins e da qualidade da mão: um jardim perdido pode custar compra, pontuação e a regra de governo que torna o próximo turno possível. Sempre que alguém gasta ou descarta uma carta, ela vai para as Almas Perdidas, e é de lá que sai o Pária: o naipe mais comum no monte, ignorando pássaros. Se o mesmo naipe se repetir — ou se não houver maioria absoluta — o Pária fica Odiado, e suas conspirações ficam 1 acólito mais baratas.',
    'Seu motor principal é o Dia: revele qualquer quantidade de cartas da mão e faça um ritual para cada uma, em qualquer ordem. Construir coloca um jardim numa clareira que você governa e que combine com a carta (você governa qualquer clareira com jardim, mesmo contra os Lordes das Rapinas); Recrutar coloca um guerreiro numa clareira do naipe; Pontuar gasta a carta revelada para marcar os PVs acima do espaço de jardim vazio mais à direita da trilha daquele naipe — no máximo uma vez por rodada por naipe; e Sacrificar troca uma carta de pássaro por um acólito. As cartas reveladas voltam para a mão no Anoitecer; as usadas para Pontuar já foram gastas nas Almas Perdidas.',
    'No Amanhecer, ajuste o Pária, descarte as Almas Perdidas e gaste acólitos em conspirações em clareiras do naipe do Pária: Cruzada (2 acólitos: inicie uma batalha numa clareira Pária ou mova pelo menos um guerreiro de uma clareira Pária e, se quiser, batalhe no destino — o movimento segue a regra normal de governo na origem ou no destino); Conversão (2 acólitos: substitua 1 guerreiro inimigo por 1 seu); e Santificação (3 acólitos: substitua 1 construção inimiga por 1 jardim do naipe correspondente). Se o Pária estiver Odiado, cada conspiração custa 1 acólito a menos.',
    'Os acólitos são seu orçamento de ameaça: Convert e Crusade custam 2, Santificação custa 3, e o Pária Odiado reduz cada custo em 1. A ameaça pode valer mais que o gasto — guarde acólitos para uma jogada que vire o governo de uma clareira, proteja um jardim ou atrase o líder. Se a Conversão te der governo, construa com um espaço livre e uma carta do naipe para economizar 1 acólito. Use Cruzada para mover de uma clareira Pária a uma adjacente de qualquer naipe e batalhar lá se valer a pena. A Vingança paga quando seus guerreiros são removidos defendendo: eles viram acólitos em vez de voltar ao suprimento. Ainda assim, guarde jardins de pontuação com cerca de 3 guerreiros de base e some guardas se os rivais puderem batalhar duas vezes ou causar dano extra.',
    'A geometria dos jardins importa: um par de jardins numa clareira segura de 2 espaços sustenta a pontuação. Se uma Revolta, uma Bomba ou uma turba puder apagar os dois de uma vez, divida o par. Clareiras de 2 espaços adjacentes mantêm o motor conectado e dão alvos úteis para Recrutar e Cruzada. Um único jardim já trava o governo com o Peregrino: use-o para cortar rota de madeira, negar uma relíquia ou ancorar Domínio. Teste um jardim isolado pela compra, pontuação ou governo: construa se conseguir nomear o que ele destrava. E lembre do Medo dos Fiéis: cada jardim removido força um descarte aleatório e pode custar compra e o próximo Pontuar.',
    'Depois que o motor estiver seguro, mire 4+ PV por turno; use conspirações para atrasar o líder enquanto Pontua e Cria. Ative Domínio só se conseguir segurar a resposta da mesa, porque você precisa governar o que a carta exige no começo do seu próximo Amanhecer. Pássaros alimentam Sacrifício ou reivindicam cartas de Domínio de naipe disponíveis; guarde um se o Sacrifício repetível valer mais. Conte até 30 somando as peças removidas no Amanhecer, um Pontuar por naipe no Dia e as criações que o Pária atual permite no Anoitecer. Se perder um jardim, reconstrua para ganhar se der: priorize o jardim que permite Pontuar até 30 neste turno; caso contrário, restaure o par que destrava a compra e apoie-se no naipe reserva se tiver perdido as cartas para reconstruir. Revele uma carta útil de criação para Construir ou Recrutar e crie-a no Anoitecer se o Pária permitir. Mantenha o motor pontuando enquanto a mesa atrasa o líder — partidas longas recompensam turnos estáveis.'
  ],
  win: {
    intro: 'Os Lagartos crescem como raízes: primeiro um par de jardins que pontua e compra, depois Pária e conspirações a seu favor.',
    phases: [
      { icon: 'plant-seed', title: '1. Fincar os pés (0–8 PV)', text: 'Comece numa clareira de 2 espaços que combine com a sua mão, de preferência ao lado de outra clareira de 2 espaços de um naipe útil. Proteja o jardim inicial, recrute com rituais e mire o segundo jardim do mesmo naipe para ganhar +1 compra — guardando uma carta separada do naipe se quiser Pontuar naquele turno. Procure uma Santificação com Pária Odiado cedo para destravar a compra: se o novo jardim for cair antes do próximo turno, guarde os acólitos. Abra um segundo naipe quando conseguir defendê-lo e faça um par ali para somar compra e uma segunda frente confiável de pontuação.' },
      { icon: 'flame', title: '2. Rezar e pontuar (8–20 PV)', text: 'Conte as Almas Perdidas todo turno, ignorando pássaros: empate ou repetição deixa o naipe atual Odiado. Acompanhe os descartes como um volante — por exemplo, com Pária raposa e Almas em 2 raposas e 3 coelhos, Pontue raposa para empatar 3–3; se o empate se mantiver, raposa fica Odiada no próximo Amanhecer. Negocie naipes abertamente: ofereça pressionar um rival se outro puder gastar o naipe que você precisa. Troque um pássaro por uma carta de Domínio de naipe quando ela estiver disponível e use o naipe para Construir ou Pontuar. Guarde acólitos para a próxima clareira elegível que ofereça um alvo melhor e faça sua Santificação num lugar que você consiga segurar, a menos que a troca vença ou pare um turno descontrolado.' },
      { icon: 'crown', title: '3. Colher almas (20–30 PV)', text: 'Com jardins em 2–3 naipes, cada turno rende 4+ PV e criações. Isca batalhas para longe dos jardins-chave: a Vingança paga quando seus guerreiros são removidos defendendo. Ative Domínio só se conseguir segurar a resposta da mesa e governar o que a carta exige no começo do próximo Amanhecer. Conte até 30 somando as peças removidas no Amanhecer, um Pontuar por naipe no Dia e as criações que o Pária atual permite no Anoitecer. Se um jardim cair, priorize o que permite Pontuar até 30 neste turno; senão, restaure o par que destrava a compra. Mantenha o motor pontuando enquanto a mesa atrasa o líder.' }
    ],
    signals: [
      'Você tem 2+ jardins em naipes diferentes e pelo menos 2 acólitos para conspirações.',
      'O Pária está Odiado num naipe em que você tem jardim — ou você já sabe qual será o próximo Pária.',
      'Você faz pelo menos 2 rituais de Pontuar por turno em naipes diferentes.',
      'Seus jardins de pontuação têm cerca de 3 guerreiros de guarda e a mesa evita atacá-los por causa da Vingança.',
      'Você tem um par de jardins em clareira segura (ou dividido de propósito) e uma carta de criação para o Anoitecer.'
    ]
  },
  map: {
    intro: 'Os jardins são seus castelos: escolha clareiras de 2 espaços, perto do canto e fáceis de defender, e trate o Pária como um volante que você ajuda a girar.',
    points: [
      { icon: 'tree-deciduous', title: 'Clareiras de 2 espaços', text: 'Comece numa clareira de 2 espaços que combine com a mão, de preferência ao lado de outra clareira de 2 espaços de naipe útil. Um par de jardins numa clareira segura sustenta a pontuação; se uma Revolta, Bomba ou turba puder apagar os dois, divida o par. Clareiras de 2 espaços adjacentes mantêm o motor conectado e dão alvos para Recrutar e Cruzada.' },
      { icon: 'eye', title: 'Onde o Pária manda', text: 'Suas conspirações só funcionam em clareiras do naipe do Pária. Conte as Almas Perdidas todo turno ignorando pássaros e planeje o próximo Pária: empate ou repetição deixa o naipe atual Odiado. Tenha presença e guerreiros nas clareiras que podem virar Pária.' },
      { icon: 'map-pin', title: 'Um jardim já trava o governo', text: 'Com o Peregrino, um único jardim governa a clareira. Use isso para cortar rota de madeira, negar uma relíquia ou ancorar Domínio. Jardins isolados podem ser testados pela compra, pontuação ou governo: construa se conseguir nomear o que ele destrava. Clareiras iniciais de canto e suas vizinhas são mais fáceis de guardar.' },
      { icon: 'layers', title: 'Almas Perdidas e Domínio', text: 'Todo mundo alimenta as Almas Perdidas quando gasta ou descarta cartas. Acompanhe os descartes como um volante: com Pária raposa e Almas em 2 raposas e 3 coelhos, Pontue raposa para empatar 3–3; se o empate se mantiver, raposa fica Odiada no próximo Amanhecer. Troque um pássaro por uma carta de Domínio de naipe quando estiver disponível e use o naipe para Construir ou Pontuar.' },
      { icon: 'shield', title: 'Guarda dos jardins', text: 'Use cerca de 3 guerreiros como base de guarda nos jardins que pontuam; some guardas se os rivais puderem batalhar duas vezes ou causar dano extra. Lembre da Vingança: guerreiros removidos defendendo viram acólitos. E cuidado com o Medo dos Fiéis: cada jardim removido força um descarte aleatório da mão.' }
    ]
  },
  tips: [
    'Comece numa clareira de 2 espaços que combine com a sua mão, de preferência ao lado de outra clareira de 2 espaços de um naipe útil.',
    'Construa um segundo jardim do mesmo naipe para ganhar +1 compra e guarde uma carta separada desse naipe se quiser Pontuar naquele turno.',
    'Abra um segundo naipe quando conseguir defendê-lo; faça um par ali para somar compra e uma segunda frente confiável de pontuação.',
    'Procure uma Santificação com Pária Odiado cedo para destravar a compra. Se o novo jardim for cair antes do próximo turno, guarde os acólitos.',
    'Conte as Almas Perdidas todo turno, ignorando pássaros: empate ou repetição deixa o naipe atual Odiado. Acompanhe os descartes como um volante para prever o próximo Pária.',
    'Negocie naipes abertamente: ofereça pressionar um rival se outro puder gastar o naipe que você precisa.',
    'Troque um pássaro por uma carta de Domínio de naipe quando ela estiver disponível e use o naipe para Construir ou Pontuar. Pássaros não são curingas nos rituais, mas são ótimos para Sacrificar.',
    'Acólitos são orçamento de ameaça: Convert e Cruzada custam 2, Santificação custa 3, e o Pária Odiado reduz cada custo em 1. A ameaça pode valer mais que o gasto.',
    'Use Cruzada para mover de uma clareira Pária a uma adjacente de qualquer naipe (respeitando o governo na origem ou no destino) e batalhar lá se valer a pena. Isca batalhas para longe dos jardins-chave.',
    'Guarde jardins de pontuação com cerca de 3 guerreiros de base e some guardas se os rivais puderem batalhar duas vezes ou causar dano extra.',
    'Mire 4+ PV por turno quando o motor estiver seguro; use conspirações para atrasar o líder enquanto Pontua e Cria.',
    'Ative Domínio só se conseguir segurar a resposta da mesa: você precisa governar o que a carta exige no começo do próximo Amanhecer.',
    'Perdeu um jardim? Cada jardim removido força um descarte aleatório e pode custar compra e o próximo Pontuar. Priorize o jardim que permite Pontuar até 30 neste turno; senão, restaure o par que destrava a compra.',
    'Revele uma carta útil de criação para Construir ou Recrutar e crie-a no Anoitecer se o Pária permitir.',
    'Conte até 30: some as peças removidas no Amanhecer, um Pontuar por naipe no Dia e as criações que o Pária atual permite no Anoitecer.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Ajuste o Pária: olhe as Almas Perdidas ignorando pássaros. O naipe com a maior quantidade de cartas vira o novo Pária; se já era o Pária, vire o marcador para o lado Odiado. Se nenhum naipe tiver maioria absoluta, o marcador permanece onde está e vira para o lado Odiado, se ainda não estiver.',
      'Descarte as Almas Perdidas: descarte todas as cartas do baralho das Almas Perdidas para o monte de descarte (cartas de Domínio ficam disponíveis para serem tomadas).',
      'Conspirações (gaste acólitos, em qualquer ordem, quantidade e combinação, em clareiras do naipe do Pária): Cruzada (2) — inicie 1 batalha numa clareira Pária ou mova pelo menos 1 guerreiro de uma clareira Pária e, se quiser, batalhe no destino (o movimento segue a regra normal de governo); Conversão (2) — substitua 1 guerreiro inimigo por 1 seu; Santificação (3) — substitua 1 construção inimiga por 1 jardim do naipe correspondente. Se o Pária é Odiado, cada conspiração custa 1 acólito a menos.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Revele qualquer quantidade de cartas da mão e faça 1 ritual para cada carta revelada, em qualquer ordem, quantidade ou combinação. Cartas reveladas não podem ser usadas para outros propósitos durante o Dia.',
      'Construir (carta do naipe): coloque 1 jardim do naipe correspondente numa clareira que você governa e que combine com a carta revelada.',
      'Recrutar (carta do naipe): coloque 1 guerreiro numa clareira que combine com a carta revelada.',
      'Pontuar (gaste a mesma carta revelada, colocando-a nas Almas Perdidas): receba os PVs acima do espaço de jardim vazio mais à direita da trilha do naipe correspondente — no máximo 1× por rodada, por naipe.',
      'Sacrificar (carta de pássaro): coloque 1 guerreiro do suprimento no espaço de acólitos.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Retorne todas as cartas reveladas para a mão (as usadas para Pontuar já foram gastas).',
      'Criar: ative jardins cujo naipe impresso corresponda ao naipe do Pária.',
      'Compre 1 carta, mais 1 por bônus de compra revelado; descarte até ficar com 5.'
    ] }
  ],
  mistakes: [
    { title: 'Revelar cartas sem plano', text: 'Cada carta revelada só serve para um ritual naquele Dia e não pode ser usada para mais nada até o Anoitecer. Revele só o que vai usar.' },
    { title: 'Deixar jardins sem guarda', text: 'Jardins são suas únicas peças de controle. Com 1 guerreiro, qualquer ataque tira seu jardim — e você ainda descarta uma carta aleatória. Use cerca de 3 guerreiros como base e some guardas contra ataques múltiplos ou dano extra.' },
    { title: 'Ignorar as Almas Perdidas', text: 'Conte as Almas Perdidas todo turno, ignorando pássaros, e planeje o próximo Pária: empate ou repetição deixa o naipe atual Odiado. Acompanhe os descartes como um volante.' },
    { title: 'Abrir um segundo naipe cedo demais', text: 'Abra um segundo naipe só quando conseguir defendê-lo; faça um par ali para somar compra e pontuação. Se um jardim novo for cair antes do próximo turno, guarde os acólitos em vez de gastá-los.' },
    { title: 'Perseguir Domínio', text: 'Ative Domínio só se conseguir segurar a resposta da mesa: você precisa governar o que a carta exige no começo do próximo Amanhecer. Caso contrário, continue pontuando por rituais.' },
    { title: 'Gastar acólitos sem alvo ou pássaros como curinga', text: 'Acólitos são orçamento de ameaça: guarde para uma jogada que vire o governo, proteja um jardim ou atrase o líder. Pássaros não substituem naipes em rituais — use-os para Sacrificar ou para cartas de Domínio.' },
    { title: 'Esquecer a Vingança', text: 'Guerreiros removidos defendendo viram acólitos. Às vezes vale a pena iscar uma batalha longe dos jardins-chave para converter defensores em conspirações.' },
    { title: 'Perder um jardim e não ter plano de reconstrução', text: 'Cada jardim removido força um descarte aleatório e pode custar compra e o próximo Pontuar. Priorize o jardim que permite Pontuar até 30 neste turno; senão, restaure o par que destrava a compra.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Santifique um recrutador se isso custar uma compra aos Marqueses, ou uma construção numa rota de madeira importante. Verifique como é fácil para eles reconstruir. Eles têm muitos guerreiros e construções: mantenha 3 guerreiros de guarda por jardim e Emboscadas na mão contra ataques em massa.' },
    { vs: 'rapinas', risk: 'medio', text: 'Santifique o único ninho delas num naipe que o Decreto exige para Recrutar enquanto outro ninho ainda está de pé. Conte os descartes de naipe que vão para o Tumulto para prever o próximo Pária. Os Peregrinos são sua arma secreta: jardins governam mesmo contra os Lordes da Floresta.' },
    { vs: 'alianca', risk: 'medio', text: 'Santifique uma base que você consiga segurar para cortar oficiais e apoiadores do naipe. Pese o Ultraje antes de limpar simpatia. A Revolta remove todas as suas peças de uma clareira simpática, inclusive jardins: não deixe a Aliança juntar 2 apoiadores do naipe de um jardim seu e use conspirações para enfraquecer bases antes disso.' },
    { vs: 'malandro', risk: 'baixo', text: 'Use Cruzada se o dano aos itens puder forçar um descanso na floresta. Guarde jardins contra os pontos mais fáceis de um Malandro Hostil. O peão dele não pode ser convertido nem removido, então não conte com conspirações contra ele; o risco é ele atacar seus jardins com a besta ou em batalha — cada jardim removido custa uma carta aleatória.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Compre o naipe de que você precisa para Pontuar, ou Mercenários que garantam o governo para uma Construção — e pese os Fundos que você entrega a eles. Seus entrepostos e Fundos são alvos fáceis para Cruzada e Conversão, e uma Conversão bem colocada muda o controle de uma clareira ribeirinha.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Santifique uma construção para acionar o Preço da Derrota. Converta uma toupeira isolada quando isso tirar do Ducado uma clareira de que ele precisa para Influenciar. A Toca é intocável, mas o Ducado costuma ter poucos guerreiros em clareiras do Pária — e atacar jardins antes que eles governem suas clareiras de construção é essencial.' }
  ],
  extras: null,
  next: 'toupeiras'
});
