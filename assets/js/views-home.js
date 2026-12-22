// Tela inicial: cena da floresta e cartões de facção agrupados por caixa.
(function () {
  'use strict';
  var UI = window.UI;
  var icon = UI.icon, esc = UI.esc, themeVars = UI.themeVars, complexityDots = UI.complexityDots;

  window.ROOT_VIEWS = window.ROOT_VIEWS || {};

  var PINES = [
    // [x, altura, cor]
    [40, 150, '#123227'], [110, 110, '#0F2A21'], [170, 190, '#14382B'], [255, 130, '#0F2A21'], [320, 160, '#123227'],
    [420, 105, '#0F2A21'], [960, 120, '#123227'], [1030, 170, '#0F2A21'], [1105, 130, '#14382B'], [1180, 200, '#0F2A21'],
    [1275, 150, '#123227'], [1340, 110, '#0F2A21'], [1405, 180, '#14382B'], [1470, 140, '#0F2A21']
  ];

  function scene() {
    var stars = '';
    // estrelas pseudo-aleatórias, mas fixas
    var seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var i = 0; i < 70; i++) {
      var x = Math.round(rnd() * 1440);
      var y = Math.round(rnd() * 300);
      var r = (0.6 + rnd() * 1.4).toFixed(1);
      var o = (0.25 + rnd() * 0.6).toFixed(2);
      stars += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#F8EBC4" opacity="' + o + '"/>';
    }
    var far = '', mid = '', near = '';
    for (var f = 0; f < PINES.length; f++) {
      var xf = PINES[f][0], s = PINES[f][1] / 150;
      if (PINES[f][1] < 140) far += '<use href="#pine" fill="' + PINES[f][2] + '" transform="translate(' + (xf + 18) + ' 372) scale(' + (0.55 * s).toFixed(2) + ')"/>';
    }
    var treesMid = [[-10, 430, 0.9], [120, 440, 0.75], [230, 425, 1.05], [350, 445, 0.8], [470, 430, 0.7],
      [940, 435, 0.75], [1050, 425, 1.0], [1165, 440, 0.8], [1290, 430, 0.95], [1410, 445, 0.75]];
    for (var m = 0; m < treesMid.length; m++) {
      mid += '<use href="#pine" fill="' + (m % 2 ? '#0D251D' : '#0F2B21') + '" transform="translate(' + treesMid[m][0] + ' ' + treesMid[m][1] + ') scale(' + treesMid[m][2] + ')"/>';
    }
    var treesNear = [[60, 540, 1.35], [300, 545, 1.15], [560, 550, 1.0], [880, 550, 1.05], [1130, 545, 1.25], [1360, 540, 1.4]];
    for (var n = 0; n < treesNear.length; n++) {
      near += '<use href="#pine" fill="#07150F" transform="translate(' + treesNear[n][0] + ' ' + treesNear[n][1] + ') scale(' + treesNear[n][2] + ')"/>';
    }
    return '' +
      '<svg class="scene-svg" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<radialGradient id="moonGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE7AE" stop-opacity=".55"/><stop offset=".55" stop-color="#FFE7AE" stop-opacity=".14"/><stop offset="1" stop-color="#FFE7AE" stop-opacity="0"/></radialGradient>' +
          '<linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B5744"/><stop offset="1" stop-color="#173B2E"/></linearGradient>' +
          '<linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B4435"/><stop offset="1" stop-color="#0F2A21"/></linearGradient>' +
          '<linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E261E"/><stop offset="1" stop-color="#07140F"/></linearGradient>' +
          '<linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE3D2" stop-opacity="0"/><stop offset=".5" stop-color="#BFE3D2" stop-opacity=".16"/><stop offset="1" stop-color="#BFE3D2" stop-opacity="0"/></linearGradient>' +
          '<g id="pine"><path d="M0 -78 L23 -38 L12 -38 L32 -4 L19 -4 L44 38 L-44 38 L-19 -4 L-32 -4 L-12 -38 L-23 -38 Z"/><rect x="-5" y="34" width="10" height="24" rx="1"/></g>' +
        '</defs>' +
        '<g class="scene-stars">' + stars + '</g>' +
        '<g class="scene-moon">' +
          '<circle cx="1128" cy="128" r="170" fill="url(#moonGlow)"/>' +
          '<circle cx="1128" cy="128" r="52" fill="#F8E9BC"/>' +
          '<circle cx="1112" cy="116" r="9" fill="#E6CF95" opacity=".6"/>' +
          '<circle cx="1142" cy="142" r="6" fill="#E6CF95" opacity=".5"/>' +
          '<circle cx="1146" cy="112" r="4" fill="#E6CF95" opacity=".5"/>' +
        '</g>' +
        '<path d="M0 360 C 140 310 280 322 430 348 C 600 378 720 386 900 348 C 1060 314 1220 318 1440 362 L1440 560 L0 560 Z" fill="url(#hillFar)"/>' +
        '<g opacity=".85">' + far + '</g>' +
        '<path d="M0 420 C 180 378 330 396 520 420 C 700 442 860 446 1030 418 C 1200 390 1320 392 1440 418 L1440 560 L0 560 Z" fill="url(#hillMid)"/>' +
        '<rect x="0" y="400" width="1440" height="70" fill="url(#mist)"/>' +
        '<g>' + mid + '</g>' +
        '<path d="M0 486 C 220 452 420 470 640 490 C 880 512 1080 500 1440 468 L1440 560 L0 560 Z" fill="url(#hillNear)"/>' +
        '<g>' + near + '</g>' +
        '<g class="scene-fireflies">' +
          '<circle cx="250" cy="330" r="3" fill="#F6D786" opacity=".9"/><circle cx="272" cy="352" r="1.6" fill="#F6D786" opacity=".7"/>' +
          '<circle cx="610" cy="390" r="2.6" fill="#F6D786" opacity=".8"/><circle cx="760" cy="345" r="2" fill="#F6D786" opacity=".7"/>' +
          '<circle cx="905" cy="400" r="3" fill="#F6D786" opacity=".85"/><circle cx="1290" cy="370" r="2.2" fill="#F6D786" opacity=".8"/>' +
          '<circle cx="1308" cy="396" r="1.5" fill="#F6D786" opacity=".65"/><circle cx="480" cy="318" r="1.8" fill="#F6D786" opacity=".7"/>' +
        '</g>' +
      '</svg>';
  }

  function boxLabel(boxId) {
    for (var i = 0; i < window.ROOT_BOXES.length; i++) if (window.ROOT_BOXES[i].id === boxId) return window.ROOT_BOXES[i].name;
    return '';
  }

  function factionCard(f, index) {
    var delay = (index % 4) * 70;
    return '' +
      '<a class="faction-card reveal" href="#/f/' + f.id + '" style="' + themeVars(f.color) + '--delay:' + delay + 'ms" aria-label="' + esc(f.name) + ', ' + esc(f.alias) + ': abrir guia">' +
        '<div class="fc-top" aria-hidden="true">' +
          '<span class="fc-role">' + esc(f.role) + '</span>' +
          '<span class="fc-watermark">' + icon(f.emblem) + '</span>' +
          '<span class="fc-emblem">' + icon(f.emblem) + '</span>' +
        '</div>' +
        '<div class="fc-body">' +
          '<p class="fc-box">' + esc(boxLabel(f.box)) + '</p>' +
          '<h3 class="fc-name">' + esc(f.name) + ' <span>' + esc(f.alias) + '</span></h3>' +
          '<p class="fc-pitch">' + esc(f.pitch) + '</p>' +
        '</div>' +
        '<div class="fc-foot">' +
          '<span class="fc-level">' + complexityDots(f.complexity.level) + '<span>' + esc(f.complexity.label) + '</span></span>' +
          '<span class="fc-go">Ver guia ' + icon('arrow-right') + '</span>' +
        '</div>' +
      '</a>';
  }

  function upcomingCard(u) {
    return '' +
      '<article class="faction-card card-soon reveal" aria-label="' + esc(u.name) + ' — em breve">' +
        '<div class="fc-top soon-top" aria-hidden="true">' +
          '<span class="fc-role">Em breve</span>' +
          '<span class="fc-watermark">' + icon(u.icon) + '</span>' +
          '<span class="fc-emblem">' + icon(u.icon) + '</span>' +
        '</div>' +
        '<div class="fc-body">' +
          '<p class="fc-box">' + esc(boxLabel(u.box)) + '</p>' +
          '<h3 class="fc-name">' + esc(u.name) + ' <span>' + esc(u.alias) + '</span></h3>' +
          '<p class="fc-pitch">' + esc(u.text) + '</p>' +
        '</div>' +
        '<div class="fc-foot">' +
          '<span class="fc-level soon-tag">' + icon('clock') + '<span>Em breve neste guia</span></span>' +
          '<span class="fc-go fc-go-soon">Aguardando</span>' +
        '</div>' +
      '</article>';
  }

  window.ROOT_VIEWS.home = function () {
    var factions = window.ROOT_FACTIONS;
    var chips = '';
    for (var c = 0; c < factions.length; c++) {
      chips += '<li><span class="hero-chip" style="' + themeVars(factions[c].color) + '">' + icon(factions[c].emblem) + esc(factions[c].name) + '</span></li>';
    }

    var boxesHtml = '';
    var cardIndex = 0;
    for (var b = 0; b < window.ROOT_BOXES.length; b++) {
      var box = window.ROOT_BOXES[b];
      var cards = '';
      for (var i = 0; i < factions.length; i++) {
        if (factions[i].box === box.id) { cards += factionCard(factions[i], cardIndex++); }
      }
      for (var u = 0; u < window.ROOT_UPCOMING.length; u++) {
        if (window.ROOT_UPCOMING[u].box === box.id) cards += upcomingCard(window.ROOT_UPCOMING[u]);
      }
      boxesHtml += '' +
        '<div class="box-block box-' + box.id + '">' +
          '<header class="box-head reveal">' +
            '<span class="box-icon">' + icon(box.icon) + '</span>' +
            '<div class="box-head-text">' +
              '<p class="kicker">' + esc(box.kicker) + '</p>' +
              '<h2>' + esc(box.name) + '</h2>' +
              '<p class="box-desc">' + esc(box.description) + '</p>' +
            '</div>' +
          '</header>' +
          '<div class="card-grid">' + cards + '</div>' +
        '</div>';
    }

    return '' +
      '<section class="hero-home" aria-labelledby="hero-title">' +
        '<div class="hero-scene">' + scene() + '</div>' +
        '<div class="container hero-home-inner">' +
          '<p class="eyebrow eyebrow-light">' + icon('sparkles') + 'Guia de bolso · Root</p>' +
          '<h1 id="hero-title">A floresta está em guerra.<br><em>Escolha o seu lado.</em></h1>' +
          '<p class="hero-lead">Um guia de bolso para entender o plano de cada facção, onde brigar e o que não esquecer no meio da partida.</p>' +
          '<div class="hero-cta">' +
            '<button class="btn btn-gold btn-lg" type="button" data-action="scroll" data-target="fac-escolha">Escolher minha facção ' + icon('chevron-down') + '</button>' +
            '<button class="btn btn-ghost-light btn-lg" type="button" data-action="open-about">' + icon('info') + ' Como funciona</button>' +
          '</div>' +
          '<ul class="hero-chips" aria-label="Facções deste guia">' + chips + '</ul>' +
        '</div>' +
      '</section>' +

      '<section class="home-intro" aria-label="Como usar o guia">' +
        '<div class="container intro-grid">' +
          '<article class="intro-card reveal">' +
            '<span class="intro-icon">' + icon('compass') + '</span>' +
            '<h2>Escolha o seu lado</h2>' +
            '<p>Sete facções da caixa base, da expansão Ribeirinha e do Submundo, com apelidos populares e nomes oficiais.</p>' +
          '</article>' +
          '<article class="intro-card reveal" style="--delay:80ms">' +
            '<span class="intro-icon">' + icon('target') + '</span>' +
            '<h2>Entenda o plano</h2>' +
            '<p>Resumo (o plano em poucas palavras), preparação, seu turno, conselhos e erros comuns. No começo você escolhe: um plano simples para as primeiras partidas (com dica contra cada oponente) ou aberturas e estratégias diferentes.</p>' +
          '</article>' +
          '<article class="intro-card reveal" style="--delay:160ms">' +
            '<span class="intro-icon">' + icon('list-checks') + '</span>' +
            '<h2>Não esqueça o essencial</h2>' +
            '<p>Checklist de conselhos e placar de PV que ficam salvos no aparelho — e funcionam até sem internet.</p>' +
          '</article>' +
        '</div>' +
      '</section>' +

      '<section class="boxes" id="fac-escolha" aria-label="Facções por caixa">' +
        '<div class="container">' + boxesHtml + '</div>' +
      '</section>' +

      '<section class="home-outro" aria-label="Aviso">' +
        '<div class="container">' +
          '<div class="outro-card reveal">' +
            '<span class="outro-icon">' + icon('book-open') + '</span>' +
            '<div>' +
              '<h2>Um guia de apoio, não o manual</h2>' +
              '<p>Este app resume ideias e estratégias para consulta rápida. As regras oficiais estão em <strong>As Leis de Root</strong> (8ª versão em português, MeepleBR); em caso de dúvida, ele vem sempre primeiro.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  };
})();
