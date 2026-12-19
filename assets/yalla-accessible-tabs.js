/* Native buttons remain clickable and support arrow-key navigation. */
(function () {
  document.querySelectorAll('.tabs').forEach(function (group) {
    var buttons = Array.from(group.querySelectorAll('.tab'));
    if (!buttons.length) return;
    group.setAttribute('role', 'tablist');
    function sync() {
      buttons.forEach(function (button, index) {
        var selected = button.classList.contains('on');
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-selected', String(selected));
        button.tabIndex = selected ? 0 : -1;
        button.id = button.id || 'yc-tab-' + index;
        var panel = document.getElementById('tab' + index);
        if (panel) {
          button.setAttribute('aria-controls', panel.id);
          panel.setAttribute('role', 'tabpanel');
          panel.setAttribute('aria-labelledby', button.id);
          panel.classList.add('in');
        }
      });
    }
    buttons.forEach(function (button, index) {
      button.addEventListener('click', sync);
      button.addEventListener('keydown', function (event) {
        var next;
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          var direction = document.documentElement.dir === 'rtl' ? -1 : 1;
          next = (index + (event.key === 'ArrowRight' ? direction : -direction) + buttons.length) % buttons.length;
        } else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = buttons.length - 1;
        else return;
        event.preventDefault();
        buttons[next].click();
        buttons[next].focus();
      });
    });
    document.addEventListener('yc:tabchange', function () { setTimeout(sync, 0); });
    sync();
  });
})();
