// Página de uma facção: hero, escolha de experiência, seções e CTA para o próximo guia.
(function () {
  'use strict';
  var UI = window.UI;
  var icon = UI.icon, esc = UI.esc, themeVars = UI.themeVars, complexityDots = UI.complexityDots;

  window.ROOT_VIEWS = window.ROOT_VIEWS || {};

  var RISK = { alto: 'Risco alto', medio: 'Risco médio', baixo: 'Risco baixo' };
  var PROFILE_LABELS = [
    'Complexidade das regras',
    'Agressividade',
    'Cartas na mão',
    'Criação de itens',
    'Curva de aprendizado'
  ];

  function byId(id) {
    var list = window.ROOT_FACTIONS;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function boxName(id) {
    var list = window.ROOT_BOXES;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].name;
    return '';
  }

  function secHead(num, title, lead, anchor) {
    return '' +
      '<header class="sec-head reveal">' +
        '<span class="sec-num" aria-hidden="true">' + num + '</span>' +
        '<div class="sec-head-text">' +
          '<h2' + (anchor ? ' id="t-' + anchor + '"' : '') + '>' + esc(title) + '</h2>' +
          '<p>' + esc(lead) + '</p>' +
        '</div>' +
      '</header>';
  }

  function profileHTML(profile) {
    if (!profile || !profile.length) return '';
    var rows = '';
    for (var i = 0; i < profile.length && i < PROFILE_LABELS.length; i++) {
      var val = Math.max(1, Math.min(5, parseInt(profile[i], 10) || 1));
      var dots = '';
      for (var d = 1; d <= 5; d++) dots += '<i' + (d <= val ? ' class="on"' : '') + '></i>';
      rows += '<li class="prof-row">' +
        '<span class="prof-label">' + esc(PROFILE_LABELS[i]) + '</span>' +
        '<span class="prof-dots" role="img" aria-label="' + val + ' de 5">' + dots + '</span>' +
      '</li>';
    }
    return '' +
      '<div class="panel profile-panel reveal">' +
        '<h3>' + icon('compass') + ' Perfil tático</h3>' +
        '<ul class="profile-list">' + rows + '</ul>' +
        '<p class="profile-note">Escala de 1 a 5, do menor para o maior.</p>' +
      '</div>';
  }

  function setupHTML(setup) {
    if (!setup) return '';
    var steps = '';
    for (var i = 0; i < setup.steps.length; i++) {
      var st = setup.steps[i];
      steps += '' +
        '<article class="setup-step reveal" style="--delay:' + ((i % 2) * 70) + 'ms">' +
          '<span class="setup-num" aria-hidden="true">' + (i + 1) + '</span>' +
          '<div><h3>' + esc(st.title) + '</h3><p>' + esc(st.text) + '</p></div>' +
        '</article>';
    }
    return '' +
      '<section class="sec sec-alt" id="setup" aria-labelledby="t-setup">' +
        '<div class="container">' +
          secHead('02', 'Preparação (setup)', setup.intro, 'setup') +
          '<div class="setup-grid">' + steps + '</div>' +
          (setup.advanced ? '<p class="setup-advanced reveal">' + icon('info') + ' <span>' + esc(setup.advanced) + '</span></p>' : '') +
        '</div>' +
      '</section>';
  }

  function signalsPanel(f) {
    var signals = '';
    for (var s = 0; s < f.win.signals.length; s++) {
      signals += '<li>' + icon('circle-check') + '<span>' + esc(f.win.signals[s]) + '</span></li>';
    }
    return '' +
      '<div class="panel signals-panel reveal">' +
        '<h3>' + icon('sparkles') + ' Sinais de que você está no caminho</h3>' +
        '<ul class="signals-list">' + signals + '</ul>' +
      '</div>';
  }

  // Escolha de experiência: aparece no topo do guia, depois da facção escolhida.
  function modeHTML(f, experience) {
    var current = experience === 'veterano' ? 'veterano' : 'novato';
    function opt(mode, iconName, tag, title, desc) {
      var on = current === mode;
      return '' +
        '<button class="mode-opt' + (on ? ' is-on' : '') + '" type="button" data-action="set-experience" data-mode="' + mode + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          '<span class="mode-icon" aria-hidden="true">' + icon(iconName) + '</span>' +
          '<span class="mode-copy">' +
            '<span class="mode-tag">' + tag + '</span>' +
            '<strong>' + title + '</strong>' +
            '<span class="mode-desc">' + desc + '</span>' +
          '</span>' +
          '<span class="mode-check" aria-hidden="true">' + icon('check') + '</span>' +
        '</button>';
    }
    return '' +
      '<section class="mode-pick" id="modo" aria-labelledby="t-modo">' +
        '<div class="container">' +
          '<div class="mode-card">' +
            '<div class="mode-head">' +
              '<p class="kicker">Antes de começar</p>' +
              '<h2 id="t-modo">É uma das suas primeiras partidas de Root?</h2>' +
              '<p>Escolha o tipo de guia para <strong>' + esc(f.name) + '</strong>. Dá para trocar quando quiser.</p>' +
            '</div>' +
            '<div class="mode-options" role="group" aria-label="Escolha o modo do guia">' +
              opt('novato', 'sparkles', 'Primeira vez', 'Sim, estou começando', 'Um plano simples que funciona na maioria das mesas: como pontuar, como vencer e uma dica objetiva contra cada facção.') +
              opt('veterano', 'swords', 'Já conheço o jogo', 'Não, já joguei Root', 'Aberturas diferentes, sinais de progresso e como jogar contra cada facção.') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function beginnerHTML(f) {
    var b = f.beginner;
    if (!b) return '';
    var steps = '';
    for (var i = 0; i < b.steps.length; i++) {
      var st = b.steps[i];
      steps += '' +
        '<article class="opening-card plan-card reveal" style="--delay:' + ((i % 2) * 70) + 'ms">' +
          '<span class="opening-icon">' + icon(st.icon) + '</span>' +
          '<div><span class="plan-step">Passo ' + (i + 1) + '</span><h4>' + esc(st.title) + '</h4><p>' + esc(st.text) + '</p></div>' +
        '</article>';
    }
    var priority = '';
    for (var p = 0; p < b.priority.length; p++) priority += '<li>' + esc(b.priority[p]) + '</li>';
    return '' +
      '<section class="sec sec-alt" id="plano" aria-labelledby="t-plano">' +
        '<div class="container">' +
          secHead('04', 'Plano para as primeiras partidas', b.intro, 'plano') +
          '<div class="panel goal-panel reveal">' +
            '<h3>' + icon('target') + ' Como pontuar e ganhar</h3>' +
            '<p>' + esc(b.goal) + '</p>' +
          '</div>' +
          '<h3 class="subhead reveal">' + icon('footprints') + ' O plano, passo a passo</h3>' +
          '<div class="opening-grid">' + steps + '</div>' +
          '<div class="panel priority-panel reveal">' +
            '<h3>' + icon('list-checks') + ' Na dúvida, faça nesta ordem</h3>' +
            '<ol class="priority-list">' + priority + '</ol>' +
          '</div>' +
          signalsPanel(f) +
        '</div>' +
      '</section>';
  }

  function aberturasHTML(f) {
    var openings = '';
    for (var op = 0; op < f.openings.length; op++) {
      var o = f.openings[op];
      openings += '' +
        '<article class="opening-card reveal" style="--delay:' + ((op % 2) * 70) + 'ms">' +
          '<span class="opening-icon">' + icon(o.icon) + '</span>' +
          '<div><h4>' + esc(o.title) + '</h4><p>' + esc(o.text) + '</p></div>' +
        '</article>';
    }
    return '' +
      '<section class="sec sec-alt" id="aberturas" aria-labelledby="t-aberturas">' +
        '<div class="container">' +
          secHead('04', 'Aberturas e estratégias', 'Três formas diferentes de abrir a partida — teste e veja qual combina com a sua mão e com a mesa.', 'aberturas') +
          '<h3 class="subhead reveal">' + icon('flag') + ' Primeiros turnos</h3>' +
          '<div class="opening-grid">' + openings + '</div>' +
          signalsPanel(f) +
        '</div>' +
      '</section>';
  }

  function modeCtaHTML() {
    return '' +
      '<div class="panel mode-cta reveal">' +
        '<div class="mode-cta-copy">' +
          '<h3>' + icon('swords') + ' Quer ir além?</h3>' +
          '<p>No modo completo você vê aberturas diferentes e estratégias mais detalhadas contra cada facção.</p>' +
        '</div>' +
        '<button class="btn btn-soft" type="button" data-action="set-experience" data-mode="veterano" data-scroll="aberturas">Ver aberturas e estratégias</button>' +
      '</div>';
  }

  function sections(f, experience) {
    var novice = experience !== 'veterano';
    var out = [];

    out.push(modeHTML(f, experience));

    // 01 — Resumo (elevator pitch) + essencial + perfil + placar
    var paras = '', quick = '';
    for (var i = 0; i < f.summary.length; i++) paras += '<p>' + esc(f.summary[i]) + '</p>';
    for (var q = 0; q < f.quick.length; q++) {
      quick += '<li><span class="quick-icon">' + icon(f.quick[q].icon) + '</span><div><span class="quick-label">' + esc(f.quick[q].label) + '</span><span class="quick-value">' + esc(f.quick[q].value) + '</span></div></li>';
    }
    var mantra = f.mantra ? '' +
      '<blockquote class="mantra reveal">' +
        '<span class="mantra-icon" aria-hidden="true">' + icon('feather') + '</span>' +
        '<div><span class="mantra-label">Mantra</span><p>' + esc(f.mantra) + '</p></div>' +
      '</blockquote>' : '';
    out.push('' +
      '<section class="sec" id="resumo" aria-labelledby="t-resumo">' +
        '<div class="container">' +
          secHead('01', 'Resumo', 'O plano da facção em poucas palavras — para decidir se é a sua e lembrar do que ela quer.', 'resumo') +
          '<div class="resumo-grid">' +
            '<div class="resumo-copy">' + mantra + '<div class="prose reveal">' + paras + '</div></div>' +
            '<aside class="resumo-side" aria-label="O essencial, perfil tático e placar">' +
              '<div class="panel quick-panel reveal">' +
                '<h3>' + icon('layers') + ' O essencial</h3>' +
                '<ul class="quick-list">' + quick + '</ul>' +
              '</div>' +
              profileHTML(f.profile) +
              '<div class="panel score-panel reveal" id="score-panel">' +
                '<div class="score-head">' +
                  '<h3>' + icon('flag') + ' Placar de PV</h3>' +
                  '<button class="link-btn" type="button" data-action="score-reset" aria-label="Zerar placar de PV">' + icon('rotate-ccw') + ' Zerar</button>' +
                '</div>' +
                '<div class="score-display">' +
                  '<button class="score-btn" type="button" data-action="score-minus" aria-label="Diminuir 1 ponto de vitória">' + icon('minus') + '</button>' +
                  '<div class="score-value"><span data-score-value aria-live="polite">0</span><small>/ 30 PV</small></div>' +
                  '<button class="score-btn score-plus" type="button" data-action="score-plus" aria-label="Aumentar 1 ponto de vitória">' + icon('plus') + '</button>' +
                '</div>' +
                '<div class="score-bar" role="progressbar" aria-label="Progresso até 30 PV" aria-valuemin="0" aria-valuemax="30" aria-valuenow="0" data-score-progress><i data-score-bar></i></div>' +
                '<p class="score-msg" data-score-msg>Marque seus pontos conforme a partida anda.</p>' +
              '</div>' +
            '</aside>' +
          '</div>' +
        '</div>' +
      '</section>');

    // 02 — Preparação (setup)
    out.push(setupHTML(f.setup));

    // 03 — Seu turno (ações diárias)
    var turns = '';
    for (var tu = 0; tu < f.turn.length; tu++) {
      var tn = f.turn[tu], items = '';
      for (var it = 0; it < tn.items.length; it++) items += '<li>' + esc(tn.items[it]) + '</li>';
      turns += '' +
        '<article class="turn-card turn-' + tn.icon + ' reveal" style="--delay:' + (tu * 90) + 'ms">' +
          '<header class="turn-head"><span class="turn-icon">' + icon(tn.icon) + '</span><h3>' + esc(tn.name) + '</h3></header>' +
          '<ul class="turn-list">' + items + '</ul>' +
        '</article>';
    }
    var turnExtra = '';
    if (f.turnExtra) {
      var extraItems = '';
      for (var te = 0; te < f.turnExtra.items.length; te++) extraItems += '<li>' + esc(f.turnExtra.items[te]) + '</li>';
      turnExtra = '' +
        '<div class="panel rules-panel reveal">' +
          '<h3>' + icon(f.turnExtra.icon || 'scroll-text') + ' ' + esc(f.turnExtra.title) + '</h3>' +
          '<ul class="rules-list">' + extraItems + '</ul>' +
        '</div>';
    }
    out.push('' +
      '<section class="sec" id="turno" aria-labelledby="t-turno">' +
        '<div class="container">' +
          secHead('03', 'Seu turno, fase por fase', 'As ações do dia a dia, na ordem em que acontecem.', 'turno') +
          '<div class="turn-grid">' + turns + '</div>' +
          turnExtra +
        '</div>' +
      '</section>');

    // 04 — Iniciante: plano simples | Veterano: aberturas diferentes
    out.push(novice ? beginnerHTML(f) : aberturasHTML(f));

    // 05 — Conselhos (checklist)
    var tips = '';
    for (var t = 0; t < f.tips.length; t++) {
      tips += '<li><button class="tip-item" type="button" role="checkbox" aria-checked="false" data-action="tip-toggle" data-tip="' + t + '">' +
        '<span class="tip-box" aria-hidden="true">' + icon('check') + '</span>' +
        '<span class="tip-text">' + esc(f.tips[t]) + '</span>' +
      '</button></li>';
    }
    out.push('' +
      '<section class="sec" id="lembretes" aria-labelledby="t-lembretes">' +
        '<div class="container">' +
          secHead('05', 'Conselhos para a partida', 'Marque conforme internalizar. O progresso fica salvo neste aparelho.', 'lembretes') +
          '<div class="panel tips-panel reveal">' +
            '<div class="tips-top">' +
              '<div><h3>' + icon('list-checks') + ' Checklist de conselhos</h3>' +
              '<p class="tips-count"><strong data-tips-count>0</strong> de ' + f.tips.length + ' marcados</p></div>' +
              '<button class="btn btn-soft btn-sm" type="button" data-action="tips-reset">' + icon('rotate-ccw') + ' Limpar</button>' +
            '</div>' +
            '<div class="tips-bar" role="progressbar" aria-label="Progresso dos conselhos" aria-valuemin="0" aria-valuemax="' + f.tips.length + '" aria-valuenow="0" data-tips-progress><i data-tips-bar></i></div>' +
            '<ul class="tips-list">' + tips + '</ul>' +
            '<p class="tips-done" data-tips-done hidden>' + icon('trophy') + ' Tudo marcado! Agora é só levar o plano para a mesa.</p>' +
          '</div>' +
        '</div>' +
      '</section>');

    // 06 — Erros comuns
    var mistakes = '';
    for (var e = 0; e < f.mistakes.length; e++) {
      mistakes += '' +
        '<article class="mistake-card reveal" style="--delay:' + ((e % 2) * 70) + 'ms">' +
          '<span class="mistake-icon">' + icon('triangle-alert') + '</span>' +
          '<div><h3>' + esc(f.mistakes[e].title) + '</h3><p>' + esc(f.mistakes[e].text) + '</p></div>' +
        '</article>';
    }
    out.push('' +
      '<section class="sec sec-alt" id="erros" aria-labelledby="t-erros">' +
        '<div class="container">' +
          secHead('06', 'Erros comuns', 'As armadilhas em que quem joga de ' + esc(f.name) + ' mais costuma cair.', 'erros') +
          '<div class="mistake-grid">' + mistakes + '</div>' +
        '</div>' +
      '</section>');

    // 07 — Contra o resto da mesa (simples no modo iniciante, detalhado no completo)
    var mus = '';
    for (var k = 0; k < f.matchups.length; k++) {
      var mu = f.matchups[k];
      var opp = byId(mu.vs);
      if (!opp) continue;
      var muText = novice ? (f.beginner.vs && f.beginner.vs[mu.vs]) : mu.text;
      if (!muText) continue;
      mus += '' +
        '<article class="mu-card reveal" style="' + themeVars(opp.color) + '--delay:' + ((k % 3) * 70) + 'ms">' +
          '<header class="mu-head">' +
            '<span class="mu-emblem" aria-hidden="true">' + icon(opp.emblem) + '</span>' +
            '<div class="mu-who">' +
              '<span class="mu-vs">Contra</span>' +
              '<h3><a href="#/f/' + opp.id + '" aria-label="Abrir o guia de ' + esc(opp.name) + '">' + esc(opp.name) + '</a></h3>' +
              '<span class="mu-alias">' + esc(opp.alias) + '</span>' +
            '</div>' +
            '<span class="risk risk-' + mu.risk + '">' + (RISK[mu.risk] || 'Atenção') + '</span>' +
          '</header>' +
          '<p>' + esc(muText) + '</p>' +
        '</article>';
    }
    out.push('' +
      '<section class="sec" id="mesa" aria-labelledby="t-mesa">' +
        '<div class="container">' +
          secHead('07', 'Contra o resto da mesa', novice ? 'Uma dica simples para cada oponente — o que observar e atacar mesmo nas primeiras partidas.' : 'O que observar e como reagir diante de cada oponente.', 'mesa') +
          '<div class="mu-grid">' + mus + '</div>' +
          (novice ? modeCtaHTML() : '') +
        '</div>' +
      '</section>');

    // 08 — Extras opcionais (ministros / personagens)
    if (f.extras) {
      var exItems = '';
      for (var x = 0; x < f.extras.items.length; x++) {
        var ex = f.extras.items[x];
        exItems += '' +
          '<article class="extra-card reveal" style="--delay:' + ((x % 3) * 70) + 'ms">' +
            '<div class="extra-top"><span class="extra-icon">' + icon(ex.icon) + '</span><div><h3>' + esc(ex.name) + '</h3><span class="extra-badge">' + esc(ex.badge) + '</span></div></div>' +
            '<p>' + esc(ex.text) + '</p>' +
          '</article>';
      }
      out.push('' +
        '<section class="sec sec-alt" id="extras" aria-labelledby="t-extras">' +
          '<div class="container">' +
            secHead('08', f.extras.title, f.extras.intro, 'extras') +
            '<div class="extra-grid">' + exItems + '</div>' +
            (f.extras.note ? '<p class="extra-note reveal">' + icon('info') + ' ' + esc(f.extras.note) + '</p>' : '') +
          '</div>' +
        '</section>');
    }

    // CTA próximo guia
    var next = byId(f.next);
    if (next) {
      out.push('' +
        '<section class="sec sec-next" aria-label="Próximo guia">' +
          '<div class="container">' +
            '<div class="next-card reveal" style="' + themeVars(next.color) + '">' +
              '<span class="next-watermark" aria-hidden="true">' + icon(next.emblem) + '</span>' +
              '<div class="next-copy">' +
                '<p class="kicker">Próximo guia</p>' +
                '<h2>Que tal ver a floresta pelos olhos de <em>' + esc(next.alias) + '</em>?</h2>' +
                '<p>Continue explorando: cada facção tem um plano, um ritmo e armadilhas diferentes.</p>' +
              '</div>' +
              '<div class="next-actions">' +
                '<a class="btn btn-gold btn-lg" href="#/f/' + next.id + '">' + icon(next.emblem) + ' Guia de ' + esc(next.name) + '</a>' +
                '<a class="btn btn-ghost-light btn-lg" href="#/">' + icon('house') + ' Voltar ao início</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>');
    }

    return out.join('');
  }

  window.ROOT_VIEWS.faction = function (f, options) {
    var experience = options && options.experience;
    var novice = experience !== 'veterano';
    var navItems = [
      ['resumo', 'Resumo', 'book-open'],
      ['setup', 'Setup', 'package'],
      ['turno', 'Seu turno', 'sun']
    ];
    if (novice) navItems.push(['plano', 'Plano', 'flag']);
    else navItems.push(['aberturas', 'Aberturas', 'flag']);
    navItems.push(['lembretes', 'Conselhos', 'list-checks'], ['erros', 'Erros', 'triangle-alert'], ['mesa', 'Contra a mesa', 'swords']);
    if (f.extras) navItems.push(['extras', f.extras.title, f.extras.icon]);
    var nav = '';
    for (var n = 0; n < navItems.length; n++) {
      nav += '<button class="chip" type="button" data-action="scroll" data-target="' + navItems[n][0] + '">' + icon(navItems[n][2]) + '<span>' + esc(navItems[n][1]) + '</span></button>';
    }

    return '' +
      '<article class="faction-view" style="' + themeVars(f.color) + '" data-faction="' + f.id + '" data-experience="' + (novice ? 'novato' : 'veterano') + '">' +
        '<header class="faction-hero">' +
          '<span class="fh-watermark" aria-hidden="true">' + icon(f.emblem) + '</span>' +
          '<div class="container fh-inner">' +
            '<div class="fh-top">' +
              '<a class="back-link" href="#/">' + icon('arrow-left') + ' Todos os guias</a>' +
              '<span class="pill pill-box">' + icon('package') + ' ' + esc(boxName(f.box)) + '</span>' +
            '</div>' +
            '<div class="fh-main">' +
              '<span class="fh-emblem" aria-hidden="true">' + icon(f.emblem) + '</span>' +
              '<div class="fh-copy">' +
                '<p class="fh-alias">' + esc(f.alias) + ' · ' + esc(f.role) + '</p>' +
                '<h1>' + esc(f.name) + '</h1>' +
                '<p class="fh-pitch">' + esc(f.pitch) + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="fh-bottom">' +
              '<div class="fh-win">' +
                '<span class="fh-win-label">' + icon('target') + ' Como vencer</span>' +
                '<p>' + esc(f.winBrief) + '</p>' +
              '</div>' +
              '<div class="fh-level">' +
                '<span class="fh-level-label">Dificuldade de domínio</span>' +
                complexityDots(f.complexity.level) +
                '<strong>' + esc(f.complexity.label) + '</strong>' +
                '<span class="fh-level-note">' + esc(f.complexity.note) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</header>' +
        '<div class="section-nav-wrap">' +
          '<nav class="container section-nav" aria-label="Seções do guia de ' + esc(f.name) + '">' + nav + '</nav>' +
        '</div>' +
        sections(f, experience) +
      '</article>';
  };
})();
