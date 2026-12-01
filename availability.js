// YallaConecta — status de atendimento online.
// Abertura: Seg-Sex 10h-18h, Sab 11h-15h (horário de Brasília, America/Sao_Paulo).
// Fechado: domingo. O estado "open/closed" é reavaliado no load da página.
(function () {
  'use strict';

  function nowInBrazil() {
    try {
      // Usa Intl para extrair componentes em America/Sao_Paulo de forma confiável
      var fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Sao_Paulo',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      var parts = fmt.formatToParts(new Date()).reduce(function (acc, p) {
        acc[p.type] = p.value; return acc;
      }, {});
      // weekday: Sun, Mon, Tue, Wed, Thu, Fri, Sat
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return {
        dow: map[parts.weekday] != null ? map[parts.weekday] : new Date().getDay(),
        hour: parseInt(parts.hour, 10),
        minute: parseInt(parts.minute, 10)
      };
    } catch (e) {
      var d = new Date();
      return { dow: d.getDay(), hour: d.getHours(), minute: d.getMinutes() };
    }
  }

  function isOpen() {
    var t = nowInBrazil();
    var mins = t.hour * 60 + t.minute;
    // Seg (1) a Sex (5): 10:00 (600) - 18:00 (1080)
    if (t.dow >= 1 && t.dow <= 5) return mins >= 600 && mins < 1080;
    // Sab (6): 11:00 (660) - 15:00 (900)
    if (t.dow === 6) return mins >= 660 && mins < 900;
    // Dom (0): fechado
    return false;
  }

  function applyState() {
    var nodes = document.querySelectorAll('[data-yalla-availability]');
    if (!nodes.length) return;
    var open = isOpen();
    var state = open ? 'open' : 'closed';
    var isAr = (document.documentElement.getAttribute('dir') || '').toLowerCase() === 'rtl';
    var lang = isAr ? 'ar' : 'pt';

    nodes.forEach(function (node) {
      node.setAttribute('data-state', state);
      var label = node.querySelector('[data-open-' + lang + ']');
      if (label) {
        var text = label.getAttribute('data-' + state + '-' + lang);
        if (text) label.textContent = text;
      }
    });
  }

  function init() {
    applyState();
    // Reavaliar a cada minuto para pegar transição aberto↔fechado sem reload
    setInterval(applyState, 60 * 1000);
    // Reavaliar também quando o idioma muda (click no PT/AR)
    document.addEventListener('yc-lang-change', applyState);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
