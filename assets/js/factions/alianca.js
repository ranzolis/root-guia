// Aliança da Floresta (a Rebelião) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'alianca',
  name: 'Aliança da Floresta',
  alias: 'a Rebelião',
  box: 'base',
  emblem: 'plant-seed',
  color: { base: '#B4D889', ink: '#3D6A2A', emblem: '#98C46B', hero: '#14261A' },
  role: 'Revolta e guerrilha',
  pitch: 'A Aliança não ocupa o mapa como as outras facções: ela cobra pedágio nas rotas que todo mundo precisa usar e transforma resistência em inevitabilidade. Cada passo em falso dos opressores vira apoiador, revolta e ponto.',
  complexity: { level: 3, label: 'Média', note: 'Poucas peças no mapa, muitas decisões de timing: quando espalhar simpatia, quando revoltar, onde guardar as bases e como gastar os oficiais.' },
  profile: [4, 2, 4, 4, 4],
  mantra: 'Cobre o movimento, acenda a revolta.',
  winBrief: 'Espalhe simpatia para cobrar Ultraje e pontuar na trilha, faça revoltas para colocar bases no mapa e use os oficiais à noite para Organizar, Recrutar, Mover e Batalhar. Chegue aos 30 PV sem perder suas bases.',
  setup: {
    intro: 'Preparação Padrão da Aliança da Floresta (manual, 8.3). A Aliança começa com as bases no tabuleiro — o mapa é conquistado depois, com simpatia e revolta.',
    steps: [
      { title: 'Receba guerreiros', text: 'Forme um suprimento de 10 guerreiros ao seu lado.' },
      { title: 'Posicione as bases', text: 'Coloque as suas 3 bases nos locais correspondentes do seu tabuleiro de facção — não no mapa. Elas ficam disponíveis para as revoltas.' },
      { title: 'Preencha a trilha de simpatia', text: 'Posicione os seus 10 marcadores de simpatia na trilha correspondente do seu tabuleiro de facção.' },
      { title: 'Receba apoiadores', text: 'Compre 3 cartas e coloque-as com o verso para cima como o seu baralho de apoiadores inicial.' }
    ],
    advanced: 'As dicas de estratégia deste guia foram inspiradas em um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Os passos acima seguem a Preparação Padrão do manual — na Avançada (Apêndice A), as clareiras iniciais e as mãos mudam, e cada facção prepara a partir de uma carta de preparação.'
  },
  quick: [
    { icon: 'trophy', label: 'Como pontua', value: 'Simpatia (trilha), Revolta (1 PV por construção/marcador removido) e Organizar' },
    { icon: 'sunrise', label: 'No Amanhecer', value: 'Revolta e Distribuir Simpatia — as duas ações que gastam apoiadores' },
    { icon: 'layers', label: 'No Dia', value: 'Criar, Mobilizar e Treinar — sem limite de ações; distribuir simpatia não é ação do Dia' },
    { icon: 'users', label: 'Oficiais', value: 'Cada oficial = 1 operação no Anoitecer (Mover, Batalhar, Recrutar ou Organizar)' },
    { icon: 'shield', label: 'Guerrilha', value: 'Defendendo, a Aliança causa o dano do dado MAIOR e o atacante do menor' },
    { icon: 'swap-bag', label: 'Ultraje', value: 'Quem remove simpatia ou move guerreiros para clareira simpática paga carta do naipe' },
    { icon: 'scroll', label: 'Apoiadores', value: 'Ilimitados com base no mapa; sem base, no máximo 5' }
  ],
  summary: [
    'A Aliança é uma válvula de pressão. Ela não ocupa o mapa normalmente: cobra nas rotas que os outros precisam usar e transforma resistência em inevitabilidade. Quem move guerreiros para uma clareira simpática ou remove simpatia paga o Ultraje (entrega uma carta do naipe aos seus apoiadores — ou mostra a mão e você compra uma). Suas peças são poucas, então seu verdadeiro território é psicológico: faça os oponentes pagarem para passar e puna a clareira que eles se recusam a respeitar.',
    'O turno tem fases bem separadas. No Amanhecer você gasta apoiadores para Revolta e para Distribuir Simpatia — e só nele. No Dia você usa cartas da mão para Criar (ativar simpatia), Mobilizar (adicionar carta aos apoiadores) e Treinar (gastar carta do naipe de uma base no mapa para colocar 1 oficial); não há distribuição de simpatia no Dia. No Anoitecer, cada oficial vale uma operação: Mover, Batalhar, Recrutar (1 guerreiro em cada clareira com base) ou Organizar (remover 1 guerreiro seu de uma clareira neutra, colocar 1 simpatia ali e pontuar).',
    'Distribuir simpatia coloca um marcador numa clareira neutra adjacente a uma simpática e rende os PVs do espaço mais à esquerda descoberto da trilha; a clareira da Torre da Guarda não pode receber simpatia, e a Lei Marcial encarece a operação em 1 apoiador sempre que a clareira tem 3+ guerreiros de um mesmo oponente (incluindo Mercenários tratados como dele). A Revolta é o golpe: numa clareira simpática de um naipe com base disponível, gaste 2 apoiadores do naipe, remova todas as peças inimigas dali (1 PV por construção ou marcador), coloque a base, posicione 1 guerreiro por clareira simpática daquele naipe (incluindo a da revolta) e 1 oficial.',
    'Seu primeiro passo importa mais que tudo: semeie a primeira simpatia onde ela consiga sobreviver até a Revolta e use o resto para taxar rotas movimentadas e clareiras disputadas. Sua primeira base é um motor de vida ou morte: guarde 2 apoiadores do naipe para a Revolta e segure uma carta do mesmo naipe na mão para Treinar o segundo oficial naquele turno. Dois oficiais já fazem a facção funcionar; três é o ponto ideal do meio de jogo; treine o quarto ou o quinto só por uma ação que você consiga nomear. A segunda base idealmente chega por volta do turno 4 se der compra e uma nova frente; a terceira costuma ser um lance para ganhar agora ou uma isca. Não persiga Domínio — você costuma não ter corpos nem boa vontade da mesa para isso.'
  ],
  win: {
    intro: 'A Aliança cresce em ondas: primeiro simpatia que sobrevive, depois a primeira base, depois um exército de oficiais.',
    phases: [
      { icon: 'plant-seed', title: '1. Semear (0–8 PV)', text: 'Semeie a primeira simpatia onde ela consiga sobreviver até a Revolta e use as demais para taxar rotas movimentadas e clareiras disputadas. A melhor ficha muda a rota inimiga antes de pontuar: simpatia ao lado de um ninho, túnel, corredor de madeira ou rota de ruína é uma cabine de pedágio com PV. Guarde 2 apoiadores do naipe para a Revolta e segure uma carta do mesmo naipe na mão para Treinar o segundo oficial naquele turno. Mobilize cartas que sobram, exceto as de criação premium.' },
      { icon: 'trees', title: '2. Enraizar (8–20 PV)', text: 'Revolte onde a base consegue sobreviver, o naipe bate com seus apoiadores e os guerreiros podem Mover ou Organizar na hora — e mantenha um plano B se os rivais puderem limpar a clareira antes do próximo Amanhecer. Com 2 oficiais você funciona; 3 é o ponto ideal do meio de jogo. As operações do Anoitecer são o seu surto: Recrutar para repor, Mover para abrir rota, Organizar para pontuar e Batalhar só contra alvos de alto valor. A segunda base por volta do turno 4 é o ideal se der compra e uma segunda frente.' },
      { icon: 'flag', title: '3. Rebelar (20–30 PV)', text: 'A terceira base geralmente é um lance para ganhar agora ou uma isca. No fim de jogo, Mobilize só para um Distribuir Simpatia ou uma Revolta específica e guarde as criações de que precisa para fechar. Não persiga Domínio. Guarde bases expostas com 2–3 guerreiros e faça a contraofensiva parecer crível — perder apoiadores costuma ser pior que perder guerreiros. Conte até 30 somando Revolta e Simpatia no Amanhecer, Criar no Dia e os pontos de Organizar que consegue alcançar no Anoitecer; ao distribuir simpatia, deixe livres de simpatia as clareiras que vai usar para Organizar.' }
    ],
    signals: [
      'Você tem 2+ bases no mapa e pelo menos 2 oficiais prontos para o Anoitecer.',
      'Há 3+ marcadores de simpatia no mapa, de preferência em naipes diferentes e em rotas que a mesa precisa atravessar.',
      'Os oponentes hesitam em mover guerreiros para as suas clareiras simpáticas — ou já estão pagando Ultraje.',
      'Sua primeira base tem 2–3 guerreiros de guarda e você tem uma carta do naipe dela para treinar oficiais.',
      'Você consegue fazer uma revolta e ainda terminar o turno com apoiadores para o próximo Amanhecer.'
    ]
  },
  map: {
    intro: 'A Aliança joga no mapa inteiro, mas começa pequena: a primeira simpatia precisa sobreviver, e cada ficha depois cobra pedágio em quem passa.',
    points: [
      { icon: 'map-pin', title: 'Onde semear a primeira simpatia', text: 'Escolha o lugar onde ela consiga sobreviver até a Revolta e onde os oponentes precisem passar. Simpatia ao lado de um ninho, túnel, corredor de madeira ou rota de ruína vira cabine de pedágio com PV. Se não houver nenhuma clareira simpática, a primeira pode ir em qualquer clareira — mas a clareira da Torre da Guarda nunca pode receber simpatia.' },
      { icon: 'castle', title: 'Clareira da Torre', text: 'A clareira com a Torre da Guarda nunca pode receber simpatia. Não conte com ela para revolta nem para Organizar.' },
      { icon: 'trees', title: 'Cantos e clareiras de 2 espaços', text: 'Uma base precisa sobreviver, bater com apoiadores úteis e abrir acesso a oficiais. Revolte onde os guerreiros possam agir de imediato ou defender futuras rotas de Organizar. Clareiras de canto e de 2 espaços são mais fáceis de guardar com 2–3 guerreiros.' },
      { icon: 'shield', title: 'Lei Marcial (3+ guerreiros)', text: 'Clareiras com 3+ guerreiros de um mesmo oponente (incluindo Mercenários tratados como dele) custam 1 apoiador extra para receber simpatia. Use Organizar para contornar a Lei Marcial e posicionar um guerreiro um turno antes em clareiras sem simpatia: cada guerreiro já presente economiza um Mover antes do Organizar.' },
      { icon: 'heart-handshake', title: 'Ameaça às bases', text: 'Se uma base é removida, você descarta todos os apoiadores do naipe daquela clareira (inclusive pássaros) e perde metade dos oficiais, arredondado para cima. Perder a última base limita os apoiadores a 5. Nunca deixe uma base virar banco de apoiadores sem guarda — perder apoiadores costuma ser pior que perder guerreiros.' }
    ]
  },
  tips: [
    'Semeie a primeira simpatia onde ela sobreviva até a Revolta; use as outras para taxar rotas movimentadas e clareiras disputadas.',
    'Sua primeira base é vida ou morte: guarde 2 apoiadores do naipe para a Revolta e segure uma carta do mesmo naipe para Treinar o segundo oficial naquele turno.',
    'Distribuir Simpatia e Revolta são ações do Amanhecer. No Dia você só Cria, Mobiliza e Treina — não tente espalhar simpatia no Dia.',
    'Mobilize as cartas que sobram, exceto as de criação premium; no fim de jogo, Mobilize só para um Distribuir Simpatia ou uma Revolta específica.',
    'Dois oficiais fazem a Aliança funcionar; três é o ponto ideal do meio de jogo. Treine um quarto ou quinto só por uma ação que você consiga nomear.',
    'As operações do Anoitecer são o seu surto: Recrutar para repor, Mover para abrir rota, Organizar para pontuar e Batalhar só contra alvos de alto valor.',
    'A segunda base por volta do turno 4 é o ideal se der compra e uma segunda frente; a terceira costuma ser um lance para ganhar agora ou uma isca.',
    'Guarde bases expostas com 2–3 guerreiros e faça a contraofensiva parecer crível. Perder apoiadores costuma ser pior que perder guerreiros.',
    'Ao distribuir simpatia, deixe livres de simpatia as clareiras que pretende usar para Organizar.',
    'Não persiga Domínio: você normalmente não tem corpos nem boa vontade da mesa para segurá-lo.',
    'Conte até 30: some Revolta e Distribuir Simpatia no Amanhecer, Criar no Dia e os pontos de Organizar que consegue alcançar no Anoitecer.',
    'Faça os oponentes dizerem em voz alta quem vai pagar o Ultraje. A hesitação deles é o seu tempo de jogo.',
    'Contra o Malandro, depois que ele fica Hostil a sua simpatia alimenta a Infâmia dele: não dê pontos de graça sem resposta da mesa.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Revolta (quantas quiser): escolha uma clareira simpática de um naipe com base disponível no tabuleiro; gaste 2 apoiadores do naipe; remova todas as peças inimigas dali e ganhe 1 PV por construção ou marcador removido; coloque a base, posicione 1 guerreiro por clareira simpática daquele naipe (incluindo a da revolta) e coloque 1 oficial.',
      'Distribua Simpatia (quantas quiser): escolha uma clareira neutra adjacente a uma clareira simpática (ou qualquer clareira, se não houver nenhuma simpática); gaste apoiadores do naipe conforme o espaço mais à esquerda descoberto da trilha de simpatia, +1 se a clareira tiver 3+ guerreiros de um mesmo oponente (Lei Marcial); coloque o marcador e pontue.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Criar: ative marcadores de simpatia para fabricar cartas da sua mão.',
      'Mobilizar: adicione uma carta da sua mão ao baralho de apoiadores.',
      'Treinar: gaste 1 carta do naipe de uma base que você tenha no mapa para colocar 1 oficial.',
      'Você pode realizar essas ações em qualquer ordem e quantas vezes quiser, desde que pague os custos. Distribuir simpatia e Revolta não são ações do Dia.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Operações (até 1 por oficial, em qualquer ordem): Mover; Batalhar; Recrutar (coloque 1 guerreiro em cada clareira com base); Organizar (remova 1 guerreiro seu de uma clareira neutra, coloque 1 marcador de simpatia ali e pontue).',
      'Compre 1 carta, mais 1 por bônus de compra descoberto.',
      'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.'
    ] }
  ],
  mistakes: [
    { title: 'Revoltar onde a base não sobrevive', text: 'Gastar 2 apoiadores numa revolta que os rivais limpam antes do próximo Amanhecer entrega a base de graça. Revolte onde a base consegue se manter, o naipe bate com seus apoiadores e os guerreiros podem Mover ou Organizar na hora; tenha um plano B se a clareira for limpa.' },
    { title: 'Espalhar simpatia só por pontos', text: 'Se distribuir simpatia não deixa revolta, Organizar ou pressão de imposto para o próximo turno, você só gastou apoiadores. A melhor ficha muda a rota inimiga antes de pontuar — e lembre que deixar a clareira que vai Organizar sem simpatia é o que permite Organizar.' },
    { title: 'Confundir as fases do turno', text: 'Revolta e Distribuir Simpatia acontecem só no Amanhecer; no Dia você apenas Cria, Mobiliza e Treina. Planeje os apoiadores do Amanhecer antes de gastar cartas no Dia.' },
    { title: 'Treinar oficiais demais sem plano', text: 'Dois oficiais fazem a facção funcionar e três é o ponto ideal do meio de jogo. O quarto e o quinto oficial só valem se você já souber qual ação nomeada vai usar.' },
    { title: 'Deixar uma base virar banco de apoiadores sem guarda', text: 'Se a base cai, você descarta os apoiadores do naipe dela (incluindo pássaros) e perde metade dos oficiais, arredondado para cima. Guarde bases expostas com 2–3 guerreiros e faça a contraofensiva parecer crível.' },
    { title: 'Perseguir Domínio', text: 'A Aliança normalmente não tem corpos nem boa vontade da mesa para segurar um Domínio. É melhor pontuar por revolta, simpatia e Organizar do que esticar o mapa atrás de uma vitória alternativa.' },
    { title: 'Contar com a clareira da Torre', text: 'A clareira com a Torre da Guarda não pode receber simpatia. Planeje suas rotas de distribuição e revolta sem ela.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Semeie simpatia onde os Marqueses precisam marchar e revolta onde ela corta a madeira da próxima construção ou apaga as serrarias de que eles precisam para fechar. A clareira da Torre nunca recebe simpatia, então tache o resto do corredor de madeira. Lembre que eles podem pagar Ultraje e ainda usar Recrutar para pôr 3+ gatos e encarecer a simpatia (Lei Marcial).' },
    { vs: 'rapinas', risk: 'alto', text: 'Semeie simpatia nas rotas que o Decreto delas precisa atravessar. Se as Rapinas moverem guerreiros para limpar simpatia, cobre Ultraje duas vezes (ao entrar e ao remover). Revolte em ninhos-chave para forçá-las ao Tumulto e atrase a renda do Anoitecer delas.' },
    { vs: 'malandro', risk: 'baixo', text: 'O peão dele não dispara Ultraje ao entrar em clareira simpática, mas remover simpatia continua gerando Ultraje. Guarde as fichas-chave e, se a base aguentar, revolta embaixo do peão para danificar até 3 itens dele. Depois que o Malandro fica Hostil, sua simpatia alimenta a Infâmia: não dê pontos de graça sem uma resposta da mesa.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Não vire o argumento de venda deles: os Mercenários dos Ribeirinhos contam como guerreiros do comprador para governar e batalhar, e também para a Lei Marcial se o comprador já tiver peças suas ali. Compre só uma carta para uma Revolta futura ou um serviço que abra uma rota de Organizar agora. Entrepostos em clareiras simpáticas são alvos fáceis de Revolta.' },
    { vs: 'lagartos', risk: 'medio', text: 'Confira o próximo Pária antes de escolher onde colocar uma base. Com 3 acólitos (2 se o Pária estiver Odiado), os Lagartos podem Santificar até uma base guardada. Pressione jardins onde isso quebra a compra ou a pontuação deles, e cuidado com a Cruzada em clareiras do Pária.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Tache as saídas dos túneis e as clareiras de construção com simpatia para cobrar pedágio. Remova toupeiras isoladas quando isso cortar os naipes que o Ducado precisa para Influenciar. As construções fora da Toca são alvos de Revolta, mas cuidado com o Preço da Derrota: o Ducado pode retaliar.' }
  ],
  extras: null,
  next: 'malandro'
});
