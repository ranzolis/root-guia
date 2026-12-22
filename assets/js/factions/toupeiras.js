// Ducado Subterrâneo (as Toupeiras) — facção da expansão Submundo.
window.ROOT_FACTIONS.push({
  id: 'toupeiras',
  name: 'Ducado Subterrâneo',
  alias: 'as Toupeiras',
  box: 'submundo',
  emblem: 'mole',
  color: { base: '#F0C56A', ink: '#7D5612', emblem: '#E2AE4D', hero: '#2B2112' },
  role: 'Infraestrutura e política',
  pitch: 'O Ducado Subterrâneo cava túneis, ergue cidadelas e mercados e compra ministros com cartas reveladas. Parece lento até o Parlamento começar a render pontos e ações em cascata.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'Muitas peças e decisões: túneis, construção, coroas, ministros e o Preço da Derrota, que pune cada construção perdida.' },
  profile: [4, 3, 4, 4, 4],
  mantra: 'Cave pequeno, governe grande.',
  winBrief: 'Construa cidadelas e mercados, influencie ministros com cartas reveladas e pontue com o Parlamento e a trilha de influência. Tudo começa na Toca e nos três túneis.',
  setup: {
    intro: 'Preparação Padrão do Ducado Subterrâneo (manual, 12.3). A Toca fica ao lado do mapa, um túnel garante a primeira saída e as trilhas já começam montadas.',
    steps: [
      { title: 'Receba guerreiros e túneis', text: 'Forme um suprimento de 20 guerreiros e 3 marcadores de túnel ao seu lado.' },
      { title: 'Prepare a Toca', text: 'Posicione o tabuleiro da Toca próximo ao mapa.' },
      { title: 'Vá para a superfície', text: 'Coloque 2 guerreiros e 1 túnel numa clareira de canto que não seja a inicial de outro jogador e, se possível, diagonalmente oposta a uma clareira inicial. Essa é a sua clareira inicial. Depois, coloque 2 guerreiros em cada clareira adjacente, exceto na Toca.' },
      { title: 'Complete as trilhas', text: 'Posicione as 3 Cidadelas e os 3 Mercados nos espaços correspondentes do seu tabuleiro de facção.' },
      { title: 'Receba os ministros', text: 'Posicione as 9 cartas de ministro, com a frente para cima, no seu baralho de ministros não influenciados.' },
      { title: 'Complete as coroas', text: 'Posicione as 9 coroas nos espaços com PVs do seu tabuleiro de facção.' }
    ],
    advanced: 'As dicas deste guia vêm de um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Os passos acima seguem a Preparação Padrão do manual.'
  },
  quick: [
    { icon: 'castle', label: 'Toca', value: 'Clareira sem naipe adjacente a todo túnel: só peças do Ducado e sempre governada por você. É o seu botão de reset' },
    { icon: 'route', label: 'Túneis', value: '3 túneis; com todos no mapa, pode remover um antes de cavar outro. Túnel conta como peça sua para Influenciar' },
    { icon: 'trophy', label: 'Como pontua', value: 'Influenciar ministros, ações de ministros (Barão, Conde, Duquesa, Banqueiro) e peças inimigas removidas' },
    { icon: 'layers', label: 'No Dia', value: 'Até 2 ações de Montar, depois Parlamento e 1 Influenciar' },
    { icon: 'eye', label: 'Influenciar', value: '1 carta por clareira diferente do naipe com peça sua (túnel conta). A mesma clareira nunca permite 2 cartas' },
    { icon: 'triangle-alert', label: 'Preço da Derrota', value: 'Construção removida? Descarta 1 carta aleatória, devolve o ministro de maior nível e remove a coroa dele do jogo para sempre' }
  ],
  summary: [
    'O Ducado é o motor mais flexível de Root: pode vencer por construções, ministros, criação de itens, pressão de Domínio ou um alcance militar repentino. A Toca deixa você recomeçar; construções expostas atraem o Preço da Derrota.',
    'Seu plano é montar um gabinete: espalhar túneis e peças para Influenciar ministros, usar o Parlamento para multiplicar ações e pontos e escolher o lorde que o seu tabuleiro sustenta. Se você gosta de infraestrutura, política e crescimento em cascata, é a sua facção.'
  ],
  openings: [
    { icon: 'shield', title: 'Terra natal protegida', text: 'Escolha uma terra natal protegida, foque em duas clareiras adjacentes e abra uma terceira para Influenciar quando for seguro. Mantenha 2–3 espaços seguros de construção.' },
    { icon: 'route', title: 'Escolha a abertura', text: 'Fortaleza Lenta (cidadelas + mercado), Sem Construir (recrute, mova e cave), Toupeira Mercantil (mercados para cartas) ou Exército Pesado (cidadelas e Brigadeiro para policiar).' },
    { icon: 'landmark', title: 'Comece pelos comuns', text: 'Compre até ficar com 5 cartas e influencie primeiro os ministros comuns, que custam 2 cartas. Reserve as cartas do próximo Influenciar antes de usar o Banqueiro.' }
  ],
  beginner: {
    intro: 'Um plano simples para as primeiras partidas: cave túneis, construa suas cidadelas e mercados e influencie ministros com cartas reveladas.',
    goal: 'Você ganha PV ao Influenciar ministros (e com as ações deles no Parlamento) e ao remover peças inimigas. A Toca é seu quartel-general: de lá saem guerreiros e túneis.',
    steps: [
      { icon: 'route', title: 'Cave e construa', text: 'Posicione túneis em clareiras diferentes para alcançar o mapa e tente manter 2–3 clareiras seguras de construção. Cidadelas trazem guerreiros no Amanhecer e mercados aumentam suas compras; os dois criam itens no Anoitecer.' },
      { icon: 'landmark', title: 'Monte o gabinete', text: 'Uma vez por turno, use Influenciar para pegar um ministro: revele 2 cartas (comum), 3 (nobre) ou 4 (lorde), uma por clareira do naipe com peça sua — o túnel conta. O ministro influenciado age de graça no Parlamento todo Dia.' },
      { icon: 'crown', title: 'Pontue com o Parlamento e os lordes', text: 'Comece pelos ministros comuns, que custam menos cartas, e escolha os lordes que combinam com o seu tabuleiro: Barão pontua por mercados, Conde por cidadelas e Duquesa pelos três túneis. Construções sem guarda acionam o Preço da Derrota.' }
    ],
    priority: [
      'Mantenha 2–3 clareiras seguras de construção e não construa sem guarda.',
      'Use Influenciar todo turno que conseguir: ministros rendem pontos e ações de graça.',
      'Antes de construir, confira se a clareira está protegida e se você tem cartas para o próximo ministro.',
      'No Anoitecer, fabrique cartas com cidadelas e mercados e compre para repor a mão.'
    ],
    vs: {
      marqueses: 'Se os gatos estiverem crescendo, ataque a serraria ou a madeira que alimenta a próxima construção deles. Mas não deixe construções suas sem guarda: cada uma derrubada aciona o Preço da Derrota.',
      rapinas: 'Cave até o único ninho de um naipe que o Decreto delas exige para Recrutar e ataque ali; negar o último espaço legal de construção também força um Tumulto.',
      alianca: 'Não cave em clareiras com simpatia sem contar o Ultraje, e evite construir onde a Aliança possa fazer Revolta: a Revolta remove construções e aciona o Preço da Derrota.',
      malandro: 'Não monte um buffet de itens para o Malandro Ajudar. Se ele ameaçar seus mercados ou cidadelas com a Besta, guarde uma toupeira para uma batalha no lugar certo.',
      lagartos: 'Construa fora do próximo Pária quando a Santificação estiver disponível (3 acólitos, ou 2 com Pária Odiado): ela troca uma construção sua por um jardim e aciona o Preço da Derrota.',
      ribeirinhos: 'Compre cartas que completem o seu Influenciar e bata em entrepostos quando os Fundos deles estiverem altos. A Toca não aceita entreposto, e os Mercenários não são afetados por Influenciar.'
    }
  },
  win: {
    signals: [
      'Você tem 3+ ministros influenciados e o Parlamento rende pontos ou ações todo turno.',
      'Os 3 túneis estão no mapa e suas construções têm guarnição de 4+ guerreiros.',
      'Você mantém 2–3 espaços seguros de construção e sabe qual coroa está em risco em cada um.',
      'Passou dos 20 PV e ainda tem coroas e ministros de alto nível para influenciar.'
    ]
  },
  tips: [
    'Escolha uma terra natal protegida e foque em duas clareiras adjacentes; abra uma terceira para Influenciar quando for seguro e mantenha 2–3 espaços seguros de construção.',
    'Cave ou mova uma toupeira quando estiver seguro: uma toupeira ou túnel isolado cobre uma clareira de Influenciar sem parecer invasão.',
    'A Toca é o seu botão de reset: recue quando salvar guerreiros e o ritmo dos ministros valer mais do que segurar uma clareira de baixo valor.',
    'Use 4+ guerreiros como guarnição base e some guardas se os rivais puderem batalhar várias vezes, causar dano extra ou remover peças ignorando guardas.',
    'Antes de construir, nomeie a coroa em risco. Construções perdidas juntas disparam o Preço da Derrota uma vez, mas perdas separadas podem custar outra coroa.',
    'A escada de Influenciar é comum 2, nobre 3, lorde 4: uma carta por clareira correspondente com peça do Ducado (o túnel conta). A mesma clareira nunca permite 2 cartas.',
    'Reavalie depois de cada Influenciar: os três primeiros ministros devem abrir caminho para ações, cartas, alcance militar ou um surto de lorde.',
    'Reserve as cartas do próximo Influenciar antes de usar o Banqueiro; a carta de Construir fica de fora até o Anoitecer; Escavar e Banqueiro gastam cartas.',
    'O Brigadeiro e o Prefeito multiplicam ações. Influencie o Brigadeiro primeiro quando o Prefeito for copiá-lo.',
    'Escolha o lorde que o seu tabuleiro sustenta: Barão pontua por mercados, Conde por cidadelas, Duquesa precisa dos três túneis.',
    'Use o Capataz depois que um ministro garantir o governo: revele qualquer carta para construir antes de o Barão ou o Conde pontuarem.'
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
    { title: 'Construir sem guarda', text: 'Cada construção removida aciona o Preço da Derrota: descarte uma carta aleatória, devolva o ministro influenciado de maior nível e remova a coroa dele do jogo para sempre.' },
    { title: 'Construir sem nomear a coroa em risco', text: 'Antes de construir, veja quem alcança a clareira nesta rodada. Um mercado exposto anuncia onde bater e pode custar mais do que abrir mão de duas clareiras vazias.' },
    { title: 'Revelar pássaros sem necessidade', text: 'Pássaros revelados não voltam para a mão no Anoitecer — vão para o descarte. Evite revelá-los se não for usá-los para construir ou influenciar.' },
    { title: 'Achar que pode repetir clareira ao Influenciar', text: 'Cada clareira só permite revelar uma carta correspondente, mesmo com várias peças suas nela; o túnel conta como peça. A mesma clareira nunca permite 2 cartas.' },
    { title: 'Escolher o lorde errado', text: 'Barão pontua por mercados, Conde por cidadelas e Duquesa precisa dos três túneis. Meia Toupeira Mercantil com cidadelas expostas é só alvo.' },
    { title: 'Criar itens de graça para o Malandro', text: 'Não monte um bufê de itens para ele Ajudar e depois Hostilizar. Guarde construções para negar Infâmia e manter as coroas.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Bata na madeira que corta a próxima construção deles ou numa serraria que abra espaço que você consiga segurar. Cada construção sua removida aciona o Preço da Derrota: use o Brigadeiro para reagir rápido.' },
    { vs: 'rapinas', risk: 'medio', text: 'Cave atrás da linha delas para bater no único ninho de um naipe de Recrutar. Negue o último local legal de Construção delas; forçá-las ao Tumulto é uma boa forma de respirar.' },
    { vs: 'alianca', risk: 'medio', text: 'Calcule o Ultraje antes de cavar em clareiras com simpatia. A Revolta remove todas as suas peças de uma clareira simpática, inclusive construções — um desastre com o Preço da Derrota. Não deixe a Aliança juntar simpatia nas clareiras das suas construções.' },
    { vs: 'malandro', risk: 'medio', text: 'Não crie um bufê de itens de graça: atrase itens que ele quer Ajudar a conseguir. A besta pode remover uma construção e acionar o Preço da Derrota; se ele ficar agressivo, uma batalha no lugar certo resolve.' },
    { vs: 'lagartos', risk: 'medio', text: 'Construa fora do próximo Pária se a Santificação estiver disponível (3 acólitos, 2 se Odiado). A Santificação troca uma construção sua por um jardim — Preço da Derrota na certa.' },
    { vs: 'ribeirinhos', risk: 'baixo', text: 'Compre uma carta que complete o seu Influenciar ou Mercenários que garantam governo para uma construção. Bata em entrepostos quando os Fundos deles estiverem cheios. A Toca não aceita entreposto, e Mercenários são peças Ribeirinhas: não são afetados por Influenciar.' }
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
