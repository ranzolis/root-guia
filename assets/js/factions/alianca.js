// Aliança da Floresta (a Rebelião) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'alianca',
  name: 'Aliança da Floresta',
  alias: 'a Rebelião',
  box: 'base',
  emblem: 'plant-seed',
  color: { base: '#B4D889', ink: '#3D6A2A', emblem: '#98C46B', hero: '#14261A' },
  role: 'Revolta e guerrilha',
  pitch: 'A Aliança não ocupa o mapa: cobra pedágio nas rotas que todo mundo precisa usar, espalha simpatia e transforma cada passo em falso dos opressores em revolta e ponto.',
  complexity: { level: 3, label: 'Média', note: 'Poucas peças no mapa, muitas decisões de timing: quando espalhar simpatia, quando revoltar e como gastar os oficiais.' },
  profile: [4, 2, 4, 4, 4],
  mantra: 'Cobre o movimento, acenda a revolta.',
  winBrief: 'Espalhe simpatia para cobrar Ultraje e pontuar na trilha, faça revoltas para colocar bases no mapa e use os oficiais à noite. Chegue aos 30 PV sem perder suas bases.',
  setup: {
    intro: 'Preparação Padrão da Aliança da Floresta (manual, 8.3). A Aliança começa com as bases no tabuleiro — o mapa é conquistado depois, com simpatia e revolta.',
    steps: [
      { title: 'Receba guerreiros', text: 'Forme um suprimento de 10 guerreiros ao seu lado.' },
      { title: 'Posicione as bases', text: 'Coloque as suas 3 bases nos locais correspondentes do seu tabuleiro de facção — ainda não no mapa.' },
      { title: 'Preencha a trilha de simpatia', text: 'Posicione os seus 10 marcadores de simpatia na trilha correspondente do seu tabuleiro de facção.' },
      { title: 'Receba apoiadores', text: 'Compre 3 cartas e coloque-as com o verso para cima como o seu baralho de apoiadores inicial.' }
    ],
    advanced: 'As dicas deste guia vêm de um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Os passos acima seguem a Preparação Padrão do manual.'
  },
  quick: [
    { icon: 'trophy', label: 'Como pontua', value: 'Simpatia (trilha), Revolta (1 PV por construção/marcador removido) e Organizar' },
    { icon: 'sunrise', label: 'No Amanhecer', value: 'Revolta e Distribuir Simpatia — as duas ações que gastam apoiadores' },
    { icon: 'layers', label: 'No Dia', value: 'Criar, Mobilizar e Treinar — sem limite de ações' },
    { icon: 'users', label: 'Oficiais', value: 'Cada oficial = 1 operação no Anoitecer (Mover, Batalhar, Recrutar ou Organizar)' },
    { icon: 'shield', label: 'Guerrilha', value: 'Defendendo, a Aliança causa o dano do dado MAIOR e o atacante do menor' }
  ],
  summary: [
    'A Aliança não ocupa o mapa normalmente: cobra nas rotas que os outros precisam usar e transforma resistência em inevitabilidade. Quem move guerreiros para uma clareira simpática ou remove simpatia paga o Ultraje; cada opressor que hesita já está jogando no seu ritmo.',
    'Você vence espalhando simpatia para pontuar na trilha e fazendo revoltas que colocam bases no mapa. Com poucas peças, seu verdadeiro território é psicológico: faça a mesa pagar para passar e escolha a clareira que ela não pode ignorar. Se você gosta de pressão e timing em vez de exércitos, é a sua facção.'
  ],
  openings: [
    { icon: 'plant-seed', title: 'Primeira simpatia', text: 'Semeie onde a ficha sobreviva até a Revolta e onde os oponentes precisem passar: ao lado de um ninho, túnel, corredor de madeira ou rota de ruína. A clareira da Torre da Guarda nunca recebe simpatia.' },
    { icon: 'castle', title: 'Primeira base', text: 'Guarde 2 apoiadores do naipe para a Revolta e segure uma carta do mesmo naipe na mão para Treinar o segundo oficial naquele turno. Revolte onde a base consiga sobreviver.' },
    { icon: 'users', title: 'Dois oficiais, depois três', text: 'Dois oficiais fazem a facção funcionar; três é o ponto ideal do meio de jogo. Treine o quarto ou quinto só por uma ação que você consiga nomear.' }
  ],
  win: {
    intro: 'A Aliança cresce em ondas: primeiro simpatia que sobrevive, depois a primeira base, depois um exército de oficiais.',
    phases: [
      { icon: 'plant-seed', title: '1. Semear (0–8 PV)', text: 'Semeie simpatia onde ela sobreviva e taxe rotas movimentadas. Mobilize as cartas que sobram, exceto as de criação premium, e prepare a primeira Revolta com 2 apoiadores do naipe.' },
      { icon: 'trees', title: '2. Enraizar (8–20 PV)', text: 'Revolte onde a base aguenta e os guerreiros podem agir na hora, com plano B se a clareira for limpa. Recrute para repor, Organize para pontuar e Batalhe só contra alvos de alto valor.' },
      { icon: 'flag', title: '3. Rebelar (20–30 PV)', text: 'A terceira base costuma ser um lance para ganhar agora ou uma isca. Guarde criações para fechar e não persiga Domínio. Conte 30 somando Revolta, Simpatia, Criar e Organizar.' }
    ],
    signals: [
      'Você tem 2+ bases no mapa e pelo menos 2 oficiais para o Anoitecer.',
      'Há 3+ simpatias no mapa, de preferência em naipes diferentes e em rotas movimentadas.',
      'Os oponentes hesitam em entrar nas suas clareiras simpáticas.',
      'Sua primeira base tem 2–3 guerreiros de guarda e uma carta do naipe dela para treinar oficiais.'
    ]
  },
  tips: [
    'Semeie a primeira simpatia onde ela sobreviva até a Revolta; use as outras para taxar rotas movimentadas e clareiras disputadas.',
    'Sua primeira base é vida ou morte: guarde 2 apoiadores do naipe para a Revolta e uma carta do mesmo naipe para Treinar o segundo oficial.',
    'Revolta e Distribuir Simpatia são ações do Amanhecer. No Dia você só Cria, Mobiliza e Treina — e mobilize as sobras, exceto criação premium.',
    'As operações do Anoitecer são o seu surto: Recrutar para repor, Mover para abrir rota, Organizar para pontuar e Batalhar só contra alvos de alto valor.',
    'Dois oficiais fazem a facção funcionar; três é o ideal no meio de jogo. Treine um quarto ou quinto só por uma ação que você consiga nomear.',
    'Ao distribuir simpatia, deixe livres de simpatia as clareiras que pretende usar para Organizar — Organizar exige clareira neutra.',
    'Guerrilha: defendendo, você causa o dano do dado maior e o atacante o do menor. Use isso para transformar clareiras simpáticas em armadilhas.',
    'Cuidado com a Lei Marcial: 3+ guerreiros de um mesmo oponente na clareira encarecem a simpatia em 1 apoiador.',
    'Contra o Malandro Hostil, sua simpatia alimenta a Infâmia dele: não dê pontos de graça sem resposta da mesa.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Revolta (quantas quiser): escolha uma clareira simpática de um naipe com base disponível no tabuleiro; gaste 2 apoiadores do naipe; remova todas as peças inimigas dali e ganhe 1 PV por construção ou marcador removido; coloque a base, posicione 1 guerreiro por clareira simpática daquele naipe (incluindo a da revolta) e coloque 1 oficial.',
      'Distribua Simpatia (quantas quiser): escolha uma clareira neutra adjacente a uma clareira simpática (ou qualquer clareira, se não houver simpática); gaste apoiadores do naipe conforme o espaço mais à esquerda descoberto da trilha, +1 se a clareira tiver 3+ guerreiros de um mesmo oponente (Lei Marcial); coloque o marcador e pontue. A clareira da Torre da Guarda não pode receber simpatia.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Criar: ative simpatias para fabricar cartas da sua mão.',
      'Mobilizar: adicione uma carta da sua mão ao baralho de apoiadores.',
      'Treinar: gaste 1 carta do naipe de uma base que você tenha no mapa para colocar 1 oficial.',
      'Faça em qualquer ordem e quantas vezes quiser, desde que pague os custos. Distribuir Simpatia e Revolta não são ações do Dia.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Operações (até 1 por oficial, em qualquer ordem): Mover; Batalhar; Recrutar (coloque 1 guerreiro em cada clareira com base); Organizar (remova 1 guerreiro seu de uma clareira neutra, coloque 1 simpatia ali e pontue).',
      'Compre 1 carta, mais 1 por bônus de compra descoberto; depois descarte até ficar com 5.'
    ] }
  ],
  mistakes: [
    { title: 'Revoltar onde a base não sobrevive', text: 'Revolte onde a base consiga se manter, o naipe bate com seus apoiadores e os guerreiros podem agir na hora. Tenha plano B se a clareira for limpa.' },
    { title: 'Confundir as fases do turno', text: 'Revolta e Distribuir Simpatia são só do Amanhecer; no Dia, apenas Criar, Mobilizar e Treinar.' },
    { title: 'Espalhar simpatia só por pontos', text: 'Se a ficha não deixa revolta, Organizar ou imposto para o próximo turno, você só gastou apoiadores.' },
    { title: 'Treinar oficiais demais sem plano', text: 'Dois oficiais fazem a facção funcionar; três é o ideal. O quarto e o quinto só valem por uma ação que você consiga nomear.' },
    { title: 'Deixar uma base sem guarda', text: 'Se a base cai, você descarta os apoiadores do naipe dela e perde metade dos oficiais, arredondado para cima. Guarde bases expostas com 2–3 guerreiros.' },
    { title: 'Perseguir Domínio', text: 'A Aliança normalmente não tem corpos nem boa vontade da mesa para segurar um Domínio. Pontue por revolta, simpatia e Organizar.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Semeie simpatia onde os Marqueses precisam marchar e revolta onde ela corta a madeira ou apaga serrarias. Lembre que eles podem pagar Ultraje e usar Recrutar para encarecer a simpatia (Lei Marcial).' },
    { vs: 'rapinas', risk: 'alto', text: 'Semeie simpatia nas rotas que o Decreto delas precisa atravessar. Se moverem guerreiros para limpar, cobre Ultraje duas vezes; revolte em ninhos-chave para forçá-las ao Tumulto.' },
    { vs: 'malandro', risk: 'baixo', text: 'O peão não dispara Ultraje ao entrar em clareira simpática, mas remover simpatia gera Ultraje. Se a base aguentar, revolta embaixo do peão para danificar até 3 itens dele.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Mercenários contam como guerreiros do comprador para governar, batalhar e para a Lei Marcial. Compre só o que abre uma rota de Organizar agora; entrepostos em clareiras simpáticas são alvos fáceis.' },
    { vs: 'lagartos', risk: 'medio', text: 'Confira o próximo Pária antes de escolher onde colocar uma base. Com 3 acólitos (2 se o Pária estiver Odiado), os Lagartos podem Santificar até uma base guardada.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Tache as saídas dos túneis e clareiras de construção com simpatia para cobrar pedágio. As construções fora da Toca são alvos de Revolta, mas cuidado com o Preço da Derrota.' }
  ],
  extras: null,
  next: 'malandro'
});
