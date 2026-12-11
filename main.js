(function () {
  var b = document.getElementById('burger'), m = document.getElementById('menu');
  if (!b || !m) return;
  function set(open) {
    document.body.classList.toggle('menu-open', open);
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  b.addEventListener('click', function () { set(!document.body.classList.contains('menu-open')); });
  m.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
})();
