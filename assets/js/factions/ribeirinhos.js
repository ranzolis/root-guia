// Companhia Ribeirinha (os Ribeirinhos) — facção da expansão Ribeirinha.
window.ROOT_FACTIONS.push({
  id: 'ribeirinhos',
  name: 'Companhia Ribeirinha',
  alias: 'os Ribeirinhos',
  box: 'ribeirinha',
  emblem: 'otter',
  color: { base: '#6FD3CC', ink: '#0F6B68', emblem: '#4FBDB7', hero: '#0D2929' },
  role: 'Comércio e serviços',
  pitch: 'Os Ribeirinhos são uma empresa antes de serem um exército: vendem cartas, botes e mercenários, recebem o pagamento em guerreiros e reinvestem tudo em entrepostos comerciais. Quem não compra deles acaba negociando com quem compra.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'Regras únicas de comércio e negociação com a mesa: o desafio é ler a procura, formar clientes recorrentes e proteger os Fundos e os entrepostos.' },
  profile: [4, 1, 5, 5, 5],
  mantra: 'Seja útil, enriqueça, recolha o lucro.',
  winBrief: 'Junte Fundos (guerreiros no seu tabuleiro), faça Dividendos todo Amanhecer e estabeleça entrepostos comerciais para pontuar. Venda serviços para a mesa e ajuste os preços conforme a procura.',
  setup: {
    intro: 'Preparação Padrão da Companhia Ribeirinha (manual, 11.3). Escolha onde o negócio começa, encha as trilhas de entrepostos e já abra o caixa com Pagamentos.',
    steps: [
      { title: 'Receba guerreiros', text: 'Forme um suprimento de 15 guerreiros ao seu lado.' },
      { title: 'Posicione os guerreiros iniciais', text: 'Coloque 4 guerreiros em uma ou mais clareiras conectadas com o rio. Podem estar na mesma clareira ou divididos entre clareiras ribeirinhas.' },
      { title: 'Preencha as trilhas de entrepostos', text: 'Posicione os 9 entrepostos comerciais nos espaços correspondentes da trilha de entrepostos do seu tabuleiro.' },
      { title: 'Receba os Fundos iniciais', text: 'Posicione 3 guerreiros na seção de Pagamentos do seu tabuleiro.' },
      { title: 'Ajuste os preços iniciais', text: 'Posicione um marcador de serviço em um espaço de cada trilha de serviço (Carta da Mão, Botes e Mercenários), definindo os preços iniciais.' }
    ],
    advanced: 'As dicas de estratégia deste guia foram inspiradas em um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Os passos acima seguem a Preparação Padrão do manual — na Avançada (Apêndice A), as clareiras iniciais e as mãos mudam, e cada facção prepara a partir de uma carta de preparação.'
  },
  quick: [
    { icon: 'coins', label: 'Fundos', value: 'Guerreiros na seção Fundos — sua moeda, inclusive de outros donos. Comprometer não gasta; gastar devolve ao suprimento do dono.' },
    { icon: 'trophy', label: 'Como pontua', value: 'Dividendos (1 PV por 2 Fundos, se houver entreposto), entrepostos (até 18 PV), criações e peças inimigas' },
    { icon: 'sunrise', label: 'Amanhecer', value: 'Protecionismo (Pagamentos vazia → +2 guerreiros seus), Dividendos e Angariar (tudo do tabuleiro vira Fundo)' },
    { icon: 'handshake', label: 'Comprar serviços', value: 'No início do Amanhecer de outro jogador, ele põe guerreiros do próprio suprimento em Pagamentos e compra Carta da Mão, Botes ou Mercenários' },
    { icon: 'layers', label: 'No Dia', value: 'Comprometa ou gaste Fundos para Mover, Batalhar, Criar, Comprar ou Recrutar; gaste 2 Fundos do governante para Estabelecer entreposto' },
    { icon: 'scroll-text', label: 'Preços', value: '1 a 4 por serviço, ajustados no Anoitecer. Abra com 1/1/1 ou 2/1/1; tente 2/2/2 ou 3/2/2 com clientes recorrentes' },
    { icon: 'waves', label: 'Rios', value: 'Nadadores: rios são caminhos e você os atravessa ignorando quem governa as clareiras' }
  ],
  summary: [
    'Os Ribeirinhos são uma empresa primeiro e um exército depois. Convença os oponentes de que comprar de você é mais barato do que perder: Fundos são ações, entrepostos futuros e influência na mesa — guarde os Fundos da facção certa para os entrepostos e comprometa os Fundos inimigos que sobram antes dos seus. Comece centralizado no rio, mire em clientes prováveis e rotas que você consiga usar, e já defina os preços de abertura pensando em quem pode comprar antes do seu primeiro turno.',
    'Os Fundos são guerreiros na sua seção de Fundos, mas não são necessariamente seus: guerreiros de outros jogadores entram ali quando eles compram serviços ou quando você gasta Fundos do governante de uma clareira. No seu Amanhecer, o Protecionismo coloca 2 guerreiros do seu suprimento em Pagamentos se essa seção estiver vazia; os Dividendos pagam 1 PV por cada 2 Fundos (sem contar Pagamentos nem comprometidos) se houver ao menos um entreposto no mapa; e o Angariar move todos os guerreiros presentes no seu tabuleiro de facção para a seção de Fundos. No Dia você compromete ou gasta Fundos para agir: comprometer move o guerreiro para a seção de comprometidos (ele volta aos Fundos no próximo Angariar); gastar devolve o guerreiro ao suprimento do dono — se for um guerreiro de outro jogador, ele volta para o suprimento dele. Você escolhe livremente quais Fundos comprometer e quais gastar; não é obrigado a gastar os guerreiros dos oponentes.',
    'No Dia, comprometer 1 Fundo permite Mover, Batalhar ou Comprar 1 carta; gastar 1 Fundo permite Recrutar (coloque 1 guerreiro em qualquer clareira com rio). Criar exige comprometer Fundos em espaços vazios das trilhas de entrepostos correspondentes aos naipes do custo, e Exportar ignora o efeito da carta para descartá-la e pôr 1 guerreiro Ribeirinho em Pagamentos. Estabelecer um entreposto com guarnição escolhe qualquer clareira sem entreposto governada por algum jogador, gasta 2 Fundos do jogador que a governa (é preciso que esses 2 Fundos estejam na sua seção de Fundos), coloca o entreposto e 1 guerreiro e pontua; o entreposto pode ficar fora do rio. No Anoitecer você descarta até ficar com 5 cartas e ajusta os três preços.',
    'Comprar serviços é assim: no início do Amanhecer de outro jogador (antes das fases dele), ele pode comprar seus serviços. O pagamento não é em cartas nem em pontos: o comprador posiciona guerreiros provenientes do próprio suprimento na sua seção de Pagamentos, em quantidade igual ao custo mostrado na trilha daquele serviço (de 1 a 4). Por rodada, ele pode comprar 1 serviço e mais 1 para cada clareira que tenha um entreposto comercial seu junto a qualquer peça de facção dele. Os guerreiros pagos ficam em Pagamentos e só viram Fundos no seu próximo Angariar. Carta da Mão permite ao comprador pegar qualquer carta da sua mão pública (e repetir se tiver entrepostos suficientes); Botes faz com que ele trate rios como caminhos até o fim do turno dele; Mercenários fazem com que, durante o Dia e o Anoitecer do turno dele, ele trate guerreiros Ribeirinhos como se fossem seus para governar e batalhar contra facções diferentes dos Ribeirinhos.',
    'Os Mercenários têm limites importantes: o comprador não pode movê-los, contá-los para Domínio nem removê-los, exceto como resultado de dano; eles continuam sendo peças dos Ribeirinhos (não são afetados por Hospitais de Batalha dos Marqueses nem por Influenciar do Ducado). Em batalha, o comprador divide o dano igualmente; dano ímpar sai primeiro dos guerreiros dele mesmo, ou de construções/marcadores dele apenas se não houver mais guerreiros na clareira (incluindo mercenários). O Malandro não pode comprar Mercenários e paga de outro jeito: exaure um item por ponto de custo e, para cada item exaurido, você coloca 1 guerreiro Ribeirinho do seu suprimento na sua seção de Pagamentos. Se um comprador batalhar contra o Malandro e um mercenário for removido, quem fica Hostil é a facção compradora, não os Ribeirinhos.',
    'A defesa do negócio é o caixa. Atrase entrepostos expostos: um entreposto nu é isca de PV. Coloque um entreposto cedo se ele destravar uma criação ou vantagem imediata, e combine o primeiro entreposto com a sua mão (coelho e rato são padrões úteis; raposa para uma criação concreta, verificando quem se beneficia dos itens). A Perturbação do Comércio é dura: sempre que um entreposto é removido, você remove metade dos seus Fundos, arredondado para cima, e o entreposto volta para a caixa para sempre — o espaço de criação correspondente na trilha continua destravado. Por isso, se um entreposto estiver exposto, comprometa os Fundos que sobram; com um entreposto seguro, guarde pares para os Dividendos do Amanhecer (1 PV cada) e feche o jogo. Mantenha 2 guerreiros no seu suprimento quando puder: o Protecionismo e o pagamento do Malandro usam guerreiros seus.'
  ],
  win: {
    intro: 'Os Ribeirinhos crescem como um negócio: primeiro clientes e caixa, depois entrepostos e clientes recorrentes, depois um surto de lucro.',
    phases: [
      { icon: 'coins', title: '1. Abrir o caixa (0–8 PV)', text: 'Comece centralizado no rio e mire clientes prováveis e rotas que você consiga usar; já defina preços de abertura para quem pode comprar antes do seu primeiro turno. Compre até 3 cartas cedo para estocar o mercado e mantenha uma prateleira de cinco opções com naipes variados. Atrase entrepostos expostos; um entreposto nu é isca de PV. Coloque um entreposto cedo só se ele destravar uma criação ou vantagem imediata. Combine o primeiro entreposto com a sua mão (coelho e rato são padrões úteis; raposa para uma criação concreta, checando quem lucra com os itens).' },
      { icon: 'handshake', title: '2. Expandir o negócio (8–20 PV)', text: 'Com 3–4 entrepostos, os Dividendos crescem e cada entreposto novo vale mais. Construa procura repetida: um entreposto numa clareira onde um comprador recorrente tem peças dá a ele uma compra extra por turno. Reserve dois Fundos do governante atual por entreposto; entrepostos podem ficar fora do rio. Comprometa os Fundos inimigos que sobram primeiro para comprar, mover, criar ou batalhar; com um entreposto seguro, guarde pares para os Dividendos do Amanhecer (1 PV cada). Torne os Mercenários a solução barata: governe um ponto de estrangulamento que o comprador precise ou estacione guerreiros onde ele quer brigar com um rival. Transforme um turno sem vendas em algo produtivo usando os Fundos do Protecionismo para comprar cartas ou mover até uma clareira onde um rival precise de Mercenários.' },
      { icon: 'crown', title: '3. Colher os lucros (20–30 PV)', text: 'Com muitos Fundos, os Dividendos passam a render 4–6 PV por turno. Conte até 30 somando entrepostos que consegue pagar, criações e peças inimigas que consegue alcançar; os nove entrepostos valem no máximo 18 PV, então garanta PV fora de entreposto antes do surto final: crie por pontos e remova peças inimigas quando estiver policiando o líder. Precifique o ganho do líder: se uma carta a 4 pontos levar o líder aos 30, crie-a ou descarte-a se puder, e só venda uma solução a quem está disparando se o negócio também ajudar a pará-lo. Com um entreposto seguro, guarde pares para fechar nos Dividendos. Se um entreposto cair, você perde metade dos Fundos, arredondado para cima, e o entreposto sai do jogo.' }
    ],
    signals: [
      'Você tem 3+ entrepostos no mapa e seus Dividendos passam de 2 PV por turno.',
      'A mesa está comprando seus serviços com frequência, a seção de Pagamentos enche e há clientes recorrentes.',
      'Você tem Fundos suficientes para estabelecer um entreposto e ainda fazer outras ações no mesmo turno.',
      'Você sabe qual é o seu cliente recorrente, qual serviço resolve o problema dele e qual preço cobrar.',
      'Você passou dos 20 PV, tem um entreposto seguro para guardar pares e mantém 2 guerreiros no suprimento.'
    ]
  },
  map: {
    intro: 'Os Ribeirinhos lucram onde há movimento e necessidade: rios, pontos de estrangulamento, clareiras disputadas e clientes recorrentes.',
    points: [
      { icon: 'waves', title: 'Rios e clareiras ribeirinhas', text: 'Os Nadadores tratam rios como caminhos e ignoram quem governa as clareiras de origem e destino. Comece centralizado no rio, com os 4 guerreiros em clareiras conectadas a ele. Entrepostos podem ficar fora do rio, mas o rio ajuda você a alcançar clientes e a vender Botes.' },
      { icon: 'users', title: 'Clientes recorrentes', text: 'Um entreposto numa clareira onde um comprador recorrente tem qualquer peça de facção dá a ele 1 compra extra de serviço por rodada. Estacione Mercenários em pontos de estrangulamento ou onde o comprador quer brigar com um rival para tornar os Mercenários a solução barata.' },
      { icon: 'shield', title: 'Proteja o caixa', text: 'Seus Fundos ficam no tabuleiro. Se um entreposto cai, você remove metade dos Fundos, arredondado para cima, e o entreposto sai do jogo para sempre (o espaço de criação correspondente continua destravado). Se um entreposto estiver exposto, comprometa os Fundos que sobram; mantenha 2 guerreiros no suprimento para o Protecionismo e para o pagamento do Malandro.' },
      { icon: 'map-pin', title: 'Onde estabelecer', text: 'A clareira precisa ser governada por alguém (qualquer jogador) e não ter entreposto — e você precisa ter 2 Fundos desse governante na sua seção de Fundos. Coloque entrepostos por criação, vantagem ou para fechar o jogo; um entreposto nu é isca. A Toca do Ducado não aceita peças que não sejam do Ducado, então não dá para estabelecer lá.' },
      { icon: 'scroll-text', title: 'A prateleira pública', text: 'Sua mão é pública e funciona como vitrine: opções de naipes diferentes importam porque compradores precisam de soluções específicas. Compre até 3 cartas cedo e mantenha cinco opções. Se uma carta não pode ser vendida com segurança, crie-a; um preço 4 pode dissuadir compradores, que ainda escolhem qualquer carta da mão.' }
    ]
  },
  tips: [
    'Você é uma empresa antes de ser exército: convença os oponentes de que comprar de você é mais barato do que perder. Seja útil, enriqueça e recolha o lucro.',
    'Comece centralizado no rio, mire clientes prováveis e rotas que você consiga usar e defina os preços de abertura para quem pode comprar antes do seu primeiro turno.',
    'Abra com preços 1/1/1 ou 2/1/1 (Carta da Mão/Botes/Mercenários). Com clientes recorrentes, tente 2/2/2 ou 3/2/2. Preço 3 para favorecer a venda; 4 se puder ficar sem ela.',
    'Cobre pelo que o serviço permite fazer neste turno: carta que completa um par de entrepostos (1), naipe específico (2), estabiliza o Decreto ou alimenta Sway (3), arma uma revolta ou surto de PV (4). Botes: rota que também serve ao seu plano (1), economiza movimentos (2), alcança clareira-chave (3), única rota para um surto de PV (4). Mercenários: brigam contra ameaça comum (1), dão governo numa clareira útil (2), destravam construção ou batalha (3), habilitam corrente de construções ou surto de PV (4).',
    'Compre até 3 cartas cedo para estocar o mercado e mantenha uma prateleira de cinco opções com naipes variados. Sua mão é pública: todos veem o que está à venda.',
    'Não espere clientes em silêncio: a cada rodada anuncie o serviço exato que resolve o problema de cada oponente — Decreto, revolta, Sway, rota, criação ou batalha — sem parecer o líder.',
    'Uma venda por 1 ponto pode substituir 2 Fundos do Protecionismo. Se os Marqueses têm 1 Fundo, venda uma carta a eles por 1 para financiar um entreposto numa clareira que eles governam.',
    'Se uma carta a 4 pontos pode levar o líder aos 30, crie-a ou descarte-a se puder. Precifique o ganho do líder: só venda a solução para quem está disparando se o negócio também ajudar a pará-lo.',
    'Reserve dois Fundos do governante atual por entreposto; entrepostos podem ficar fora do rio. Atrase entrepostos expostos: um entreposto nu é isca de PV. Coloque um entreposto cedo só se ele destravar uma criação ou vantagem imediata.',
    'Comprometa os Fundos inimigos que sobram primeiro para comprar, mover, criar ou batalhar. Eles voltam aos Fundos no seu próximo Angariar — e, se você os gastar, voltam ao suprimento do dono.',
    'Você não é obrigado a gastar guerreiros dos oponentes: escolha livremente quais Fundos comprometer e quais gastar. Se um entreposto estiver exposto, comprometa os Fundos que sobram.',
    'O comprador paga com guerreiros do próprio suprimento, colocados na sua seção de Pagamentos, em quantidade igual ao preço da trilha. Eles só viram Fundos no seu próximo Angariar. O Malandro paga exaurindo itens: 1 guerreiro Ribeirinho seu em Pagamentos por item exaurido.',
    'Mantenha 2 guerreiros no seu suprimento: o Protecionismo e o pagamento do Malandro usam guerreiros seus.',
    'Um entreposto onde um comprador recorrente tem peças dá a ele 1 compra extra de serviço por rodada. Torne os Mercenários a solução barata: governe um ponto de estrangulamento que o comprador precisa ou estacione guerreiros onde ele quer brigar.',
    'Um turno sem vendas pode ser produtivo: use os Fundos do Protecionismo para comprar cartas ou mover até uma clareira onde um rival precise de Mercenários.',
    'Conte até 30: nove entrepostos valem no máximo 18 PV, então some entrepostos que consegue pagar, criações e peças inimigas alcançáveis. Com um entreposto seguro, guarde pares para fechar nos Dividendos (1 PV cada).'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Protecionismo: se a seção de Pagamentos estiver vazia, coloque 2 guerreiros do seu suprimento nela.',
      'Dividendos: se houver ao menos 1 entreposto no mapa, receba 1 PV para cada 2 Fundos (não contam Pagamentos nem comprometidos).',
      'Angariar: mova todos os guerreiros presentes no seu tabuleiro de facção para a seção de Fundos.',
      'No início do Amanhecer de outro jogador: ele pode comprar seus serviços. O comprador põe guerreiros do próprio suprimento na sua seção de Pagamentos igual ao custo mostrado na trilha do serviço. Por rodada, ele compra 1 serviço + 1 por entreposto seu numa clareira com qualquer peça de facção dele. O Malandro paga exaurindo 1 item por ponto de custo; para cada item exaurido, você coloca 1 guerreiro Ribeirinho do seu suprimento em Pagamentos.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Comprometer um Fundo move o guerreiro para a seção de comprometidos; gastar um Fundo devolve o guerreiro ao suprimento do dono (se for de outro jogador, volta para o suprimento dele).',
      'Mover: comprometa 1 Fundo para realizar 1 movimento.',
      'Batalhar: comprometa 1 Fundo para iniciar 1 batalha.',
      'Comprar: comprometa 1 Fundo para comprar 1 carta.',
      'Recrutar: gaste 1 Fundo para colocar 1 guerreiro em qualquer clareira com rio.',
      'Criar: comprometa Fundos colocando os guerreiros em espaços vazios das trilhas de entrepostos correspondentes aos naipes do custo para fabricar uma carta. Exportar: descarte a carta para colocar 1 guerreiro Ribeirinho na seção de Pagamentos (em vez de usar o benefício da carta).',
      'Estabelecer entreposto com guarnição: escolha qualquer clareira sem entreposto governada por algum jogador; gaste 2 Fundos do jogador que a governa (eles precisam estar na sua seção de Fundos); coloque o entreposto e 1 guerreiro; pontue.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.',
      'Ajuste os preços: mova cada marcador de serviço para qualquer espaço da respectiva trilha (Carta da Mão, Botes ou Mercenários).'
    ] }
  ],
  mistakes: [
    { title: 'Deixar os Fundos e os entrepostos desprotegidos', text: 'Se um entreposto cai, você remove metade dos Fundos, arredondado para cima, e o entreposto sai do jogo para sempre (o espaço de criação correspondente continua destravado). Se um entreposto estiver exposto, comprometa os Fundos que sobram.' },
    { title: 'Preço alto demais no começo', text: 'Se ninguém compra, você perde o fluxo de Pagamentos e de clientes recorrentes. Abra com 1/1/1 ou 2/1/1, faça a mesa criar o hábito de comprar e só depois tente 2/2/2 ou 3/2/2.' },
    { title: 'Confundir comprometer com gastar', text: 'Comprometer só tira o guerreiro dos Fundos e o coloca em comprometidos (ele volta aos Fundos no próximo Angariar). Gastar devolve o guerreiro ao suprimento do dono — inclusive ao suprimento de um oponente, se o Fundo for dele. Você escolhe livremente quais Fundos usar.' },
    { title: 'Achar que o pagamento vira Fundo na hora', text: 'O comprador paga colocando guerreiros do próprio suprimento na sua seção de Pagamentos, e o Malandro paga com itens exauridos (você coloca guerreiros Ribeirinhos seus em Pagamentos). Esses guerreiros só viram Fundos no seu próximo Angariar.' },
    { title: 'Colocar um entreposto nu ou cedo demais', text: 'Um entreposto nu é isca de PV. Atrase entrepostos expostos; coloque um entreposto cedo apenas se ele destravar uma criação ou vantagem imediata. Combine o primeiro entreposto com a sua mão.' },
    { title: 'Esperar clientes em silêncio', text: 'Os Ribeirinhos precisam narrar valor sem parecer o líder: anuncie o serviço exato que resolve o problema de cada oponente. E transforme um turno sem vendas em algo produtivo com os Fundos do Protecionismo.' },
    { title: 'Construir só na beira do rio', text: 'Entrepostos podem ficar fora do rio. Coloque-os onde há um comprador recorrente com peças (cada entreposto assim dá a ele 1 compra extra por rodada) ou num ponto de estrangulamento que torne os Mercenários a solução barata.' },
    { title: 'Ignorar o placar e os líderes', text: 'Nove entrepostos valem no máximo 18 PV: some criações e peças inimigas alcançáveis. Precifique o ganho do líder — se uma carta a 4 pontos o leva aos 30, crie-a ou descarte-a se puder.' },
    { title: 'Oferecer Mercenários ao Malandro', text: 'O Malandro não pode comprar Mercenários. Se um comprador batalhar contra ele e um mercenário for removido, quem fica Hostil é a facção compradora, não os Ribeirinhos.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Governe corredores de madeira para vender Mercenários aos Marqueses. Use ou crie uma carta-chave antes do Amanhecer deles se ela alimentar um surto de construções. Eles são ótimos clientes de Botes e Mercenários para atacar Rapinas ou a Aliança, mas têm construções em todo lugar e podem derrubar seus entrepostos: não deixe caixa cheio exposto.' },
    { vs: 'rapinas', risk: 'medio', text: 'Cobre caro por uma carta que estabilize o Decreto delas. Ataque um ninho se a perda quebrar um Recrutar de naipe específico. Seus entrepostos em clareiras ribeirinhas são alvos fáceis de ataques rápidos, mas vender Mercenários aos inimigos delas pode virar o jogo.' },
    { vs: 'alianca', risk: 'medio', text: 'Estacione Mercenários em clareiras com simpatia: se o comprador limpar a simpatia, ele paga o Ultraje. Cobre caro por cartas para a próxima Revolta da Aliança. A simpatia não bloqueia seus rios, mas os Mercenários contam como guerreiros do comprador para a Lei Marcial — e uma Revolta numa clareira simpática com seu entreposto aciona a Perturbação do Comércio.' },
    { vs: 'malandro', risk: 'baixo', text: 'Ele paga com itens exauridos e não pode comprar Mercenários. Evite criar o kit ideal dele, para não entregar itens de graça. Se um comprador batalhar contra o Malandro e um mercenário for removido, a facção compradora fica Hostil, não os Ribeirinhos. O peão não governa clareiras, então não atrapalha seus entrepostos diretamente, mas pode atacar seus guerreiros e entrepostos com a besta ou em batalha.' },
    { vs: 'lagartos', risk: 'medio', text: 'Venda os naipes de que eles precisam para Pontuar e fique de olho nas trocas de Domínio. Cobre bem pelos Mercenários que permitem a eles construir jardins e governar clareiras. A Santificação pode trocar seu entreposto por um jardim — um golpe duro: você perde o entreposto e metade dos Fundos. Se os rios encherem de guerreiros, uma Conversão bem colocada muda o controle da clareira.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Cobre o naipe que completa o Sway delas. Ataque uma construção do Ducado se a perda custar um ministro ou uma coroa (Preço da Derrota). Venda Mercenários para quem estiver atrás do Ducado e mantenha seus entrepostos longe das construções expostas delas. A Toca não aceita seu entreposto, e os Mercenários são peças Ribeirinhas: não são afetados por Influenciar.' }
  ],
  extras: null,
  next: 'lagartos'
});
