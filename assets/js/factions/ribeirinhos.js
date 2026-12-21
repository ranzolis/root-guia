// Companhia Ribeirinha (os Ribeirinhos) — facção da expansão Ribeirinha.
window.ROOT_FACTIONS.push({
  id: 'ribeirinhos',
  name: 'Companhia Ribeirinha',
  alias: 'os Ribeirinhos',
  box: 'ribeirinha',
  emblem: 'otter',
  color: { base: '#6FD3CC', ink: '#0F6B68', emblem: '#4FBDB7', hero: '#0D2929' },
  role: 'Comércio e serviços',
  pitch: 'Os Ribeirinhos transformam a guerra alheia em negócio: vendem cartas, botes e mercenários, cobram em guerreiros e reinvestem tudo em entrepostos comerciais. Quem não compra deles acaba negociando com quem compra.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'Regras únicas de comércio e negociação com a mesa: o desafio é ler a procura e proteger os Fundos.' },
  winBrief: 'Junte Fundos (guerreiros no seu tabuleiro), faça Dividendos todo Amanhecer e estabeleça entrepostos comerciais para pontuar. Venda serviços para a mesa e ajuste os preços conforme a procura.',
  quick: [
    { icon: 'coins', label: 'Fundos', value: 'Guerreiros na seção Fundos — sua moeda. Comprometer não gasta; gastar devolve ao suprimento.' },
    { icon: 'trophy', label: 'Como pontua', value: 'Dividendos (1 PV por 2 Fundos, se houver entreposto) e entrepostos comerciais (até 18 PV)' },
    { icon: 'sunrise', label: 'Amanhecer', value: 'Protecionismo (Pagamentos vazia → +2 Fundos), Dividendos e Angariar (tudo do tabuleiro vira Fundo)' },
    { icon: 'layers', label: 'No Dia', value: 'Comprometa ou gaste Fundos para Mover, Batalhar, Criar, Comprar ou Recrutar; gaste 2 Fundos para Estabelecer entreposto' },
    { icon: 'handshake', label: 'Serviços', value: 'Carta da Mão, Botes e Mercenários — pagos em guerreiros do comprador na seção Pagamentos' },
    { icon: 'waves', label: 'Rios', value: 'Nadadores: rios são caminhos e você os atravessa ignorando quem governa as clareias' }
  ],
  summary: [
    'Os Ribeirinhos são uma empresa: seus guerreiros são Fundos, e Fundos são ações. No Amanhecer, se a seção de Pagamentos estiver vazia, você ganha 2 Fundos (Protecionismo); se já tiver um entreposto no mapa, pontua 1 PV por cada 2 Fundos (Dividendos); e todos os guerreiros no seu tabuleiro viram Fundos (Angariar).',
    'No Dia você compromete ou gasta Fundos. Comprometer move o guerreiro para a seção de comprometido; gastar devolve o guerreiro ao suprimento. Com isso você Move, Batalha, Recruta (em clareia com rio), Compra cartas e Cria itens. Para Estabelecer um entreposto com guarnição, escolha uma clareia sem entreposto governada por qualquer jogador e gaste 2 Fundos de quem a governa: coloque o entreposto e 1 guerreiro e pontue.',
    'O grande truque é que qualquer jogador pode comprar seus serviços no início do Amanhecer dele: Carta da Mão (pega uma carta da sua mão pública), Botes (rios viram caminhos até o fim do turno dele) e Mercenários (seus guerreiros contam como dele para governar e batalhar contra outros). O pagamento vem em guerreiros do comprador na sua seção de Pagamentos — e cada entreposto seu com peças do comprador na clareia dá direito a mais uma compra por rodada.',
    'No Anoitecer você descarta até ficar com 5 cartas e ajusta os três preços (Carta da Mão, Botes e Mercenários) para o próximo round. Cuidado com a Perturbação do Comércio: se um entreposto é removido, você perde metade dos Fundos, arredondado para cima, e o entreposto sai do jogo. Como seus Fundos são guerreiros parados no tabuleiro, um ataque na hora certa pode esvaziar seu caixa.'
  ],
  win: {
    intro: 'Os Ribeirinhos crescem como um negócio: primeiro clientes, depois entrepostos, depois lucro em escala.',
    phases: [
      { icon: 'coins', title: '1. Abrir o caixa (0–8 PV)', text: 'Venda serviços cedo com preços baixos para a mesa criar o hábito de comprar, acumule Fundos e estabeleça os primeiros entrepostos em clareias movimentadas. O primeiro entreposto já ativa os Dividendos todo Amanhecer.' },
      { icon: 'handshake', title: '2. Expandir o negócio (8–20 PV)', text: 'Com 3–4 entrepostos, seus Dividendos crescem e cada entreposto novo vale mais. Continue vendendo, mas comece a subir preços quando a mesa estiver dependente dos seus Botes e Mercenários.' },
      { icon: 'crown', title: '3. Colher os lucros (20–30 PV)', text: 'Com muitos Fundos, os Dividendos passam a render 4–6 PV por turno, e os entrepostos finais valem muito. Chegue aos 30 PV num surto: guarde Fundos e construa vários entrepostos de uma vez, ou pontue pelos Dividendos antes que alguém ataque seu caixa.' }
    ],
    signals: [
      'Você tem 3+ entrepostos no mapa e seus Dividendos passam de 2 PV por turno.',
      'A mesa está comprando seus serviços com frequência e a seção de Pagamentos está cheia.',
      'Você tem Fundos suficientes para estabelecer um entreposto e ainda fazer outras ações no mesmo turno.',
      'Você já passou dos 20 PV e mantém os Fundos protegidos por entrepostos bem guardados.'
    ]
  },
  map: {
    intro: 'Os Ribeirinhos lucram onde há movimento: rios, entrepostos e clareias disputadas.',
    points: [
      { icon: 'waves', title: 'Rios e clareias ribeirinhas', text: 'Você se move por rios ignorando quem governa as clareias. Comece com seus 4 guerreiros em clareias conectadas ao rio — e prefira entrepostos perto d\'água para vender Botes.' },
      { icon: 'users', title: 'Clareias movimentadas', text: 'Entrepostos em clareias com peças de outros jogadores rendem compras extras de serviços e mais proteção indireta. Evite cantos vazios.' },
      { icon: 'shield', title: 'Proteja o caixa', text: 'Seus Fundos ficam no tabuleiro. Se um entreposto cai, você perde metade dos Fundos, arredondado para cima. Não deixe todos os ovos na mesma clareia.' },
      { icon: 'map-pin', title: 'Onde estabelecer', text: 'A clareia precisa ser governada por alguém (qualquer jogador) e não ter entreposto. Você gasta 2 Fundos de quem a governa — não importa se são seus ou de outro.' }
    ]
  },
  tips: [
    'Venda barato no começo: a mesa precisa criar o hábito de comprar de você.',
    'Suba os preços no Anoitecer quando Botes ou Mercenários estiverem em alta — mas não feche a loja.',
    'Carta da Mão é o serviço mais fácil de oferecer: você compra cartas no Dia e revende.',
    'Exporte cartas fracas: descarte-as para pôr 1 guerreiro em Pagamentos (que vira Fundo no próximo Amanhecer).',
    'Se a seção de Pagamentos esvaziar, o Protecionismo repõe 2 Fundos de graça.',
    'Não lidere cedo: entrepostos valem mais quando você tem Fundos, e ninguém ataca quem não está na frente.',
    'Guarde Fundos para um surto: estabelecer 3 entrepostos num turno pode levar de 20 a 30 PV.',
    'Mercenários são ótimos para quem está atrás, mas o Malandro nunca pode comprá-los.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Protecionismo: se a seção de Pagamentos estiver vazia, coloque 2 guerreiros nela.',
      'Dividendos: se houver ao menos 1 entreposto no mapa, receba 1 PV para cada 2 Fundos (não contam Pagamentos nem comprometidos).',
      'Angariar: mova todos os guerreiros no seu tabuleiro de facção para a seção de Fundos.',
      'No Amanhecer dos outros jogadores: eles podem comprar seus serviços (Carta da Mão, Botes ou Mercenários).'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Mover: comprometa 1 Fundo para 1 movimento.',
      'Batalhar: comprometa 1 Fundo para iniciar 1 batalha.',
      'Recrutar: gaste 1 Fundo para colocar 1 guerreiro em qualquer clareia com rio.',
      'Comprar: comprometa 1 Fundo para comprar 1 carta.',
      'Criar: comprometa Fundos para fabricar uma carta (os guerreiros vão para espaços vazios das trilhas de entrepostos indicadas no custo). Exportar: descarte a carta para pôr 1 guerreiro em Pagamentos.',
      'Estabelecer entreposto com guarnição: gaste 2 Fundos do jogador que governa uma clareia sem entreposto; coloque o entreposto e 1 guerreiro; pontue.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.',
      'Ajuste os preços: mova cada marcador de serviço para qualquer espaço da sua trilha.'
    ] }
  ],
  mistakes: [
    { title: 'Deixar os Fundos desprotegidos', text: 'Fundos são guerreiros parados no tabuleiro. Se um entreposto cair, você perde metade dos Fundos, arredondado para cima.' },
    { title: 'Preço alto demais no começo', text: 'Se ninguém compra, você perde o fluxo de Pagamentos e de compras extras. Comece barato e suba depois.' },
    { title: 'Confundir comprometer com gastar', text: 'Comprometer só tira o guerreiro dos Fundos (ele volta no Angariar); gastar devolve ao suprimento. Planeje os dois.' },
    { title: 'Não comprar cartas no Dia', text: 'Você não compra carta no Anoitecer como as outras facções: use a ação Comprar para ter mão e serviços para vender.' },
    { title: 'Ignorar quem governa a clareia', text: 'Para estabelecer um entreposto, a clareia precisa ser governada por alguém — e os 2 Fundos gastos são de quem a governa.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Eles têm construções em todo lugar e podem atacar seus entrepostos quando quiserem. Em compensação, são ótimos clientes de Botes e Mercenários para atacar as Rapinas ou a Aliança. Não deixe seu caixa cheio exposto.' },
    { vs: 'rapinas', risk: 'medio', text: 'As Rapinas precisam de ninhos e clareias governadas: vender Mercenários para os inimigos delas pode virar o jogo. Seus entrepostos em clareias ribeirinhas, porém, são alvos fáceis para ataques rápidos.' },
    { vs: 'alianca', risk: 'medio', text: 'A simpatia da Aliança não bloqueia seus rios, mas os Mercenários podem ativar a Lei Marcial contra ela. Entrepostos em clareias simpáticas podem ser removidos por Revolta — e você perde metade dos Fundos.' },
    { vs: 'malandro', risk: 'baixo', text: 'O Malandro não pode comprar Mercenários, mas pode comprar Carta da Mão e Botes. Ele não governa clareias, então não atrapalha seus entrepostos diretamente — mas pode atacar seus guerreiros e entrepostos com a besta ou em batalha.' },
    { vs: 'lagartos', risk: 'medio', text: 'Os jardins deles ocupam espaços em clareias que eles governam, e a Santificação pode trocar seu entreposto por um jardim — um golpe duro: você perde o entreposto e metade dos Fundos.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Cidadelas e mercados do Ducado também ocupam clareias, e o Ducado cresce em silêncio. Venda Mercenários para quem estiver atrás dele e mantenha seus entrepostos longe das tocas.' }
  ],
  extras: null,
  next: 'lagartos'
});
