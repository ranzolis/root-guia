// Núcleo do app: rotas por hash, placar, checklist, modal, instalação e service worker.
(function () {
  'use strict';

  var UI = window.UI, icon = UI.icon, esc = UI.esc;
  var FACTIONS = window.ROOT_FACTIONS || [];
  var PREFIX = 'rootguia.v1.';

  var state = {
    view: 'home',
    faction: null,
    experience: null,
    score: 0,
    tips: [],
    deferredPrompt: null,
    modal: null,
    opener: null,
    cleanup: [],
    toastTimer: null
  };

  var $main = document.getElementById('conteudo');
  var $modal = document.getElementById('modal');
  var $modalBody = document.getElementById('modal-body');
  var $toast = document.getElementById('toast');
  var $offline = document.getElementById('offline-bar');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- armazenamento local ----------
  function read(key, fallback) {
    try {
      var raw = window.localStorage.getItem(PREFIX + key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { window.localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* modo privado / sem espaço */ }
  }

  function findFaction(id) {
    for (var i = 0; i < FACTIONS.length; i++) if (FACTIONS[i].id === id) return FACTIONS[i];
    return null;
  }

  // ---------- roteamento ----------
  function parseHash() {
    var hash = window.location.hash || '';
    if (hash === '#/' || hash === '#' || hash === '') return { view: 'home' };
    var m = hash.match(/^#\/f\/([a-z0-9-]+)\/?$/i);
    if (m) {
      var f = findFaction(m[1].toLowerCase());
      if (f) return { view: 'faction', faction: f };
    }
    return { view: 'home', unknown: true };
  }

  function cleanupPage() {
    for (var i = 0; i < state.cleanup.length; i++) { try { state.cleanup[i](); } catch (e) { /* ignora */ } }
    state.cleanup = [];
  }

  function render() {
    cleanupPage();
    var route = parseHash();
    var wasSameView = state.view === route.view && state.faction === route.faction;
    state.experience = read('experience', null);

    if (route.view === 'faction') {
      var f = route.faction;
      state.view = 'faction'; state.faction = f;
      state.score = clampScore(read('score.' + f.id, 0));
      var savedTips = read('tips.' + f.id, []);
      state.tips = [];
      for (var i = 0; i < f.tips.length; i++) state.tips.push(!!(savedTips && savedTips[i]));
      $main.innerHTML = window.ROOT_VIEWS.faction(f, { experience: state.experience });
      document.title = f.name + ' (' + f.alias + ') · Guia de bolso de Root';
      document.body.dataset.view = 'faction';
      setupReveal();
      updateScoreUI();
      updateTipsUI();
      setupSpy();
    } else {
      state.view = 'home'; state.faction = null;
      $main.innerHTML = window.ROOT_VIEWS.home();
      document.title = 'Guia de bolso de Root — escolha a sua facção';
      document.body.dataset.view = 'home';
      setupReveal();
    }

    if (route.unknown && window.location.hash && window.location.hash !== '#/' && window.history && window.history.replaceState) {
      try { window.history.replaceState(null, '', '#/'); } catch (e) { /* file:// em alguns navegadores */ }
    }
    if (!wasSameView) window.scrollTo(0, 0);
    closeModal(true);
  }

  // ---------- animação de entrada e espião de seções ----------
  function setupReveal() {
    var els = $main.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('in');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -36px 0px' });
    for (var j = 0; j < els.length; j++) io.observe(els[j]);
    state.cleanup.push(function () { io.disconnect(); });
  }

  function setupSpy() {
    var view = $main.querySelector('.faction-view');
    if (!view) return;
    var chips = Array.prototype.slice.call(view.querySelectorAll('.section-nav .chip'));
    var sections = [];
    for (var i = 0; i < chips.length; i++) {
      var sec = document.getElementById(chips[i].dataset.target);
      if (sec) sections.push({ id: chips[i].dataset.target, el: sec, chip: chips[i] });
    }
    if (!sections.length) return;
    var ticking = false;
    function update() {
      ticking = false;
      var line = navOffset() + 40;
      var current = sections[0];
      for (var s = 0; s < sections.length; s++) {
        if (sections[s].el.getBoundingClientRect().top <= line) current = sections[s];
      }
      // se o fim da página chegou, marca a última seção visível
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        var lastTop = sections[sections.length - 1].el.getBoundingClientRect().top;
        if (lastTop < window.innerHeight * 0.75) current = sections[sections.length - 1];
      }
      for (var c = 0; c < sections.length; c++) {
        var on = sections[c] === current;
        sections[c].chip.classList.toggle('is-active', on);
        if (on) sections[c].chip.setAttribute('aria-current', 'true');
        else sections[c].chip.removeAttribute('aria-current');
      }
    }
    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    state.cleanup.push(function () {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    });
    update();
  }

  function navOffset() {
    var header = document.querySelector('.site-header');
    var nav = document.querySelector('.section-nav-wrap');
    var h = header ? header.getBoundingClientRect().height : 0;
    var n = nav ? nav.getBoundingClientRect().height : 0;
    return h + n;
  }

  function scrollToSection(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var top = el.getBoundingClientRect().top + window.scrollY - navOffset() - 8;
    if (top < 0) top = 0;
    try { window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' }); }
    catch (e) { window.scrollTo(0, top); }
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    try { el.focus({ preventScroll: true }); } catch (e2) { /* ignora */ }
  }

  // ---------- modo do guia (primeira partida x já joguei Root) ----------
  function setExperience(mode, targetId) {
    if (mode !== 'novato' && mode !== 'veterano') return;
    if (state.experience === mode) return;
    state.experience = mode;
    write('experience', mode);
    if (state.view === 'faction' && state.faction) {
      cleanupPage();
      $main.innerHTML = window.ROOT_VIEWS.faction(state.faction, { experience: mode });
      setupReveal();
      updateScoreUI();
      updateTipsUI();
      setupSpy();
      if (targetId && document.getElementById(targetId)) scrollToSection(targetId);
      else window.scrollTo(0, 0);
    }
    showToast(mode === 'novato' ? 'Modo primeira partida ativado.' : 'Modo completo ativado.');
  }

  // ---------- placar de PV ----------
  function clampScore(n) {
    n = parseInt(n, 10);
    if (isNaN(n)) n = 0;
    return Math.max(0, Math.min(30, n));
  }

  function scoreMessage(n) {
    if (n <= 0) return 'Marque seus pontos conforme a partida anda.';
    if (n < 10) return 'Primeiros passos: foque no motor da facção.';
    if (n < 20) return 'A partir de 10 PV, cartas de Domínio já podem ser ativadas.';
    if (n < 30) return 'Reta final! Falta pouco para os 30 PV.';
    return 'Vitória! Você chegou aos 30 PV.';
  }

  function updateScoreUI(pulse) {
    var panel = document.getElementById('score-panel');
    if (!panel) return;
    var n = state.score;
    panel.querySelector('[data-score-value]').textContent = n;
    panel.querySelector('[data-score-bar]').style.width = (n / 30 * 100) + '%';
    var prog = panel.querySelector('[data-score-progress]');
    prog.setAttribute('aria-valuenow', String(n));
    panel.querySelector('[data-score-msg]').textContent = scoreMessage(n);
    panel.querySelector('[data-action="score-minus"]').disabled = n <= 0;
    panel.querySelector('[data-action="score-plus"]').disabled = n >= 30;
    panel.classList.toggle('is-max', n >= 30);
    panel.classList.toggle('is-started', n > 0);
    if (pulse) {
      var val = panel.querySelector('.score-value');
      val.classList.remove('bump');
      void val.offsetWidth;
      val.classList.add('bump');
    }
  }

  function changeScore(delta) {
    if (!state.faction) return;
    var next = clampScore(state.score + delta);
    if (next === state.score) return;
    var wasMax = state.score >= 30;
    state.score = next;
    write('score.' + state.faction.id, state.score);
    updateScoreUI(true);
    if (next >= 30 && !wasMax) showToast('30 PV! Vitória na mesa. 🏆');
  }

  function resetScore() {
    if (!state.faction || state.score === 0) return;
    state.score = 0;
    write('score.' + state.faction.id, 0);
    updateScoreUI(true);
    showToast('Placar zerado.');
  }

  // ---------- checklist de lembretes ----------
  function updateTipsUI() {
    var panel = document.querySelector('.tips-panel');
    if (!panel || !state.faction) return;
    var total = state.faction.tips.length, count = 0;
    var items = panel.querySelectorAll('.tip-item');
    for (var i = 0; i < items.length; i++) {
      var on = !!state.tips[i];
      if (on) count++;
      items[i].classList.toggle('done', on);
      items[i].setAttribute('aria-checked', on ? 'true' : 'false');
    }
    panel.querySelector('[data-tips-count]').textContent = count;
    panel.querySelector('[data-tips-bar]').style.width = (total ? count / total * 100 : 0) + '%';
    var prog = panel.querySelector('[data-tips-progress]');
    prog.setAttribute('aria-valuenow', String(count));
    panel.querySelector('[data-tips-done]').hidden = !(total > 0 && count === total);
    panel.classList.toggle('all-done', total > 0 && count === total);
    panel.classList.toggle('has-progress', count > 0);
  }

  function toggleTip(index) {
    if (!state.faction || index < 0 || index >= state.faction.tips.length) return;
    state.tips[index] = !state.tips[index];
    write('tips.' + state.faction.id, state.tips);
    updateTipsUI();
    if (state.tips.every(Boolean)) showToast('Checklist completo! Você está pronto para a mesa.');
  }

  function resetTips() {
    if (!state.faction || !state.tips.some(Boolean)) return;
    state.tips = state.tips.map(function () { return false; });
    write('tips.' + state.faction.id, state.tips);
    updateTipsUI();
    showToast('Lembretes desmarcados.');
  }

  // ---------- toast e barra offline ----------
  function showToast(message) {
    if (!$toast) return;
    $toast.textContent = message;
    $toast.classList.add('show');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(function () { $toast.classList.remove('show'); }, 2800);
  }

  function updateOnline() {
    if (!$offline) return;
    var off = navigator.onLine === false;
    $offline.hidden = !off;
    document.documentElement.classList.toggle('is-offline', off);
  }

  // ---------- modal (sobre / instalar) ----------
  function isStandalone() {
    return (window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: minimal-ui)').matches)) || window.navigator.standalone === true;
  }

  function aboutHTML() {
    return '' +
      '<p class="eyebrow">Sobre este guia</p>' +
      '<h2 id="modal-title">Guia de bolso de Root</h2>' +
      '<p class="modal-lead">Um resumo de apoio para escolher e jogar melhor com cada facção — feito para bater o olho entre um turno e outro, sem substituir o manual.</p>' +
      '<h3>O que tem aqui</h3>' +
      '<ul class="modal-list">' +
        '<li><strong>Sete facções:</strong> caixa base (Marqueses, Dinastia das Rapinas, Aliança da Floresta e Malandro), Expansão Ribeirinha (Companhia Ribeirinha e Lagartos Cultistas) e Submundo (Ducado Subterrâneo). A Conspiração Corvídea está marcada como “em breve”.</li>' +
        '<li><strong>Para cada uma:</strong> resumo com mantra, o essencial e perfil tático; preparação (setup); seu turno, fase por fase; conselhos em checklist; e erros comuns.</li>' +
        '<li><strong>Dois modos:</strong> no começo do guia você diz se é uma das suas primeiras partidas de Root. Se sim, vê um plano simples que funciona na maioria das mesas, focado em como pontuar e vencer, com uma dica objetiva contra cada facção. Se já joga, vê aberturas diferentes e estratégias detalhadas contra cada oponente.</li>' +
        '<li><strong>Ferramentas:</strong> placar de PV (0–30) e checklist de lembretes, salvos apenas neste aparelho.</li>' +
      '</ul>' +
      '<h3>Fontes</h3>' +
      '<p>Regras conferidas em <strong>As Leis de Root</strong>, 8ª versão em português (MeepleBR, 09/12/2022). As dicas de estratégia são um resumo de discussões e guias da comunidade, adaptadas para português, e de um PDF de referência em inglês (Root Factions One-Pagers v2.0) cujas dicas pressupõem a Preparação Avançada e o baralho Exilados e Partisans. Os passos de preparação do guia seguem a Preparação Padrão do manual.</p>' +
      '<h3>Créditos</h3>' +
      '<p>Ícones de <strong>Lucide</strong> (ISC), <strong>Game Icons</strong> e <strong>Font Awesome Free</strong> (CC BY 4.0), obtidos via Iconify. Fontes <strong>Fraunces</strong> e <strong>Nunito Sans</strong> (SIL Open Font License), hospedadas localmente.</p>' +
      '<h3>Aviso</h3>' +
      '<p class="modal-note">Este é um guia independente, feito por fãs, sem qualquer afiliação, patrocínio ou aprovação da Leder Games ou da MeepleBR. Root e os nomes das facções pertencem aos seus respectivos donos. Em caso de divergência, o manual oficial sempre vem primeiro.</p>' +
      '<p class="modal-small">Funciona offline depois do primeiro carregamento. Placares e checklists ficam guardados só neste navegador.</p>';
  }

  function installHTML() {
    var html = '<p class="eyebrow">Instalar</p><h2 id="modal-title">Leve o guia para a mesa</h2>';
    if (isStandalone()) {
      html += '<p class="modal-lead">Você já está usando o Guia de Root como aplicativo instalado.</p>' +
        '<div class="install-status ok">' + icon('circle-check') + '<span>Modo aplicativo ativo: tela cheia, atalho próprio e funcionamento offline.</span></div>' +
        '<p class="modal-small">Para remover, desinstale como qualquer outro aplicativo do sistema.</p>';
    } else if (state.deferredPrompt) {
      html += '<p class="modal-lead">Toque no botão abaixo e confirme no navegador. O guia ganha um ícone próprio e passa a abrir sem a barra de endereço.</p>' +
        '<button class="btn btn-gold btn-lg btn-block" type="button" data-action="install">' + icon('download') + ' Instalar aplicativo</button>' +
        '<div class="install-status">' + icon('cloud-off') + '<span>Depois de instalado, funciona sem internet. Precisa estar aberto por <code>https://</code> ou <code>localhost</code>.</span></div>' +
        '<h3>Se o botão não aparecer</h3>' + installStepsHTML(false);
    } else {
      html += '<p class="modal-lead">A instalação automática não está disponível neste navegador ou neste momento — mas dá para instalar manualmente em poucos toques.</p>' +
        '<div class="install-status">' + icon('info') + '<span>O navegador só oferece a instalação quando o app é aberto por <code>https://</code> ou <code>localhost</code>. Abrindo o arquivo direto (<code>file://</code>), o guia funciona como página comum, mas não pode ser instalado.</span></div>' +
        installStepsHTML(true);
    }
    return html;
  }

  function installStepsHTML(withTitle) {
    var out = withTitle ? '<h3>Como instalar manualmente</h3>' : '';
    out += '' +
      '<div class="install-steps">' +
        '<div class="install-step"><span class="install-step-icon">' + icon('smartphone') + '</span><div><h4>Android (Chrome, Edge ou Samsung Internet)</h4><p>Abra o menu <strong>⋮</strong> e escolha <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>.</p></div></div>' +
        '<div class="install-step"><span class="install-step-icon">' + icon('share') + '</span><div><h4>iPhone ou iPad (Safari)</h4><p>Toque em <strong>Compartilhar</strong> e depois em <strong>Adicionar à Tela de Início</strong>.</p></div></div>' +
        '<div class="install-step"><span class="install-step-icon">' + icon('download') + '</span><div><h4>Computador (Chrome ou Edge)</h4><p>Clique no ícone de instalar na barra de endereço ou abra o menu do navegador e escolha <strong>Instalar Guia de Root</strong>.</p></div></div>' +
      '</div>';
    return out;
  }

  function openModal(mode) {
    state.modal = mode;
    state.opener = document.activeElement;
    $modalBody.innerHTML = mode === 'install' ? installHTML() : aboutHTML();
    $modal.hidden = false;
    document.body.classList.add('modal-open');
    window.requestAnimationFrame(function () { $modal.classList.add('open'); });
    var focusEl = $modal.querySelector('[data-autofocus]') || $modal.querySelector('.modal-close');
    if (focusEl) try { focusEl.focus(); } catch (e) { /* ignora */ }
  }

  function closeModal(silent) {
    if ($modal.hidden) return;
    $modal.classList.remove('open');
    $modal.hidden = true;
    document.body.classList.remove('modal-open');
    state.modal = null;
    if (!silent && state.opener && typeof state.opener.focus === 'function') {
      try { state.opener.focus(); } catch (e) { /* ignora */ }
    }
    state.opener = null;
  }

  function openInstall() {
    if (state.deferredPrompt) { openModal('install'); return; }
    openModal('install');
  }

  function doInstall() {
    if (!state.deferredPrompt) { openModal('install'); return; }
    var promptEvent = state.deferredPrompt;
    state.deferredPrompt = null;
    document.documentElement.classList.remove('can-install');
    try {
      promptEvent.prompt();
      promptEvent.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted') showToast('Instalando o Guia de Root…');
        closeModal(true);
      }).catch(function () { closeModal(true); });
    } catch (e) { closeModal(true); }
  }

  function trapFocus(e) {
    if (e.key !== 'Tab' || $modal.hidden) return;
    var focusables = $modal.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  // ---------- cliques (delegação) ----------
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');
    if (action === 'scroll') {
      e.preventDefault();
      scrollToSection(el.getAttribute('data-target'));
    } else if (action === 'set-experience') {
      setExperience(el.getAttribute('data-mode'), el.getAttribute('data-scroll'));
    } else if (action === 'open-about') {
      openModal('about');
    } else if (action === 'open-install') {
      openInstall();
    } else if (action === 'close-modal') {
      closeModal();
    } else if (action === 'install') {
      doInstall();
    } else if (action === 'score-plus') {
      changeScore(1);
    } else if (action === 'score-minus') {
      changeScore(-1);
    } else if (action === 'score-reset') {
      resetScore();
    } else if (action === 'tip-toggle') {
      toggleTip(parseInt(el.getAttribute('data-tip'), 10));
    } else if (action === 'tips-reset') {
      resetTips();
    }
  });

  // fecha o modal ao clicar no fundo escuro
  $modal.addEventListener('click', function (e) {
    if (e.target === $modal || e.target.classList.contains('modal-backdrop')) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$modal.hidden) { e.preventDefault(); closeModal(); }
    trapFocus(e);
  });

  // ---------- eventos de instalação / rede / rota ----------
  window.addEventListener('hashchange', render);
  window.addEventListener('online', function () { updateOnline(); showToast('Você está online de novo.'); });
  window.addEventListener('offline', function () { updateOnline(); showToast('Sem internet — o guia continua funcionando.'); });

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    state.deferredPrompt = e;
    document.documentElement.classList.add('can-install');
    if (state.modal === 'install') $modalBody.innerHTML = installHTML();
  });

  window.addEventListener('appinstalled', function () {
    state.deferredPrompt = null;
    document.documentElement.classList.remove('can-install');
    document.documentElement.classList.add('is-installed');
    if (state.modal === 'install') $modalBody.innerHTML = installHTML();
    showToast('Aplicativo instalado!');
  });

  // ---------- service worker ----------
  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { /* segue como página comum */ });
    });
  }

  // ---------- início ----------
  if (isStandalone() || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)) {
    document.documentElement.classList.add('is-installed');
  }
  updateOnline();
  render();
})();
