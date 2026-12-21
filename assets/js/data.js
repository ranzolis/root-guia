// Estrutura das caixas e facções que ainda virão.
window.ROOT_FACTIONS = window.ROOT_FACTIONS || [];

window.ROOT_BOXES = [
  {
    id: 'base',
    name: 'Caixa base',
    kicker: 'O jogo fundamental',
    icon: 'package',
    description: 'As quatro facções que vêm no jogo original — e as primeiras que todo mundo deveria aprender.'
  },
  {
    id: 'ribeirinha',
    name: 'Expansão Ribeirinha',
    kicker: 'Comércio, rios e rituais',
    icon: 'waves',
    description: 'A Companhia Ribeirinha vive de vender serviços; os Lagartos Cultistas vivem do que a mesa descarta.'
  },
  {
    id: 'submundo',
    name: 'Expansão Submundo',
    kicker: 'Túneis, ministros e conspirações',
    icon: 'mountain',
    description: 'O Ducado Subterrâneo cava, constrói e influencia ministros. A Conspiração Corvídea chega em breve.'
  }
];

window.ROOT_UPCOMING = [
  {
    id: 'corvos',
    name: 'Conspiração Corvídea',
    alias: 'os Corvos',
    box: 'submundo',
    icon: 'feather',
    text: 'Vem na mesma expansão do Ducado Subterrâneo e entra neste guia numa próxima atualização.'
  }
];
