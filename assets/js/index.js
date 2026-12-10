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
/* intro.js — landing screen only (home page, first visit per session).
   Typing → scroll/swipe flies through particles → page appears. Removed from the DOM afterwards. */
(function () {
  var root = document.documentElement, land = document.getElementById('landing');
  if (!land) return;
  if (!root.classList.contains('intro-lock')) { land.remove(); return; }

  var cv = document.getElementById('fx'), cx = cv.getContext('2d'), W, H, dpr;
  var txt = document.getElementById('intro'), hint = document.getElementById('hint'), stage = document.getElementById('stage');
  var flash = document.getElementById('flash'), bt = document.getElementById('bt'), bb = document.getElementById('bb'), vig = document.getElementById('vig');
  var typeEl = document.getElementById('type'), t = document.getElementById('t');
  function size() { dpr = Math.min(window.devicePixelRatio || 1, 1.5); W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; }
  addEventListener('resize', size); size();

  var msg = typeEl.getAttribute('data-msg') || 'Welcome to aboutsidzi website', i = 0, tm;
  function typeNext() { if (i >= msg.length) { hint.classList.add('on'); return; } t.textContent += msg[i++]; tm = setTimeout(typeNext, 50 + Math.random() * 90); }
  tm = setTimeout(typeNext, 600);

  var N = innerWidth < 700 ? 240 : 420, S = [];
  function reset(s, far) { s.x = (Math.random() - .5) * 2200; s.y = (Math.random() - .5) * 2200; s.z = far ? Math.random() * 1500 + 1 : 1500; s.pz = s.z; }
  for (var k = 0; k < N; k++) { var s = {}; reset(s, true); S.push(s); }

  var target = 0, p = 0, vel = 0, raf, last = performance.now(), ty = null;
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ss(a, b, x) { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }

  function onWheel(e) { e.preventDefault(); target = clamp(target + e.deltaY / 1800); }
  function onTS(e) { ty = e.touches[0].clientY; }
  function onTM(e) { var y = e.touches[0].clientY, dy = ty - y; ty = y; if (e.cancelable) e.preventDefault(); target = clamp(target + dy / 700); }
  function onKey(e) {
    var d = 0;
    if (['ArrowDown', 'PageDown', ' '].indexOf(e.key) > -1) d = .12;
    if (['ArrowUp', 'PageUp'].indexOf(e.key) > -1) d = -.12;
    if (d) { e.preventDefault(); target = clamp(target + d); }
  }
  addEventListener('wheel', onWheel, { passive: false });
  addEventListener('touchstart', onTS, { passive: true });
  addEventListener('touchmove', onTM, { passive: false });
  addEventListener('keydown', onKey);
  document.getElementById('skip').addEventListener('click', finish);

  function finish() {
    cancelAnimationFrame(raf); clearTimeout(tm);
    removeEventListener('wheel', onWheel); removeEventListener('touchstart', onTS);
    removeEventListener('touchmove', onTM); removeEventListener('keydown', onKey); removeEventListener('resize', size);
    try { sessionStorage.setItem('seen', '1'); } catch (e) {}
    stage.style.cssText = '';
    root.classList.remove('intro-lock');
    land.remove();
    scrollTo(0, 0);
    window.dispatchEvent(new Event('sidzi:ready'));
  }

  function frame(now) {
    var dt = Math.min(50, now - last) / 16.67; last = now;
    var prev = p; p += (target - p) * Math.min(1, .05 * dt);
    if (Math.abs(target - p) < .0005) p = target;
    vel = (p - prev) / dt;

    txt.style.transform = 'scale(' + (1 + p * p * 14) + ')';
    txt.style.opacity = clamp(1 - p * 2.2);
    txt.style.filter = p > .02 ? 'blur(' + (p * 4) + 'px)' : '';
    var h = ss(.78, 1, p);
    stage.style.opacity = h; stage.style.transform = 'scale(' + (.9 + .1 * h) + ')';
    land.style.opacity = 1 - ss(.9, 1, p);
    flash.style.opacity = .7 * ss(.4, .84, p) * (1 - ss(.84, 1, p));
    var bh = 9 * ss(0, .3, p) * (1 - ss(.8, 1, p)); bt.style.height = bb.style.height = bh + 'vh';
    vig.style.opacity = 1 - h;

    var speed = 1.5 + vel * 500 + p * 16;
    cx.fillStyle = 'rgba(0,0,0,.32)'; cx.fillRect(0, 0, W, H);
    var cxm = W / 2, cym = H / 2, f = 500 * dpr;
    var gr = cx.createRadialGradient(cxm, cym, 0, cxm, cym, Math.max(W, H) * .55);
    gr.addColorStop(0, 'rgba(57,255,20,' + (.04 + p * .16 * (1 - ss(.8, .97, p))) + ')'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    cx.fillStyle = gr; cx.fillRect(0, 0, W, H);
    var fh = (2 + p * 30) * dpr, fg = cx.createLinearGradient(0, cym - fh, 0, cym + fh), fa = (.05 + p * .22) * (1 - ss(.72, .95, p));
    fg.addColorStop(0, 'rgba(57,255,20,0)'); fg.addColorStop(.5, 'rgba(100,235,80,' + fa + ')'); fg.addColorStop(1, 'rgba(57,255,20,0)');
    cx.fillStyle = fg; cx.fillRect(0, cym - fh, W, fh * 2);
    cx.lineCap = 'round';
    for (var n = 0; n < N; n++) {
      var s = S[n]; s.pz = s.z; s.z -= speed * dt;
      if (s.z < 1) { reset(s, false); continue; }
      var sx = cxm + s.x / s.z * f, sy = cym + s.y / s.z * f;
      if (sx < 0 || sx > W || sy < 0 || sy > H) { reset(s, false); continue; }
      var a = Math.min(1, (1500 - s.z) / 900);
      if (s.z < 350) {
        var br = (350 - s.z) / 350 * 16 * dpr + 2;
        cx.fillStyle = 'rgba(57,255,20,' + (.08 * a) + ')'; cx.beginPath(); cx.arc(sx, sy, br, 0, 6.283); cx.fill();
        cx.strokeStyle = 'rgba(120,255,100,' + (.14 * a) + ')'; cx.lineWidth = dpr; cx.stroke();
      } else {
        var px = cxm + s.x / s.pz * f, py = cym + s.y / s.pz * f;
        cx.strokeStyle = 'rgba(57,255,20,' + (a * .8) + ')'; cx.lineWidth = (.6 + (1500 - s.z) / 1400) * dpr;
        cx.beginPath(); cx.moveTo(px, py); cx.lineTo(sx, sy); cx.stroke();
      }
    }
    if (p >= 1) { finish(); return; }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
})();
/* home.js — rotating role typewriter in the hero */
(function () {
  var el = document.getElementById('role'); if (!el) return;
  var root = document.documentElement, i = 0, c = 0, del = false, tm;
  function words() {
    var s = el.getAttribute(root.lang === 'fa' ? 'data-roles-fa' : 'data-roles-en') || el.getAttribute('data-roles-en') || '';
    return s.split('|').filter(Boolean);
  }
  function tick() {
    var L = words(); if (!L.length) return;
    var w = L[i % L.length];
    if (!del) { c++; el.textContent = w.slice(0, c); if (c >= w.length) { del = true; tm = setTimeout(tick, 1700); return; } }
    else { c--; el.textContent = w.slice(0, Math.max(c, 0)); if (c <= 0) { del = false; c = 0; i++; } }
    tm = setTimeout(tick, del ? 35 : 80);
  }
  window.addEventListener('sidzi:lang', function () { clearTimeout(tm); i = 0; c = 0; del = false; tick(); });
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { var L = words(); if (L.length) el.textContent = L[0]; return; }
  tick();
})();
