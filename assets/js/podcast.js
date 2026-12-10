/* site.js — shared by every page: language, theme, reveal, hover effects */
(function () {
  var d = document, root = d.documentElement;
  function $(s) { return [].slice.call(d.querySelectorAll(s)); }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---- language (EN / FA). Content carries both versions in data-fa. ---- */
  var tr = $('[data-fa]');
  tr.forEach(function (e) { e.dataset.en = e.hasAttribute('data-t') ? e.textContent : e.innerHTML; });
  var langBtns = $('[data-lang]'), modeBtns = $('[data-mode]');
  var faFont = !!d.querySelector('link[href*="Vazirmatn"]');
  function setLang(l) {
    root.lang = l; root.dir = l === 'fa' ? 'rtl' : 'ltr';
    if (l === 'fa' && !faFont) {
      faFont = true;
      var k = d.createElement('link'); k.rel = 'stylesheet';
      k.href = 'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;600;800&display=swap';
      d.head.appendChild(k);
    }
    tr.forEach(function (e) {
      var v = l === 'fa' ? e.dataset.fa : e.dataset.en;
      if (e.hasAttribute('data-t')) e.textContent = v; else e.innerHTML = v;
    });
    langBtns.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-lang') === l); });
    store('sidzi-lang', l);
    window.dispatchEvent(new Event('sidzi:lang'));
  }
  function setMode(m) {
    root.setAttribute('data-theme', m);
    modeBtns.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mode') === m); });
    store('sidzi-theme', m);
  }
  langBtns.forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
  modeBtns.forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); }); });
  setLang(root.lang === 'fa' ? 'fa' : 'en');
  modeBtns.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mode') === root.getAttribute('data-theme')); });

  /* ---- scroll reveal (waits for the intro to finish on the home page) ---- */
  function reveal() {
    var els = $('.rv');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
  if (root.classList.contains('intro-lock')) window.addEventListener('sidzi:ready', reveal, { once: true });
  else reveal();

  /* ---- hover spotlight + tilt (mouse devices only) ---- */
  if (matchMedia('(hover:hover)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    d.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.glass'); if (!c) return;
      var r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty('--x', x + 'px'); c.style.setProperty('--y', y + 'px');
      if (c.classList.contains('tilt'))
        c.style.transform = 'perspective(900px) rotateX(' + ((.5 - y / r.height) * 6) + 'deg) rotateY(' + ((x / r.width - .5) * 8) + 'deg) translateY(-3px)';
    }, { passive: true });
    d.addEventListener('pointerout', function (e) {
      var c = e.target.closest && e.target.closest('.tilt');
      if (c && !c.contains(e.relatedTarget)) c.style.transform = '';
    });
  }

  /* ---- replay intro ---- */
  var rp = d.getElementById('replay');
  if (rp) rp.addEventListener('click', function (e) {
    try { sessionStorage.removeItem('seen'); } catch (x) {}
    if (location.pathname === rp.pathname) { e.preventDefault(); location.reload(); }
  });
})();
/* podcast.js — builds the animated waveform bars (CSS transform only, cheap) */
(function () {
  [].forEach.call(document.querySelectorAll('.wv'), function (w, n) {
    var big = !w.closest('.ep'), k = big ? 40 : 16;
    for (var j = 0; j < k; j++) {
      var b = document.createElement('i');
      b.style.animationDelay = (-(j * .11 + n * .3)) + 's';
      b.style.animationDuration = (1 + ((j * 7 + n) % 5) * .18) + 's';
      w.appendChild(b);
    }
  });
})();
