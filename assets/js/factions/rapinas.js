// Dinastia das Rapinas (as Águias) — facção da caixa base.
window.ROOT_FACTIONS.push({
  id: 'rapinas',
  name: 'Dinastia das Rapinas',
  alias: 'as Águias',
  box: 'base',
  emblem: 'eagle',
  color: { base: '#8FC4F2', ink: '#2A5F91', emblem: '#78B3E8', hero: '#122334' },
  role: 'Decreto e domínio',
  pitch: 'As Rapinas querem restaurar o antigo império dos pássaros: espalham ninhos, pontuam por eles todo Anoitecer e governam clareiras mesmo empatadas. O preço é o Decreto — um roteiro público de ações obrigatórias que cresce a cada turno e cobra caro de quem promete demais.',
  complexity: { level: 4, label: 'Difícil de dominar', note: 'Fácil de entender, traiçoeira de planejar: o Decreto precisa ser cumprido por inteiro toda rodada, sem surpresas.' },
  profile: [2, 4, 2, 3, 2],
  mantra: 'Cada carta precisa de uma clareira. Cada clareira precisa de uma reserva.',
  winBrief: 'Pontue todo Anoitecer pelo espaço mais à direita descoberto na trilha de ninhos. Cada ninho novo acelera a renda — e cada carta no Decreto aumenta o risco de Tumulto.',
  setup: {
    intro: 'Preparação Padrão das Rapinas (manual, 7.3). Escolha onde o império nasce e qual líder vai conduzir o primeiro Decreto.',
    steps: [
      { title: 'Receba guerreiros', text: 'Forme um suprimento de 20 guerreiros ao seu lado.' },
      { title: 'Posicione ninho e guerreiros iniciais', text: 'Coloque 1 ninho e 6 guerreiros numa clareira de canto que não seja a clareira inicial de outro jogador e, se possível, diagonalmente oposta a uma clareira inicial. Essa é a sua clareira inicial.' },
      { title: 'Escolha o líder', text: 'Escolha 1 das 4 cartas de líder (Déspota, Carismático, Construtor ou Comandante) e coloque-a no espaço de líder do seu tabuleiro. Deixe as outras 3 com a frente para cima, empilhadas ao seu lado.' },
      { title: 'Aloque os vizires', text: 'Posicione as 2 cartas de vizires leais nas colunas de decretos acima do seu tabuleiro, conforme indicado na carta do líder escolhido.' },
      { title: 'Preencha as trilhas de ninhos', text: 'Coloque os ninhos restantes nos espaços correspondentes da trilha de ninhos, da direita para a esquerda.' }
    ],
    advanced: 'As dicas de estratégia deste guia foram inspiradas em um PDF de referência que pressupõe a Preparação Avançada e o baralho Exilados e Partisans. Na Avançada, escolha uma clareira inicial (de preferência com dois caminhos de saída) e guarde cartas para a primeira construção e para uma rota alternativa; os passos acima seguem a Preparação Padrão do manual.'
  },
  quick: [
    { icon: 'scroll-text', label: 'Decreto', value: 'Amanhecer: adicione 1 ou 2 cartas (no máx. 1 pássaro)' },
    { icon: 'trophy', label: 'Como pontua', value: 'Todo Anoitecer, pelo espaço mais à direita descoberto da trilha de ninhos' },
    { icon: 'crown', label: 'Líder', value: 'Define onde ficam os 2 vizires e o bônus passivo; 4 opções: Déspota, Carismático, Construtor e Comandante' },
    { icon: 'castle', label: 'Ninhos', value: 'Só 1 por clareira, em clareira que você governa; Recrutar e Construir exigem ninho' },
    { icon: 'users', label: 'Recrutar', value: '1 guerreiro por carta, em clareira do naipe com ninho (2 com o Carismático)' },
    { icon: 'triangle-alert', label: 'Tumulto', value: 'Falhou uma ação? Perde 1 PV por pássaro no Decreto (incluindo vizires), descarta o Decreto (menos os vizires) e troca de líder' },
    { icon: 'swords', label: 'Postura', value: 'Pressão em vários naipes: três ninhos em três naipes costumam ser mais seguros que uma frente gigante' }
  ],
  summary: [
    'As Rapinas são uma facção de presença: cada ninho no mapa aumenta o que você recebe no Anoitecer, e a trilha de ninhos é um termômetro — quanto mais à direita o espaço descoberto, maior a renda. Governar clareiras é fácil para você: os Lordes da Floresta vencem empates pela maior quantidade combinada de guerreiros e construções (desde que você tenha peça na clareira; clareiras vazias não são governadas).',
    'O problema é o Decreto. Todo Amanhecer você adiciona 1 ou 2 cartas da mão ao Decreto (só uma pode ser pássaro) e, no Dia, precisa resolver todas elas coluna por coluna, da esquerda para a direita: Recrutar, Mover, Batalhar e Construir. Para cada carta, a ação ocorre numa clareira do naipe da carta. Se não conseguir resolver qualquer ação por inteiro, cai em Tumulto imediatamente.',
    'No Tumulto você perde 1 PV por carta de pássaro no Decreto (incluindo os vizires leais), descarta o Decreto menos os vizires, vira o líder atual para baixo, escolhe outro entre os que estão com a face para cima (se nenhum estiver, vire todos) e realoca os vizires. O líder define em que colunas os vizires começam e dá um bônus passivo — e o Decreto é montado em cima disso.',
    'Você joga com um roteiro público: os oponentes leem seu futuro. Por isso, toda carta adicionada precisa responder à pergunta "consigo cumprir isso daqui a dois turnos?". Antes de adicionar uma carta, nomeie a clareira exata que a satisfaz e uma reserva caso um ninho caia; se não conseguir nomear as duas, escolha outra carta ou pule a segunda. Às vezes adicionar só 1 carta é o ritmo certo: uma carta a menos agora pode preservar quatro ações extras na próxima rodada.',
    'Sua economia de cartas é simples: compre no Anoitecer e gaste no Amanhecer. O segredo é escolher cartas cujo naipe você consegue cumprir com folga. Recrutar e Construir dependem de ninhos; Mover aceita naipe porque a origem é flexível; Build de naipe é o ponto clássico de falha e Build de pássaro é premium porque protege a máquina inteira. E lembre-se do Desprezo pelo Comércio: cada item fabricado vale só 1 PV (o Construtor ignora isso).'
  ],
  win: {
    intro: 'As Rapinas crescem em degraus: cada ninho aumenta a renda do Anoitecer, mas também o tamanho e a exposição do Decreto.',
    phases: [
      { icon: 'plant-seed', title: '1. Estabelecer (0–8 PV)', text: 'Escolha um líder que combine com sua mão (Déspota se houver local seguro de Construir; Carismático se alcançar lutas neste e no próximo turno; Construtor se os ninhos puderem render criação mais tarde; Comandante se uma luta dura abrir um local de ninho). Use os vizires para ações garantidas e foque em erguer o 2º e o 3º ninho em naipes diferentes. Evite empilhar Recrutar ou Construir cedo; Mover e Batalhar são as colunas mais fáceis.' },
      { icon: 'castle', title: '2. Consolidar (8–20 PV)', text: 'Com 3–4 ninhos, a renda cresce rápido. Três ninhos em três naipes costumam ser mais seguros que uma frente gigante: diversidade de naipes evita Tumulto em cascata. Proteja o ninho que mantém uma coluna do Decreto legal, não só o que tem mais guerreiros. Dê saída aos recrutas: com o Carismático, conte 2 guerreiros no suprimento por Recrutar e tenha para onde movê-los e lutar.' },
      { icon: 'crown', title: '3. Decolar (20–30 PV)', text: 'Conte até 30 antes de montar o Decreto: some os PVs de criação, a batalha provável e o Anoitecer. Mire 0–1 Tumulto; se um estiver vindo, que aconteça depois de Recrutar/Mover/Batalhar e de preferência durante Construir. Às vezes o turno correto é conservador: uma carta a menos agora preserva várias ações depois. Continue pontuando pelos ninhos que sobreviverem e proteja os que você precisa para recomeçar.' }
    ],
    signals: [
      'Você resolve o Decreto inteiro com folga e ainda sobram cartas na mão.',
      'Tem 3+ ninhos no mapa, de preferência em naipes diferentes, e pelo menos 1 guerreiro nas clareiras dos naipes que usa no Decreto.',
      'Você consegue nomear a clareira exata e uma reserva para cada carta que colocou no Decreto.',
      'Tem dois espaços livres reservados em clareiras governadas diferentes e sem ninho.',
      'Seu líder atual combina com as cartas que você tem na mão e com o tabuleiro depois de uma eventual queda.'
    ]
  },
  map: {
    intro: 'O mapa das Rapinas é uma teia de ninhos: cada ninho é um ponto de renda e uma base de operações. O objetivo é cobrir naipes, não só empilhar guerreiros.',
    points: [
      { icon: 'castle', title: 'Onde erguer ninhos', text: 'Clareiras que você já governa, de preferência com 2+ espaços e perto de outras clareiras dos naipes que você costuma ter na mão. Construa ninhos onde eles também sustentem a legalidade futura de Recrutar/Construir e ameacem vários caminhos — não só pelo PV imediato.' },
      { icon: 'route', title: 'Cobertura de naipes', text: 'O Decreto cobra ações em clareiras do naipe da carta. Proteja ao menos um ninho em cada naipe crítico: perder cobertura de naipe costuma doer mais que perder PV. Três ninhos em três naipes são mais seguros que um exército gigante sem local legal para onde ir.' },
      { icon: 'flag', title: 'Espaços de construção reservados', text: 'Reserve dois espaços livres em clareiras governadas diferentes e sem ninho. Se só uma clareira de raposa funcionar, use raposa nela e guarde o pássaro para o outro espaço. Ameace construir para empurrar os inimigos para longe dos seus locais de Construir.' },
      { icon: 'crossed-swords', title: 'Saídas de combate', text: 'Crescimento de recrutas precisa de saída. Adicione Batalha onde ainda haverá alvos depois da reação dos oponentes, não onde eles estão agora. Não persiga guerreiros de baixo valor pelo mapa.' },
      { icon: 'triangle-alert', title: 'Sem ninhos, sem renda', text: 'Se todos os seus ninhos saírem do mapa, o Amanhecer devolve 1 ninho e 3 guerreiros na clareira com menos guerreiros onde caibam. Evite chegar a esse ponto — e proteja os ninhos que você precisaria para recomeçar.' }
    ]
  },
  tips: [
    'Toda carta no Decreto precisa responder: "consigo cumprir isso daqui a dois turnos?". Se não, não entra.',
    'Antes de adicionar uma carta, nomeie a clareira exata que a satisfaz e uma reserva caso um ninho caia. Sem as duas, escolha outra carta ou pule a segunda.',
    'Build de naipe é o ponto clássico de falha; Build de pássaro é premium porque protege a máquina inteira. Em Mover, o naipe costuma ser aceitável porque a origem é flexível.',
    'Às vezes adicionar só 1 carta é o certo: uma carta a menos agora pode preservar quatro ações extras na próxima rodada.',
    'Três ninhos em três naipes costumam ser mais seguros que uma frente gigante. Diversidade de naipes evita Tumulto em cascata.',
    'Proteja o ninho que mantém uma coluna do Decreto legal, não só o ninho com mais guerreiros. Se o único ninho de um naipe está exposto, trate Recrutar daquele naipe como já em perigo.',
    'Reserve dois espaços livres em clareiras governadas diferentes e sem ninho. Se só uma clareira de raposa servir, use raposa lá e guarde o pássaro para o outro espaço.',
    'Mire 0–1 Tumulto. Se ele for inevitável, que venha depois de Recrutar/Mover/Batalhar e de preferência durante Construir.',
    'Conte até 30 antes de montar o Decreto: some criação, batalha e Anoitecer prováveis. Cada pássaro (incluindo vizires) custa 1 PV potencial no Tumulto.',
    'Pássaro no Decreto serve como qualquer naipe, mas só 1 pode entrar por Amanhecer e ele custa 1 PV no Tumulto.',
    'Despota quer cartonagem; Comandante quer lutas confiáveis; Construtor quer jogo longo com criação; Carismático precisa de saída para os 2 guerreiros por Recrutar.',
    'Adicione Batalha onde ainda haja alvos depois da reação dos oponentes, não só porque você tem guerreiros. Use os vizires para ações garantidas.'
  ],
  turn: [
    { name: 'Amanhecer', icon: 'sunrise', items: [
      'Ordens Emergenciais: se não tiver nenhuma carta na mão, compre 1.',
      'Adicione 1 ou 2 cartas da mão ao Decreto, em qualquer coluna — no máximo 1 pode ser de pássaro. Cada coluna pode ter qualquer quantidade de cartas.',
      'Um Novo Ninho: se não tiver nenhum ninho no mapa, coloque 1 ninho e 3 guerreiros numa clareira com a menor quantidade de guerreiros onde todas essas peças possam ser posicionadas.'
    ] },
    { name: 'Dia', icon: 'sun', items: [
      'Primeiro, você pode ativar ninhos para fabricar cartas da sua mão. Cada item criado vale só 1 PV (Desprezo pelo Comércio), exceto com o Construtor.',
      'Depois, resolva o Decreto da coluna esquerda para a direita; em cada coluna, resolva todas as cartas na ordem que quiser.',
      'Para cada carta, faça a ação da coluna numa clareira do naipe da carta: Recrutar (1 guerreiro numa clareira com ninho do naipe; 2 com o Carismático), Mover (mova pelo menos 1 guerreiro de uma clareira do naipe), Batalhar (inicie uma batalha numa clareira do naipe) ou Construir (coloque 1 ninho numa clareira que você governa, do naipe e sem ninho).',
      'Se não puder realizar completamente uma ação, caia em Tumulto imediatamente: perca 1 PV por pássaro no Decreto (incluindo vizires), descarte todas as cartas do Decreto menos os vizires, vire o líder atual para baixo, escolha um novo líder entre os que estão com a face para cima (se nenhum, vire todos) e realoque os vizires. Depois, encerre o Dia e vá para o Anoitecer.'
    ] },
    { name: 'Anoitecer', icon: 'sunset', items: [
      'Receba PVs pelo espaço mais à direita descoberto da trilha de ninhos.',
      'Compre 1 carta, mais 1 por bônus de compra descoberto.',
      'Se tiver mais de 5 cartas na mão, descarte até ficar com 5.'
    ] }
  ],
  mistakes: [
    { title: 'Prometer demais no Decreto', text: 'Adicionar 2 cartas todo turno é tentador, mas cada carta é uma obrigação. Com pouca presença, 1 carta bem escolhida vale mais que 2 que podem falhar — e uma carta a menos agora pode preservar várias ações depois.' },
    { title: 'Ignorar o naipe das clareiras', text: 'O Decreto só funciona em clareiras do naipe certo. Build de naipe é o ponto clássico de falha: se você não tem ninho/presença naquele naipe, não prometa Construir ou Recrutar ali.' },
    { title: 'Esquecer o bônus do líder', text: 'O líder não é só onde ficam os vizires: Carismático recruta 2, Comandante causa +1 dano atacando, Déspota ganha +1 PV ao remover construções ou marcadores em batalha, e Construtor ignora o Desprezo pelo Comércio.' },
    { title: 'Deixar todos os ninhos expostos', text: 'Sem ninhos você não pontua e ainda depende do "Um Novo Ninho". Proteja o ninho que mantém uma coluna do Decreto legal, não apenas o que tem mais guerreiros.' },
    { title: 'Cair em Tumulto sem plano', text: 'Tumulto repetido por acidente é a mesa resolvendo você. Mire 0–1 e, se ele for inevitável, que venha depois de Recrutar/Mover/Batalhar e de preferência durante Construir.' },
    { title: 'Recrutar sem saída', text: 'Com o Carismático, você coloca 2 guerreiros por Recrutar. Se eles não tiverem para onde mover e lutar, viram só mais bocas para alimentar e alvos parados.' },
    { title: 'Guerrear sem alvo estratégico', text: 'Batalha sem alvo que sobreviva à reação dos oponentes é só risco de Tumulto. Use a ameaça de batalha para empurrar inimigos para longe dos seus locais de Construir.' }
  ],
  matchups: [
    { vs: 'marqueses', risk: 'alto', text: 'Vença os empates para cortar a rota de madeira dos gatos e coloque um ninho ali se isso segurar o seu Decreto. Bata na madeira ou em serrarias quando isso impedir a próxima construção deles; caso contrário, não gaste Batalhas à toa.' },
    { vs: 'alianca', risk: 'alto', text: 'Com o Déspota, lucre com simpatia exposta. Entrar e limpar simpatia dispara o Ultraje duas vezes (ao entrar e ao remover), então pese se vale a carta. Bata em uma base para cortar oficiais e apagar o próximo surto da Aliança.' },
    { vs: 'malandro', risk: 'baixo', text: 'Bata nele se o dano aos itens puder forçar um descanso na floresta: isso custa um turno do motor dele. Contra o Funileiro, guarde criações-chave numa coluna do Decreto que você consiga manter legal.' },
    { vs: 'ribeirinhos', risk: 'medio', text: 'Compre deles só se o serviço estabilizar o seu Decreto (uma carta do naipe certo ou Mercenários para governar). Remova entrepostos expostos quando perder metade dos Fundos deles doer mais que o custo da briga.' },
    { vs: 'lagartos', risk: 'medio', text: 'Evite batalhas inúteis que alimentam acólitos: cada guerreiro seu removido defendendo vira acólito. Mate jardins quando isso quebrar a compra ou a pontuação deles, ou quando impedir que dominem uma clareira sua.' },
    { vs: 'toupeiras', risk: 'medio', text: 'Bata em construções expostas para acionar o Preço da Derrota — cada construção removida custa um ministro e uma coroa ao Ducado. Elimine toupeiras isoladas quando isso cortar as opções de Influenciar antes de os Lordes aparecerem.' }
  ],
  extras: null,
  next: 'alianca'
});
