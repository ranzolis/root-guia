# Guia de bolso de Root

Aplicativo web estático (estilo PWA) em português brasileiro para ajudar a jogar **Root**.
Você escolhe a sua facção, diz se é uma das suas primeiras partidas de Root (para ver um plano simples
para iniciantes) ou se já joga (para ver aberturas e como enfrentar cada facção) e acompanha
resumo, preparação, o seu turno, conselhos, erros comuns e o que fazer contra cada oponente.

> **Aviso:** este é um resumo de apoio feito por fãs. Ele **não substitui o manual oficial** —
> em caso de dúvida, vale sempre *As Leis de Root*.

## Facções incluídas

| Caixa | Facção | Apelido popular |
| --- | --- | --- |
| Base | Marqueses | os Gatos |
| Base | Dinastia das Rapinas | as Águias |
| Base | Aliança da Floresta | a Rebelião |
| Base | Malandro | o Vagabundo |
| Expansão Ribeirinha | Companhia Ribeirinha | os Ribeirinhos |
| Expansão Ribeirinha | Lagartos Cultistas | os Lagartos |
| Submundo | Ducado Subterrâneo | as Toupeiras |
| Submundo | Conspiração Corvídea | *(em breve — card de placeholder)* |

Cada guia traz ainda extras opcionais: **Ministros** (Ducado Subterrâneo) e **Personagens** (Malandro).

## Como executar localmente

O app é 100% estático: não há build nem dependências. Por causa dos caminhos relativos (`./`),
ele pode ser publicado em qualquer subpasta de um servidor HTTP.

```powershell
# dentro da pasta do projeto
python -m http.server 4173
```

Depois abra <http://localhost:4173/>.

- Abrir o `index.html` direto pelo Explorador (`file://`) também funciona como página comum —
  só não haverá service worker/instalação nesse modo.
- O service worker e o botão **Instalar** só funcionam via `http://localhost` ou HTTPS.
- Para testar em outro aparelho da mesma rede: `python -m http.server 4173 --bind 0.0.0.0`
  e acesse pelo IP do computador (a instalação completa exige HTTPS; em HTTP simples o app abre,
  mas o navegador não oferece a instalação).

## Como instalar

- **Android (Chrome/Edge):** menu ⋮ → *Instalar aplicativo* / *Adicionar à tela inicial*.
- **iPhone/iPad (Safari):** botão Compartilhar → *Adicionar à Tela de Início*.
- **Computador (Chrome/Edge):** ícone de instalar na barra de endereço, ou menu ⋮ → *Instalar Guia de bolso de Root*.

O botão **Instalar** no cabeçalho dispara o convite nativo quando o navegador oferece um;
caso contrário, abre instruções passo a passo para o seu aparelho.

Depois de visitado uma vez em `localhost` ou HTTPS, o app funciona offline.

No topo de cada guia, logo depois da facção, há a pergunta **“É uma das suas primeiras partidas de Root?”**:

- **Sim, estou começando** — um **plano simples** que funciona na maioria das mesas, focado em como a facção pontua e vence, mais uma **dica objetiva contra cada facção** (como forçar um Tumulto, cortar a linha de madeira dos Marqueses ou atacar o Malandro sem espadas intactas).
- **Não, já joguei Root** — **aberturas e estratégias** diferentes para testar e uma análise mais detalhada de **cada oponente**.

A escolha fica salva no aparelho e pode ser trocada a qualquer momento no próprio guia.

## O que tem em cada guia

- **Resumo** (elevator pitch): como a facção joga e o que ela quer, com mantra, **o essencial** e **perfil tático** (complexidade das regras, agressividade, cartas na mão, criação de itens e curva de aprendizado, em escala de 1 a 5).
- **Placar de PV** interativo (0–30, com +/− e zerar) — salvo no aparelho por facção.
- **Preparação (setup)** passo a passo, com nota sobre a Preparação Avançada e o baralho Exilados e Partisans.
- **Seu turno, fase por fase**: as ações diárias na ordem em que acontecem (com regras extras quando a facção precisa, como os serviços dos Ribeirinhos).
- **Plano para as primeiras partidas** (modo iniciante): como pontuar e ganhar, o plano passo a passo, prioridades na dúvida e sinais de que você está no caminho.
- **Aberturas e estratégias** (modo completo): três aberturas diferentes para testar e sinais de progresso.
- **Contra o resto da mesa** (nos dois modos): os 6 oponentes com nível de risco. No modo iniciante, uma dica curta e prática contra cada um; no completo, o que observar e como reagir em detalhe.
- **Conselhos para a partida**: checklist com progresso e botão de reset — salvo no aparelho.
- **Erros comuns**, extras opcionais e link para o próximo guia.

Os dados ficam apenas no seu navegador (`localStorage`), nas chaves
`rootguia.v1.experience`, `rootguia.v1.score.<facção>` e `rootguia.v1.tips.<facção>`. Nada é enviado a servidor nenhum.

## Estrutura do projeto

```
index.html                  shell do app (cabeçalho, modal, rodapé, scripts)
manifest.webmanifest        manifesto PWA (ícones, atalhos, cores)
sw.js                       service worker (cache do app shell e modo offline)
favicon.svg
assets/
  css/styles.css            tokens, layout, home, modal
  css/faction.css           página da facção
  fonts/                    Fraunces e Nunito Sans (woff2, locais)
  js/icons.js               ícones SVG inline (window.ROOT_ICONS)
  js/data.js                caixas e facção "em breve"
  js/factions/*.js          conteúdo de cada facção
  js/ui.js                  utilitários de interface
  js/views-home.js          tela inicial
  js/views-faction.js       tela da facção
  js/app.js                 rotas por hash, placar, checklist, modal, PWA
icons/                      ícones PNG (192, 512, maskable, apple-touch, favicon)
```

### Rotas

- `#/` — página inicial
- `#/f/<id>` — guia da facção (`marqueses`, `rapinas`, `alianca`, `malandro`, `ribeirinhos`, `lagartos`, `toupeiras`)

## Publicação

Envie a pasta inteira para qualquer hospedagem estática (GitHub Pages, Netlify, Vercel, etc.).
Todos os caminhos são relativos, então funciona tanto na raiz quanto em subpasta
(ex.: `https://usuario.github.io/root-guia/`).

### Atualizando o cache

Ao alterar qualquer arquivo do app, faça o seguinte antes de publicar:

1. Se adicionou um arquivo novo, inclua-o na lista `APP_SHELL` em `sw.js`.
2. Troque a constante `VERSION` em `sw.js` (ex.: `root-guia-v1` → `root-guia-v2`).

Isso descarta o cache antigo e garante que quem já instalou receba a nova versão.

## Fontes e créditos

- **Regras:** *As Leis de Root* — 8ª versão em português brasileiro (MeepleBR, 09/12/2022),
  usada para conferir nomes, termos e resumos, inclusive os passos de preparação.
- **Estratégia:** resumo de discussões e guias da comunidade e de um PDF de referência em inglês
  (*Root Factions One-Pagers v2.0*), adaptado para português. As dicas desse PDF pressupõem a
  Preparação Avançada e o baralho Exilados e Partisans; os passos de preparação do app seguem a
  Preparação Padrão do manual.
- **Tipografia:** [Fraunces](https://fonts.google.com/specimen/Fraunces) e
  [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans), servidas localmente
  (licença SIL Open Font License).
- **Ilustrações e ícones:** SVG inline próprios; ícones PNG gerados a partir do mesmo desenho.

## Licença e isenção de responsabilidade

Projeto independente, feito por fãs, sem afiliação com a Leder Games ou a MeepleBR.
Root, os nomes das facções e a arte original pertencem aos seus respectivos donos.
