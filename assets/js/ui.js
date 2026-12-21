// Utilitários de interface compartilhados pelas telas.
(function () {
  'use strict';

  var ICONS = window.ROOT_ICONS || {};

  function icon(name, cls) {
    var ic = ICONS[name] || ICONS.sparkles || ICONS['chevron-right'];
    if (!ic) return '';
    var extra = cls ? ' ' + cls : '';
    return '<svg class="icon' + extra + '" viewBox="' + ic.vb + '" aria-hidden="true" focusable="false">' + ic.body + '</svg>';
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Estilo inline com as cores da facção (viram variáveis CSS).
  function themeVars(color) {
    return '--fc-base:' + color.base + ';--fc-ink:' + color.ink + ';--fc-emblem:' + color.emblem + ';--fc-hero:' + color.hero + ';';
  }

  function complexityDots(level, cls) {
    var out = '<span class="dots' + (cls ? ' ' + cls : '') + '" aria-hidden="true">';
    for (var i = 1; i <= 5; i++) out += '<i class="' + (i <= level ? 'on' : '') + '"></i>';
    out += '</span>';
    return out;
  }

  window.UI = { icon: icon, esc: esc, themeVars: themeVars, complexityDots: complexityDots };
})();
