// Ducado Subterrâneo (as Toupeiras) — facção da expansão Submundo.
window.ROOT_FACTIONS.push({
  id: 'toupeiras',
  name: 'Ducado Subterrâneo',
  alias: 'as Toupeiras',
  box: 'submundo',
  emblem: 'mole',
  color: { base: '#F0C56A', ink: '#7D5612', emblem: '#E2AE4D', hero: '#2B2112' },
  role: 'Infraestrutura e política',
  pitch: 'O Ducado Subterrâneo é o motor mais flexível de Root: pode vencer por construções, ministros, criação de itens, pressão de Domínio ou um alcance militar repentino. A Toca deixa você recomeçar; construções expostas atraem o Preço da Derrota.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'Muitas peças e decisões: túneis, construção, coroas, ministros e o Preço da Derrota, que pune cada construção perdida.' },
  profile: [4, 3, 4, 4, 4],
  mantra: 'Cave pequeno, governe grande.',
  winBrief: 'Construa cidadelas e mercados, influencie ministros com cartas reveladas e pontue com o Parlamento e com a trilha de influência. Tudo começa na Toca e nos três túneis.',
  setup: {
    intro: 'Preparação Padrão do Ducado Subterrâneo (manual, 12.3). A Toca fica ao lado do mapa, um túnel garante a primeira saída e as trilhas já começam montadas.',
    steps: [
      { title: 'Receba guerreiros e túneis', text: 'Forme um suprimento de 20 guerreiros e 3 marcadores de túnel ao seu lado.' },
      { title: 'Prepare a Toca', text: 'Posicione o tabuleiro da Toca próximo ao mapa.' },
      { title: 'Vá para a superfície', text: 'Coloque 2 guerreiros e 1 túnel numa clareira de canto que não seja a clareira inicial de outro jogador e, se possível, diagonalmente oposta a uma clareira inicial. Essa é a sua clareira inicial. Depois, coloque 2 guerreiros em cada clareira adjacente, exceto na Toca.' },
      { title: 'Complete as trilhas', text: 'Posicione as 3 Cidadelas e os 3 Mercados nos espaços correspondentes do seu tabuleiro de facção.' },
      { title: 'Receba os ministros', text: 'Posicione as 9 cartas de ministro, com a frente para cima, no seu baralho de ministros não influenciados.' },
      { title: 'Complete as coroas', text: 'Posicione as 9 coroas nos espaços com PVs do seu tabuleiro de facção.' }
    ],
    advanced: 'As dicas de estratégia deste guia foram inspiradas em um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Os passos acima seguem a Preparação Padrão do manual — na Avançada (Apêndice A), as clareiras iniciais e as mãos mudam, e cada facção prepara a partir de uma carta de preparação.'
  },
  quick: [
    { icon: 'castle', label: 'Toca', value: 'Clareira sem naipe adjacente a todo túnel: só peças do Ducado e sempre governada por você. É o seu botão de reset' },
    { icon: 'route', label: 'Túneis', value: '3 túneis; com todos no mapa, pode remover um antes de cavar outro. Um túnel conta como peça sua na clareira para Influenciar' },
    { icon: 'trophy', label: 'Como pontua', value: 'Influenciar ministros, ações de ministros (Barão, Conde, Duquesa, Banqueiro) e peças inimigas removidas' },
    { icon: 'layers', label: 'No Dia', value: 'Até 2 ações de Montar, depois Parlamento e 1 Influenciar' },
    { icon: 'users', label: 'Ministros', value: '9 ministros em 3 níveis (comum: 2 cartas; nobre: 3; lorde: 4) e 3 coroas por nível' },
    { icon: 'eye', label: 'Influenciar', value: '1 carta por clareira diferente do naipe com peça sua (túnel conta). A mesma clareira nunca permite 2 cartas' },
    { icon: 'triangle-alert', label: 'Preço da Derrota', value: 'Construção removida? Descarta 1 carta aleatória, devolve o ministro de maior nível e remove a coroa dele do jogo para sempre' }
  ],
  summary: [
    'O Ducado é o motor mais flexível do jogo: pode vencer por construções, ministros, criação de itens, pressão de Domínio ou um alcance militar repentino. A Toca deixa você recomeçar; construções expostas atraem o Preço da Derrota. Escolha uma terra natal protegida, foque em duas clareiras adjacentes e abra uma terceira para Influenciar quando for seguro, mantendo 2–3 espaços seguros de construção. Cave ou mova uma toupeira quando estiver seguro: uma toupeira ou um túnel isolado pode cobrir uma clareira de Influenciar sem parecer uma invasão.',
    'A Toca é uma clareira sem naipe adjacente a todo túnel: só peças do Ducado podem ficar lá, e o Ducado sempre a governa. No Amanhecer você coloca 1 guerreiro na Toca, mais 1 por ícone de guerreiro visível na trilha de cidadelas. No Dia você tem até 2 ações de Montar, em qualquer ordem e combinação: Construir (revele uma carta para pôr uma cidadela ou mercado numa clareira correspondente que você governa), Recrutar (1 guerreiro na Toca), Mover, Batalhar ou Escavar (gaste uma carta para pôr um túnel numa clareira correspondente sem túnel e mova até 4 guerreiros da Toca para lá; se os 3 túneis já estiverem no mapa, pode remover um antes). Depois vem o Parlamento, em que cada ministro influenciado realiza sua ação uma vez, em qualquer ordem, e por fim você pode Influenciar 1 ministro.',
    'Influenciar é o coração da facção e tem regras bem específicas: escolha um ministro não influenciado do seu baralho para o qual você tenha uma coroa disponível daquele nível (comum, nobre ou lorde) no tabuleiro. Revele a quantidade de cartas mostrada no ministro — 2 para comum, 3 para nobre e 4 para lorde. Para cada carta revelada, você precisa ter pelo menos uma peça do Ducado numa clareira cujo naipe corresponda à carta; o túnel conta como peça do Ducado. Cada clareira, independentemente da quantidade de peças suas nela, só permite revelar uma carta correspondente — ou seja, a mesma clareira nunca permite duas cartas, e é preciso ter clareiras diferentes. Depois pegue a carta do ministro e coloque-a acima do seu tabuleiro, pegue uma coroa daquele nível do seu tabuleiro e coloque-a sobre a carta, e receba os PVs mostrados no espaço revelado da sua trilha.',
    'O Preço da Derrota é cruel: sempre que qualquer quantidade de construções suas é removida, você descarta uma carta aleatória, devolve o seu ministro influenciado de maior nível (lorde, depois nobre, depois comum) para o baralho de não influenciados e remove a coroa dele do jogo para sempre; se houver empate no maior nível, você escolhe qual devolver. Construções perdidas juntas disparam o Preço uma vez, mas perdas separadas podem custar outra coroa. Antes de construir, nomeie a coroa em risco: perder uma construção pode apagar um motor de ações. Veja quem consegue alcançá-la nesta rodada e conte batalhas de acompanhamento antes de definir a guarnição — use 4+ guerreiros como base. Um mercado exposto anuncia onde bater, e perder um pode custar mais do que abrir mão de duas clareiras vazias.',
    'No meio de jogo, reavalie depois de cada Influenciar: deixe os três primeiros ministros definirem um caminho para ações, cartas, alcance militar ou um surto de pontos de lorde. Pare de construir se os rivais puderem bater no seu aglomerado; aceite criar menos e apoie-se nos ministros até conseguir segurar um local. Adicione um mercado seguro se as cartas forem o gargalo, mas reserve as cartas do próximo Influenciar antes de usar o Banqueiro; adicione uma cidadela segura se precisar de tropas para governar — meia Toupeira Mercantil com cidadelas expostas é só alvo. Escolha o lorde que o seu tabuleiro sustenta: Barão pontua por mercados, Conde por cidadelas, Duquesa precisa dos três túneis. Comporte-se também como se fosse Dominância: os túneis ameaçam cantos opostos, e a Toca preserva guerreiros quando você recua.',
    'A escada de Influenciar é comum 2, nobre 3, lorde 4, sempre uma carta por clareira correspondente com peça do Ducado, incluindo túneis. O Brigadeiro e o Prefeito multiplicam ações — Influencie o Brigadeiro primeiro quando o Prefeito for copiá-lo. Reserve as cartas de Influenciar antes da Assembleia; a carta de Construir fica de fora até o Anoitecer, e Escavar e Banqueiro gastam cartas. Use o Capataz depois que um ministro garantir o governo: revele qualquer carta para construir antes de o Barão ou o Conde pontuarem. Compre até ficar com 5 cartas e guarde as cartas de que o próximo Influenciar precisa. Conte até 30 somando o Parlamento, os PVs de Influenciar, criações e peças inimigas alcançáveis; um ministro novo só age no próximo turno.'
  ],
  win: {
    intro: 'O Ducado cresce de baixo para cima: primeiro a Toca e os túneis, depois as construções e por fim um gabinete de ministros que multiplica ações e pontos.',
    phases: [
      { icon: 'route', title: '1. Cavar e construir (0–8 PV)', text: 'Escolha uma terra natal protegida, foque em duas clareiras adjacentes e abra uma terceira para Influenciar quando for seguro, mantendo 2–3 espaços seguros de construção. Cave ou mova uma toupeira quando estiver seguro: uma toupeira ou túnel isolado cobre uma clareira de Influenciar sem parecer invasão. Escolha a abertura conforme a mesa: Fortaleza Lenta (1–2 cidadelas e um mercado; Marechal se um movimento abrir Influenciar; Capitão se uma batalha proteger construção-chave; depois Brigadeiro → Prefeito), Sem Construir (recrute duas vezes se o Alvo estiver coberto; mova ou cave para a clareira que falta; depois Brigadeiro → Prefeito → Duquesa com 3 túneis), Toupeira Mercantil (mercados para cartas; Banqueiro para cartas repetidas e Barão para PV de mercados) ou Exército Pesado (cidadelas; Brigadeiro para policiar e Conde para pontuar, cuidado com a mesa unida contra você). Compre até ficar com 5 cartas e comece a influenciar os ministros comuns, que custam 2 cartas.' },
      { icon: 'landmark', title: '2. Montar o gabinete (8–20 PV)', text: 'Reavalie depois de cada Influenciar: os três primeiros ministros devem abrir caminho para ações, cartas, alcance militar ou um surto de lorde. Pare de construir se os rivais puderem bater no seu aglomerado e apoie-se nos ministros. Adicione um mercado seguro se as cartas forem o gargalo; reserve as cartas do próximo Influenciar antes de usar o Banqueiro. Adicione uma cidadela segura se precisar de tropas para governar — meia Toupeira Mercantil com cidadelas expostas é só alvo. Influencie o Brigadeiro primeiro quando o Prefeito for copiá-lo. Reserve cartas de Influenciar antes da Assembleia; a carta de Construir fica de fora até o Anoitecer, e Escavar e Banqueiro gastam cartas. Use o Capataz depois que um ministro garantir o governo: revele qualquer carta para construir antes de o Barão ou o Conde pontuarem.' },
      { icon: 'crown', title: '3. Colher impostos (20–30 PV)', text: 'Escolha o lorde que o seu tabuleiro sustenta: Barão pontua por mercados, Conde por cidadelas, Duquesa precisa dos três túneis. Conte até 30 somando Parlamento, PVs de Influenciar, criações e peças inimigas alcançáveis; um ministro novo só age no próximo turno. Mantenha a guarnição de 4+ guerreiros e, antes de construir, nomeie a coroa em risco. Se um mercado exposto atrair ataques, recue para a Toca quando salvar guerreiros e o ritmo dos ministros valer mais do que segurar uma clareira de baixo valor. Tenha o Domínio de pássaro em mente: os túneis ameaçam cantos opostos.' }
    ],
    signals: [
      'Você tem 3+ ministros influenciados e o Parlamento rende pontos ou ações todo turno.',
      'Os 3 túneis estão no mapa e suas construções têm guarnição de 4+ guerreiros.',
      'Você mantém 2–3 espaços seguros de construção e sabe qual coroa está em risco em cada um.',
      'Você já passou dos 20 PV e ainda tem coroas e ministros de alto nível para influenciar.',
      'Você consegue contar até 30 somando Parlamento, Influenciar, criações e peças inimigas alcançáveis.'
    ]
  },
  map: {
    intro: 'O Ducado cresce a partir da Toca: cada túnel é uma porta de saída, uma peça para Influenciar e uma ameaça a cantos opostos.',
    points: [
      { icon: 'shield', title: 'Terra natal protegida', text: 'Escolha uma terra natal protegida e foque em duas clareiras adjacentes; abra uma terceira para Influenciar quando for seguro. Mantenha 2–3 espaços seguros de construção. Uma toupeira ou túnel isolado pode cobrir aquela clareira de Influenciar sem parecer uma invasão.' },
      { icon: 'route', title: 'Onde cavar túneis', text: 'Use túneis existentes para economizar uma carta de Escavar; antes de substituir um, veja qual combinação de Influenciar ou rota de recuo você perderia. Os túneis ameaçam cantos opostos e ajudam a ancorar Domínio de pássaro. Mantenha ameaça crível em mais clareiras do que pretende atacar e faça os oponentes defenderem várias saídas.' },
      { icon: 'castle', title: 'A Toca é o quartel e o reset', text: 'Recrutar e Escavar colocam guerreiros na Toca; Escavar move até 4 para a clareira do túnel novo. Mantenha a Toca abastecida antes de cavar. A Toca é um botão de reset: recue quando salvar guerreiros e o ritmo dos ministros valer mais do que segurar uma clareira de baixo valor.' },
      { icon: 'triangle-alert', title: 'Construções protegidas', text: 'Cidadelas e mercados ficam em clareiras que você governa, mas construções expostas atraem o Preço da Derrota. Antes de construir, nomeie a coroa em risco e veja quem consegue alcançá-la nesta rodada; conte batalhas de acompanhamento, dano extra e remoção que ignora guardas. Construções perdidas juntas disparam o Preço uma vez; perdas separadas podem custar outra coroa. Um mercado exposto anuncia onde bater.' },
      { icon: 'eye', title: 'Clareiras para Influenciar', text: 'Você precisa de pelo menos uma peça do Ducado em clareiras de naipes diferentes — o túnel conta. Cada clareira, não importa quantas peças tenha, só permite revelar uma carta correspondente; a mesma clareira nunca permite 2 cartas. Espalhe túneis e toupeiras para ter naipes variados e influenciar ministros mais caros.' }
    ]
  },
  tips: [
    'Escolha uma terra natal protegida e foque em duas clareiras adjacentes; abra uma terceira para Influenciar quando for seguro e mantenha 2–3 espaços seguros de construção.',
    'Cave ou mova uma toupeira quando estiver seguro: uma toupeira ou túnel isolado cobre uma clareira de Influenciar sem parecer invasão. Túneis existentes economizam uma carta de Escavar; antes de substituir um, veja qual combinação de Influenciar ou recuo você perderia.',
    'A Toca é o seu botão de reset: recue quando salvar guerreiros e o ritmo dos ministros valer mais do que segurar uma clareira de baixo valor.',
    'Use 4+ guerreiros como guarnição base e some guardas se os rivais puderem batalhar várias vezes, causar dano extra ou remover peças ignorando guardas. Antes de construir, veja quem alcança a clareira nesta rodada.',
    'Antes de construir, nomeie a coroa em risco. Perder uma construção pode apagar um motor de ações; construções perdidas juntas disparam o Preço da Derrota uma vez, mas perdas separadas podem custar outra coroa.',
    'A escada de Influenciar é comum 2, nobre 3, lorde 4: uma carta por clareira correspondente com peça do Ducado (o túnel conta). A mesma clareira nunca permite 2 cartas, por mais peças que tenha.',
    'Reavalie depois de cada Influenciar: os três primeiros ministros devem abrir caminho para ações, cartas, alcance militar ou um surto de lorde.',
    'Pare de construir se os rivais puderem bater no seu aglomerado; apoie-se nos ministros. Adicione um mercado seguro se as cartas forem o gargalo e reserve as cartas do próximo Influenciar antes de usar o Banqueiro.',
    'Adicione uma cidadela segura se precisar de tropas para governar — meia Toupeira Mercantil com cidadelas expostas é só alvo.',
    'O Brigadeiro e o Prefeito multiplicam ações. Influencie o Brigadeiro primeiro quando o Prefeito for copiá-lo.',
    'Reserve as cartas de Influenciar antes da Assembleia; a carta de Construir fica de fora até o Anoitecer; Escavar e Banqueiro gastam cartas.',
    'Use o Capataz depois que um ministro garantir o governo: revele qualquer carta para construir antes de o Barão ou o Conde pontuarem.',
    'Escolha o lorde que o seu tabuleiro sustenta: Barão pontua por mercados, Conde por cidadelas, Duquesa precisa dos três túneis.',
    'Conte até 30 somando Parlamento, PVs de Influenciar, criações e peças inimigas alcançáveis; um ministro novo só age a partir do próximo turno.',
    'Tenha o Domínio de pássaro em mente: os túneis ameaçam cantos opostos. E não crie um bufê de itens de graça para o Malandro: guarde construções para negar Infâmia e manter suas coroas.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Coloque 1 guerreiro na Toca, mais 1 por ícone de guerreiro visível na sua trilha de cidadelas (até o máximo de 6 no total).'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Montar: até 2 ações básicas, em qualquer ordem ou combinação — Construir (revele uma carta para pôr uma cidadela ou mercado numa clareira correspondente que você governa); Recrutar (1 guerreiro na Toca); Mover; Batalhar; Escavar (gaste uma carta para pôr um túnel numa clareira correspondente sem túnel e mova até 4 guerreiros da Toca para lá; se os 3 túneis já estiverem no mapa, pode remover um antes).',
      'Parlamento: realize a ação de cada ministro influenciado uma vez, em qualquer ordem.',
      'Influenciar (1× por turno): escolha um ministro não influenciado com coroa disponível do nível; revele 2 (comum), 3 (nobre) ou 4 (lorde) cartas, 1 por clareira do naipe com peças suas (o túnel conta); coloque a carta do ministro sobre o seu tabuleiro e coloque a coroa na carta; pontue.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Descarte quaisquer cartas de pássaro que você revelou nesta rodada e, depois, retorne todas as demais cartas reveladas para a mão.',
      'Criar: ative cidadelas e/ou mercados para fabricar cartas (ambos funcionam de forma idêntica para isso).',
      'Compre 1 carta, mais 1 por bônus de compra não coberto (cada mercado dá +1); depois descarte até ficar com 5.'
    ] }
  ],
  mistakes: [
    { title: 'Construir sem guarda', text: 'Cada construção removida aciona o Preço da Derrota: descarte uma carta aleatória, devolva o ministro influenciado de maior nível e remova a coroa dele do jogo para sempre. Use 4+ guerreiros de guarnição e conte ataques repetidos.' },
    { title: 'Construir sem nomear a coroa em risco', text: 'Um mercado exposto anuncia onde bater, e perder um pode custar mais do que abrir mão de duas clareiras vazias. Antes de construir, nomeie a coroa em risco e veja quem alcança a clareira nesta rodada.' },
    { title: 'Revelar pássaros sem necessidade', text: 'Pássaros revelados não voltam para a mão no Anoitecer — vão para o descarte. Evite revelá-los se não for usá-los para construir ou influenciar.' },
    { title: 'Achar que pode repetir clareira ao Influenciar', text: 'Cada clareira só permite revelar uma carta correspondente, independentemente da quantidade de peças suas nela; a mesma clareira nunca permite 2 cartas. Você precisa de clareiras diferentes do naipe — e o túnel conta como peça sua.' },
    { title: 'Gastar coroas e cartas sem plano', text: 'Cada nível tem 3 coroas, e o ministro perdido no Preço da Derrota não devolve a coroa. Reserve as cartas do próximo Influenciar antes de usar o Banqueiro; a carta de Construir fica de fora até o Anoitecer, e Escavar e Banqueiro gastam cartas.' },
    { title: 'Escolher o lorde errado', text: 'Escolha o lorde que o seu tabuleiro sustenta: Barão pontua por mercados, Conde por cidadelas e Duquesa precisa dos três túneis. Meia Toupeira Mercantil com cidadelas expostas é só alvo.' },
    { title: 'Cavar longe da Toca e não saber recuar', text: 'Os túneis só ajudam se você conseguir abastecê-los pelo Escavar e recuar para a Toca. A Toca é o seu reset: recue quando salvar guerreiros e o ritmo dos ministros valer mais do que segurar uma clareira de baixo valor.' },
    { title: 'Criar itens de graça para o Malandro', text: 'Não monte um bufê de itens para ele Ajudar e depois Hostilizar. Guarde construções para negar Infâmia e manter as coroas.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Bata na madeira que corta a próxima construção deles ou numa serraria que abre um espaço que você consiga segurar. Mantenha mercados fora de alcance fácil. Eles têm muitos guerreiros e adoram atacar construções — cada construção sua removida aciona o Preço da Derrota —, então use o Brigadeiro para reagir rápido.' },
    { vs: 'rapinas', risk: 'medio', text: 'Cave atrás da linha delas para bater no único ninho num naipe de Recrutar enquanto outro ainda está de pé. Negue o último local legal de Construção delas. Fique de olho no Decreto: forçá-las ao Tumulto é uma boa forma de respirar.' },
    { vs: 'alianca', risk: 'medio', text: 'Calcule o Ultraje antes de cavar em clareiras com simpatia. Limpe simpatia para evitar uma Revolta nas suas construções ou bata numa base para cortar oficiais. A Revolta remove todas as suas peças de uma clareira simpática, inclusive construções — um desastre com o Preço da Derrota. Não deixe a Aliança espalhar simpatia nas clareiras das suas cidadelas e mercados.' },
    { vs: 'malandro', risk: 'medio', text: 'Não crie um bufê de itens de graça: atrase itens que ele quer Ajudar a conseguir. Guarde construções para negar Infâmia e manter as coroas. O peão não mexe diretamente nos seus planos, mas a besta pode remover uma construção e acionar o Preço da Derrota; se ele ficar agressivo, uma batalha no lugar certo resolve.' },
    { vs: 'lagartos', risk: 'medio', text: 'Construa fora do próximo Pária se a Santificação estiver disponível (3 acólitos, 2 se o Pária estiver Odiado). Limpe jardins que bloqueiem uma construção importante. A Santificação troca uma construção sua por um jardim — Preço da Derrota na certa —, e os Peregrinos disputam o controle das clareiras.' },
    { vs: 'ribeirinhos', risk: 'baixo', text: 'Compre uma carta que complete o seu Influenciar ou Mercenários que garantam o governo para uma construção. Bata em entrepostos quando a caixa de Fundos deles estiver cheia. Os Mercenários são peças Ribeirinhas e não podem ser afetados por Influenciar, então não conte com isso contra eles. A Toca não aceita o entreposto deles, e você deve ficar de olho nos Mercenários vendidos aos seus inimigos.' }
  ],
  extras: {
    title: 'Os 9 ministros',
    icon: 'landmark',
    intro: 'Cada ministro influenciado trabalha uma vez por Dia no Parlamento. São 9 ministros em três níveis — comum, nobre e lorde —, e influenciar custa 2, 3 ou 4 cartas reveladas, respectivamente.',
    items: [
      { name: 'Capataz', badge: 'Ação', icon: 'scroll-text', text: 'Revele qualquer carta para colocar uma cidadela ou mercado em qualquer clareira que você governa (correspondente ou não ao naipe da carta).' },
      { name: 'Capitão', badge: 'Ação', icon: 'swords', text: 'Inicie 1 batalha.' },
      { name: 'Marechal', badge: 'Ação', icon: 'route', text: 'Realize 1 movimento.' },
      { name: 'Banqueiro', badge: 'Pontos', icon: 'coins', text: 'Gaste qualquer quantidade de cartas (mesmo uma) do mesmo naipe para ganhar 1 PV por carta.' },
      { name: 'Prefeito', badge: 'Ação', icon: 'landmark', text: 'Realize a ação de qualquer ministro nobre ou comum influenciado.' },
      { name: 'Brigadeiro', badge: 'Ação', icon: 'footprints', text: 'Realize até 2 movimentos ou inicie até 2 batalhas.' },
      { name: 'Duquesa da Lama', badge: 'Pontos', icon: 'mountain', text: 'Receba 2 PV se os 3 túneis estiverem no mapa.' },
      { name: 'Barão da Terra', badge: 'Pontos', icon: 'package', text: 'Receba 1 PV por cada mercado no mapa.' },
      { name: 'Conde da Pedra', badge: 'Pontos', icon: 'castle', text: 'Receba 1 PV por cada cidadela no mapa.' }
    ],
    note: 'Um ministro perdido pelo Preço da Derrota volta para o baralho de não influenciados, mas a coroa dele sai do jogo permanentemente. Se várias construções suas forem removidas juntas, o Preço da Derrota é acionado uma única vez.'
  },
  next: 'marqueses'
});
