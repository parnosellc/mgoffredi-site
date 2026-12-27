// Hover tooltips for the inline SVG charts.
// Any element carrying data-tip gets a floating label on hover/focus.
(function () {
  var tip = document.createElement('div');
  tip.className = 'tt';
  tip.setAttribute('role', 'status');
  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(tip);
  });

  function show(el, x, y) {
    var html = el.getAttribute('data-tip');
    if (!html) return;
    tip.innerHTML = html;
    tip.classList.add('on');
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var left = Math.min(Math.max(8, x - w / 2), window.innerWidth - w - 8);
    var top = y - h - 12;
    if (top < 8) top = y + 18;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }

  function hide() { tip.classList.remove('on'); }

  document.addEventListener('pointerover', function (e) {
    var el = e.target.closest('[data-tip]');
    if (el) show(el, e.clientX, e.clientY);
  });
  document.addEventListener('pointermove', function (e) {
    var el = e.target.closest('[data-tip]');
    if (el && tip.classList.contains('on')) show(el, e.clientX, e.clientY);
  });
  document.addEventListener('pointerout', function (e) {
    if (e.target.closest('[data-tip]')) hide();
  });
  document.addEventListener('focusin', function (e) {
    var el = e.target.closest('[data-tip]');
    if (el) {
      var r = el.getBoundingClientRect();
      show(el, r.left + r.width / 2, r.top);
    }
  });
  document.addEventListener('focusout', hide);
  window.addEventListener('scroll', hide, { passive: true });
})();
