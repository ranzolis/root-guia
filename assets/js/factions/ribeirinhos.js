// Companhia Ribeirinha (os Ribeirinhos) — facção da expansão Ribeirinha.
window.ROOT_FACTIONS.push({
  id: 'ribeirinhos',
  name: 'Companhia Ribeirinha',
  alias: 'os Ribeirinhos',
  box: 'ribeirinha',
  emblem: 'otter',
  color: { base: '#6FD3CC', ink: '#0F6B68', emblem: '#4FBDB7', hero: '#0D2929' },
  role: 'Comércio e serviços',
  pitch: 'Os Ribeirinhos são uma empresa antes de serem um exército: vendem cartas, botes e mercenários, recebem o pagamento em guerreiros e reinvestem tudo em entrepostos comerciais.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'Regras únicas de comércio e negociação com a mesa: o desafio é ler a procura, formar clientes recorrentes e proteger os Fundos e os entrepostos.' },
  profile: [4, 1, 5, 5, 5],
  mantra: 'Seja útil, enriqueça, recolha o lucro.',
  winBrief: 'Junte Fundos, faça Dividendos todo Amanhecer e estabeleça entrepostos para pontuar. Venda serviços para a mesa e ajuste os preços conforme a procura.',
  setup: {
    intro: 'Preparação Padrão da Companhia Ribeirinha (manual, 11.3). Escolha onde o negócio começa, encha as trilhas de entrepostos e já abra o caixa com Pagamentos.',
    steps: [
      { title: 'Receba guerreiros', text: 'Forme um suprimento de 15 guerreiros ao seu lado.' },
      { title: 'Posicione os guerreiros iniciais', text: 'Coloque 4 guerreiros em uma ou mais clareiras conectadas com o rio (podem estar na mesma clareira ou divididos entre clareiras ribeirinhas).' },
      { title: 'Preencha as trilhas de entrepostos', text: 'Posicione os 9 entrepostos comerciais nos espaços correspondentes da trilha de entrepostos do seu tabuleiro.' },
      { title: 'Receba os Fundos iniciais', text: 'Posicione 3 guerreiros na seção de Pagamentos do seu tabuleiro.' },
      { title: 'Ajuste os preços iniciais', text: 'Posicione um marcador de serviço em um espaço de cada trilha de serviço (Carta da Mão, Botes e Mercenários), definindo os preços iniciais.' }
    ],
    advanced: 'As dicas deste guia vêm de um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Os passos acima seguem a Preparação Padrão do manual.'
  },
  quick: [
    { icon: 'coins', label: 'Fundos', value: 'Guerreiros na seção Fundos — sua moeda, inclusive de outros donos. Comprometer não gasta; gastar devolve ao suprimento do dono.' },
    { icon: 'trophy', label: 'Como pontua', value: 'Dividendos (1 PV por 2 Fundos, se houver entreposto), entrepostos (até 18 PV), criações e peças inimigas' },
    { icon: 'handshake', label: 'Comprar serviços', value: 'No início do Amanhecer de outro jogador, ele põe guerreiros do próprio suprimento em Pagamentos (custo 1–4) e compra' },
    { icon: 'layers', label: 'No Dia', value: 'Comprometa ou gaste Fundos para agir; gaste 2 Fundos do governante para Estabelecer um entreposto' },
    { icon: 'waves', label: 'Rios', value: 'Nadadores: rios são caminhos e você os atravessa ignorando quem governa origem e destino' }
  ],
  summary: [
    'Os Ribeirinhos são uma empresa primeiro e um exército depois. Você vende serviços que os outros já querem — cartas, botes e mercenários — e cobra em guerreiros que viram Fundos, Dividendos e entrepostos comerciais.',
    'O plano é simples: comece com preços baixos para criar clientes, transforme cada entreposto numa renda crescente e proteja o caixa. Quem compra de você financia sua vitória; se ninguém compra, você ainda tem o Protecionismo. Se você gosta de negociar e ler a mesa, é a sua facção.'
  ],
  openings: [
    { icon: 'coins', title: 'Preços de abertura', text: 'Abra com 1/1/1 ou 2/1/1 (Carta da Mão/Botes/Mercenários) para criar o hábito de comprar. Com clientes recorrentes, tente 2/2/2 ou 3/2/2.' },
    { icon: 'scroll-text', title: 'Estoque a prateleira', text: 'Compre até 3 cartas cedo e mantenha cinco opções de naipes variados: sua mão é pública e funciona como vitrine. Atrase entrepostos expostos; um entreposto nu é isca de PV.' },
    { icon: 'handshake', title: 'Combine o primeiro entreposto com a mão', text: 'Coloque um entreposto cedo só se ele destravar uma criação ou vantagem imediata. Coelho e rato são padrões úteis; raposa para uma criação concreta.' }
  ],
  beginner: {
    intro: 'Um plano simples para as primeiras partidas: venda serviços baratos para a mesa, junte Fundos e transforme o caixa em entrepostos.',
    goal: 'Você ganha PV nos Dividendos (1 PV para cada 2 Fundos, se houver entreposto no mapa) e ao Estabelecer entrepostos (até 18 PV). Fundos são guerreiros na sua seção de Fundos — inclusive os que outros jogadores pagam a você.',
    steps: [
      { icon: 'coins', title: 'Abra o negócio com preço baixo', text: 'Comece com preços módicos na Carta da Mão, nos Botes e nos Mercenários. No início do Amanhecer dos outros jogadores, eles pagam com guerreiros do próprio suprimento, colocados na sua seção de Pagamentos.' },
      { icon: 'handshake', title: 'Angarie e estabeleça entrepostos', text: 'No seu Amanhecer, Angarie os guerreiros de Pagamentos para os Fundos. Para Estabelecer um entreposto, gaste 2 Fundos do jogador que governa a clareira escolhida e pontue.' },
      { icon: 'trophy', title: 'Faça o caixa render', text: 'Com entrepostos no mapa, cada par de Fundos vira PV nos Dividendos. Use os Fundos para agir no Dia (Mover, Batalhar, Comprar, Recrutar, Criar) e mantenha seus entrepostos guardados.' }
    ],
    priority: [
      'Cobre barato no começo para a mesa criar o hábito de comprar; depois suba os preços aos poucos.',
      'Angarie sempre que puder: Fundos são suas ações e seus pontos.',
      'Estabeleça entrepostos onde você consiga defendê-los e perto de quem compra seus serviços.',
      'Guarde 2 Fundos do governante antes de tentar Estabelecer — e lembre que não é obrigado a gastar os guerreiros dos oponentes.'
    ],
    vs: {
      marqueses: 'Venda Botes e Mercenários aos gatos em clareiras de madeira, mas mantenha os entrepostos guardados: eles têm construções por todo lado e derrubam um entreposto seu com facilidade.',
      rapinas: 'Cobre caro por uma carta que estabilize o Decreto delas e, se um ninho exposto estiver atrapalhando, tente derrubá-lo: sem o ninho do naipe, o Decreto pode falhar.',
      alianca: 'Estacione Mercenários em clareiras com simpatia: se o comprador limpar a simpatia, ele paga Ultraje. Mas cuidado: uma Revolta num entreposto seu aciona a Perturbação do Comércio e você perde metade dos Fundos.',
      malandro: 'Ele paga com itens exauridos e não pode comprar Mercenários: venda cartas ou Botes a ele só pelo preço que compensa.',
      lagartos: 'Venda os naipes de que eles precisam para Pontuar; mas proteja os entrepostos, porque a Santificação pode trocar um entreposto seu por um jardim — e você perde metade dos Fundos.',
      toupeiras: 'Venda Mercenários para quem estiver atrás do Ducado e cobre caro pelas cartas do naipe que completa o Influenciar delas. A Toca não aceita entreposto seu, e os Mercenários não são afetados por Influenciar.'
    }
  },
  win: {
    signals: [
      'Você tem 3+ entrepostos no mapa e seus Dividendos passam de 2 PV por turno.',
      'A mesa está comprando seus serviços com frequência e a seção de Pagamentos enche.',
      'Você tem Fundos para estabelecer um entreposto e ainda agir no mesmo turno.',
      'Passou dos 20 PV, tem um entreposto seguro para guardar pares e mantém 2 guerreiros no suprimento.'
    ]
  },
  tips: [
    'Comece centralizado no rio, mire clientes prováveis e rotas que você consiga usar; defina preços de abertura para quem pode comprar antes do seu primeiro turno.',
    'Abra com preços baixos e suba conforme a procura: 1 se a carta completa um par de entrepostos, 2 para naipe específico, 3 se estabiliza o Decreto ou alimenta Sway, 4 se arma uma revolta ou surto de PV.',
    'Compre até 3 cartas cedo e mantenha uma prateleira de cinco opções com naipes variados. Sua mão é pública.',
    'Anuncie o serviço exato que resolve o problema de cada oponente a cada rodada — sem parecer o líder.',
    'Atrase entrepostos expostos: um entreposto nu é isca de PV. Se um cair, você perde metade dos Fundos, arredondado para cima, e ele sai do jogo para sempre.',
    'Reserve dois Fundos do governante atual por entreposto; entrepostos podem ficar fora do rio.',
    'Comprometa os Fundos inimigos que sobram primeiro. Você não é obrigado a gastar guerreiros dos oponentes: escolha livremente quais Fundos comprometer e quais gastar.',
    'Mantenha 2 guerreiros no seu suprimento: o Protecionismo e o pagamento do Malandro usam guerreiros seus.',
    'Torne os Mercenários a solução barata: governe um ponto de estrangulamento que o comprador precise ou estacione guerreiros onde ele quer brigar.',
    'Se uma carta a 4 pontos pode levar o líder aos 30, crie-a ou descarte-a se puder. Nove entrepostos valem no máximo 18 PV: some criações e peças inimigas alcançáveis.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Protecionismo: se a seção de Pagamentos estiver vazia, coloque 2 guerreiros do seu suprimento nela.',
      'Dividendos: se houver ao menos 1 entreposto no mapa, receba 1 PV para cada 2 Fundos (não contam Pagamentos nem comprometidos).',
      'Angariar: mova todos os guerreiros presentes no seu tabuleiro de facção para a seção de Fundos.',
      'No início do Amanhecer de outro jogador, ele pode comprar seus serviços — veja o quadro “Serviços, compra e pagamento” abaixo.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Comprometer um Fundo move o guerreiro para a seção de comprometidos; gastar um Fundo devolve o guerreiro ao suprimento do dono (se for de outro jogador, volta para o suprimento dele).',
      'Mover: comprometa 1 Fundo para realizar 1 movimento.',
      'Batalhar: comprometa 1 Fundo para iniciar 1 batalha.',
      'Comprar: comprometa 1 Fundo para comprar 1 carta.',
      'Recrutar: gaste 1 Fundo para colocar 1 guerreiro em qualquer clareira com rio.',
      'Criar: comprometa Fundos em espaços vazios das trilhas de entrepostos correspondentes aos naipes do custo para fabricar uma carta. Exportar: descarte a carta para colocar 1 guerreiro Ribeirinho na seção de Pagamentos (em vez de usar o benefício da carta).',
      'Estabelecer entreposto com guarnição: escolha qualquer clareira sem entreposto governada por algum jogador; gaste 2 Fundos do jogador que a governa (eles precisam estar na sua seção de Fundos); coloque o entreposto e 1 guerreiro; pontue.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.',
      'Ajuste os preços: mova cada marcador de serviço para qualquer espaço da respectiva trilha (Carta da Mão, Botes ou Mercenários).'
    ] }
  ],
  turnExtra: {
    title: 'Serviços, compra e pagamento',
    icon: 'handshake',
    items: [
      'Quem pode comprar: no início do Amanhecer de outro jogador, ele pode comprar 1 serviço + 1 por entreposto seu numa clareira com qualquer peça de facção dele. O pagamento é feito posicionando guerreiros do próprio suprimento dele na sua seção de Pagamentos, em quantidade igual ao custo mostrado na trilha do serviço (1–4). Esses guerreiros só viram Fundos no seu próximo Angariar.',
      'Carta da Mão: o comprador pega qualquer carta da sua mão pública (e repete se tiver entrepostos suficientes).',
      'Botes: o comprador trata rios como caminhos até o fim do turno dele.',
      'Mercenários: durante o Dia e o Anoitecer do turno dele, o comprador trata guerreiros Ribeirinhos como se fossem seus para governar e batalhar contra facções diferentes dos Ribeirinhos. Não pode movê-los, contá-los para Domínio nem removê-los, exceto como resultado de dano; eles continuam sendo peças Ribeirinhas (não são afetados por Hospitais de Batalha dos Marqueses nem por Influenciar do Ducado). Em batalha, o comprador divide o dano igualmente; dano ímpar sai primeiro dos guerreiros dele, ou de construções/marcadores dele apenas se não houver mais guerreiros na clareira (incluindo mercenários).',
      'Malandro: não pode comprar Mercenários e paga exaurindo 1 item por ponto de custo; para cada item exaurido, você coloca 1 guerreiro Ribeirinho do seu suprimento na seção de Pagamentos. Se um comprador batalhar contra o Malandro e um mercenário for removido, quem fica Hostil é a facção compradora, não os Ribeirinhos.',
      'Fundos de outros donos: você escolhe livremente quais Fundos comprometer e quais gastar — não é obrigado a gastar os guerreiros dos oponentes. Comprometer só move o guerreiro para a seção de comprometidos (ele volta aos Fundos no próximo Angariar); gastar devolve o guerreiro ao suprimento do dono.'
    ]
  },
  mistakes: [
    { title: 'Deixar Fundos e entrepostos desprotegidos', text: 'Se um entreposto cai, você remove metade dos Fundos, arredondado para cima, e o entreposto sai do jogo para sempre (o espaço de criação correspondente continua destravado). Se um entreposto estiver exposto, comprometa os Fundos que sobram.' },
    { title: 'Preço alto demais no começo', text: 'Se ninguém compra, você perde o fluxo de Pagamentos. Abra com preços baixos e só suba depois que a mesa criar o hábito de comprar.' },
    { title: 'Confundir comprometer com gastar', text: 'Comprometer tira o guerreiro dos Fundos e o coloca em comprometidos (volta no próximo Angariar). Gastar devolve o guerreiro ao suprimento do dono — inclusive de um oponente. Você escolhe livremente quais Fundos usar.' },
    { title: 'Achar que o pagamento vira Fundo na hora', text: 'O comprador põe guerreiros do próprio suprimento em Pagamentos, e o Malandro paga com itens exauridos (você põe guerreiros Ribeirinhos seus em Pagamentos). Eles só viram Fundos no seu próximo Angariar.' },
    { title: 'Colocar um entreposto nu ou cedo demais', text: 'Um entreposto nu é isca de PV. Atrase entrepostos expostos; coloque um cedo só se destravar uma criação ou vantagem imediata.' },
    { title: 'Construir só na beira do rio', text: 'Entrepostos podem ficar fora do rio e precisam de 2 Fundos do governante na sua seção de Fundos. A Toca do Ducado não aceita entreposto. Coloque-os onde um comprador recorrente tem peças ou num ponto de estrangulamento.' },
    { title: 'Ignorar o placar e os líderes', text: 'Nove entrepostos valem no máximo 18 PV: some criações e peças inimigas alcançáveis. Se uma carta a 4 pontos pode levar o líder aos 30, crie-a ou descarte-a se puder.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Governe corredores de madeira para vender Mercenários aos Marqueses. Eles são ótimos clientes de Botes e Mercenários, mas têm construções em todo lugar e podem derrubar seus entrepostos: não deixe caixa cheio exposto.' },
    { vs: 'rapinas', risk: 'medio', text: 'Cobre caro por uma carta que estabilize o Decreto delas. Remova um ninho se a perda quebrar um Recrutar de naipe específico. Vender Mercenários aos inimigos delas pode virar o jogo.' },
    { vs: 'alianca', risk: 'medio', text: 'Estacione Mercenários em clareiras com simpatia: se o comprador limpar a simpatia, ele paga Ultraje. Cobre caro por cartas para a próxima Revolta. Uma Revolta num entreposto seu aciona a Perturbação do Comércio.' },
    { vs: 'malandro', risk: 'baixo', text: 'Ele paga com itens exauridos e não pode comprar Mercenários. Evite criar o kit ideal dele de graça. Se um comprador batalhar contra o Malandro e um mercenário for removido, quem fica Hostil é o comprador.' },
    { vs: 'lagartos', risk: 'medio', text: 'Venda os naipes de que eles precisam para Pontuar. A Santificação pode trocar seu entreposto por um jardim — você perde o entreposto e metade dos Fundos. Se os rios encherem de guerreiros, cuidado com Conversão e Cruzada.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Cobre o naipe que completa o Sway delas. Venda Mercenários para quem estiver atrás do Ducado. A Toca não aceita seu entreposto, e os Mercenários são peças Ribeirinhas: não são afetados por Influenciar.' }
  ],
  extras: null,
  next: 'lagartos'
});
