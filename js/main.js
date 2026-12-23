/* Fathima Driving School - plain JavaScript (no libraries) */
(function () {
  'use strict';
  var CFG = {
    wa: '919751709990',   // WhatsApp number with country code
    endpoint: ''          // Optional form URL (Formspree etc.). Leave '' to send enquiries via WhatsApp.
  };
  var d = document, root = d.documentElement, body = d.body;
  root.classList.remove('no-js');
  var rm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (rm) body.classList.add('rm');
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };

  /* ---------- Icons ---------- */
  var I = {
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    chat: '<path d="M4 20l1.4-4.2A8 8 0 1 1 8.4 18.8z"/><path d="M9 9.5c.5 2 2.5 4 5 5l1.2-1.2-2-1-.8.8c-.8-.4-1.6-1.2-2-2l.8-.8-1-2z"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    car: '<path d="M3 15v-3l2-5h14l2 5v3"/><path d="M3 15h18v3H3z"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/>',
    bike: '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-6h5l3 6M10 10l-1-3H7M15 10l-1-3h3"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    route: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h5.5"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    flag: '<path d="M5 21V4M5 5h12l-2 4 2 4H5"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14c3 0 5 1.5 5 5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 14v7M10 11.5L4 10M14 11.5l6-1.5"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
    tree: '<path d="M12 3l6 9h-3l4 6H5l4-6H6z"/><path d="M12 18v3"/>'
  };
  var sp = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">';
  for (var k in I) sp += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + I[k] + '</symbol>';
  body.insertAdjacentHTML('afterbegin', sp + '</svg>');

  /* ---------- Red car and red bike (SVG, gradients defined in each page) ---------- */
  function wheel(x, y, r) {
    var s = r / 17;
    return '<g transform="translate(' + x + ' ' + y + ')"><g class="wheel"><circle r="' + r + '" fill="#111"/><circle r="' + (r * .78) + '" fill="#1f1f1f"/><circle r="' + (r * .6) + '" fill="url(#gChrome)"/><g transform="scale(' + s + ')" stroke="#6b7278" stroke-width="2.2" stroke-linecap="round"><line x1="-9" y1="0" x2="9" y2="0"/><line x1="0" y1="-9" x2="0" y2="9"/><line x1="-6.4" y1="-6.4" x2="6.4" y2="6.4"/><line x1="-6.4" y1="6.4" x2="6.4" y2="-6.4"/></g><circle r="' + (r * .16) + '" fill="#2a2f33"/></g></g>';
  }
  function lp(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect width="16" height="16" rx="2" fill="#fff" stroke="#D62828" stroke-width="1.5"/><path d="M5 3v10h7v-2.4H7.6V3z" fill="#D62828"/></g>';
  }
  var V = {
    car: '<svg class="veh" viewBox="0 0 300 120" role="img" aria-label="Red learner car with an L plate"><ellipse cx="150" cy="108" rx="140" ry="5" fill="rgba(0,0,0,.35)"/><polygon points="284,72 360,56 360,98" fill="rgba(255,250,200,.16)"/>' +
      '<path d="M12 84C12 70 18 66 34 63L82 55C96 38 112 28 140 27L192 27C214 28 228 40 240 56L268 62C282 65 288 72 288 84L288 90C288 94 285 96 281 96L262 96A26 26 0 0 0 210 96L90 96A26 26 0 0 0 38 96L19 96C15 96 12 94 12 90Z" fill="url(#gRed)"/>' +
      '<path d="M92 56C104 42 118 34 140 33L148 33L148 56Z" fill="url(#gGlass)"/><path d="M156 33L192 33C208 34 220 44 230 56L156 56Z" fill="url(#gGlass)"/>' +
      '<circle cx="176" cy="46" r="7" fill="#2b1d16"/><path d="M166 56c2-6 6-8 10-8s8 2 10 8z" fill="#2b1d16"/>' +
      '<path d="M40 66L262 70" stroke="rgba(255,255,255,.4)" stroke-width="2" fill="none"/><path d="M152 56V92" stroke="rgba(0,0,0,.3)" stroke-width="2"/><rect x="158" y="62" width="14" height="3" rx="1.5" fill="rgba(0,0,0,.35)"/>' +
      '<path d="M66 92H234" stroke="#6e0a0e" stroke-width="3"/><path d="M270 67L286 71L286 78L268 76Z" fill="#fffbe0"/><rect x="11" y="68" width="6" height="11" rx="2" fill="#ff3b3b"/>' +
      lp(110, 70, 1) + wheel(64, 96, 24) + wheel(236, 96, 24) + '</svg>',
    bike: '<svg class="veh" viewBox="0 0 240 140" role="img" aria-label="Red learner motorcycle with rider"><ellipse cx="120" cy="136" rx="108" ry="4" fill="rgba(0,0,0,.35)"/><polygon points="186,62 260,46 260,86" fill="rgba(255,250,200,.16)"/>' +
      '<line x1="50" y1="108" x2="108" y2="92" stroke="#333" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M100 76H152L158 96H106Z" fill="#3a3d42"/><path d="M68 98L114 102L114 107L64 105Z" fill="url(#gChrome)"/>' +
      '<path d="M32 86C44 70 66 66 86 70L98 80L60 86Z" fill="url(#gRed)"/><path d="M70 66C84 60 108 62 120 66L114 73L68 73Z" fill="#1b1b1b"/>' +
      '<path d="M112 62C124 50 148 50 160 58L166 70L116 74Z" fill="url(#gRed)"/><path d="M118 58C130 53 146 54 156 60" stroke="rgba(255,255,255,.5)" stroke-width="2" fill="none"/>' +
      '<line x1="190" y1="108" x2="168" y2="58" stroke="url(#gChrome)" stroke-width="6" stroke-linecap="round"/><path d="M164 56L176 50L188 52" stroke="#222" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M166 92A26 26 0 0 1 214 92" stroke="#c4161c" stroke-width="6" fill="none"/><circle cx="180" cy="64" r="8" fill="#fff9d6" stroke="#aaa" stroke-width="1.5"/>' +
      '<line x1="100" y1="66" x2="124" y2="34" stroke="#3b4a5a" stroke-width="18" stroke-linecap="round"/><line x1="122" y1="38" x2="162" y2="54" stroke="#3b4a5a" stroke-width="8" stroke-linecap="round"/><circle cx="164" cy="55" r="4.5" fill="#111"/>' +
      '<polyline points="100,72 124,88 114,108" fill="none" stroke="#26364a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><circle cx="114" cy="108" r="5" fill="#111"/>' +
      '<circle cx="130" cy="22" r="12" fill="#fff"/><path d="M130 22h13a13 13 0 0 0-5-10z" fill="#222" opacity=".85"/><path d="M120 14c4-5 12-6 18-2" stroke="#D62828" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      lp(28, 72, .8) + wheel(50, 108, 26) + wheel(190, 108, 26) + '</svg>'
  };
  $$('.veh-slot').forEach(function (el) { el.innerHTML = V[el.getAttribute('data-vehicle')] || V.car; });
  $$('.veh-slot.enter').forEach(function (el) { el.addEventListener('animationend', function () { el.classList.remove('enter'); }); });

  /* ---------- Nav + dropdown ---------- */
  var nav = $('.nav'), burger = $('.burger'), menu = $('.menu');
  if (burger) burger.addEventListener('click', function () {
    var o = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  var page = body.getAttribute('data-page');
  $$('[data-page]', menu).forEach(function (a) {
    if ((a.getAttribute('data-page') || '').split(' ').indexOf(page) > -1) a.classList.add('active');
  });
  var dds = $$('.has-dd');
  function closeDD(except) { dds.forEach(function (x) { if (x !== except) { x.classList.remove('open'); $('.dd-btn', x).setAttribute('aria-expanded', 'false'); } }); }
  dds.forEach(function (x) {
    var b = $('.dd-btn', x), canHover = window.matchMedia && matchMedia('(hover:hover) and (min-width:861px)').matches;
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var o = x.classList.toggle('open');
      b.setAttribute('aria-expanded', o ? 'true' : 'false');
      closeDD(x);
    });
    if (canHover) {
      x.addEventListener('mouseenter', function () { b.setAttribute('aria-expanded', 'true'); });
      x.addEventListener('mouseleave', function () { if (!x.classList.contains('open')) b.setAttribute('aria-expanded', 'false'); });
    }
  });
  d.addEventListener('click', function (e) { if (!e.target.closest('.has-dd')) closeDD(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDD(); });

  /* ---------- Hero slider (auto zoom-out + auto next) ---------- */
  var hero = $('.hero');
  if (hero) {
    var slides = $$('.slide', hero), dots = $$('.dot', hero), bar = $('.slide-bar', hero), cur = 0, tm, DUR = 6500;
    hero.style.setProperty('--dur', DUR + 'ms');
    var runBar = function () { if (!bar) return; bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run'); };
    var arm = function () { clearTimeout(tm); if (rm || hero.classList.contains('paused')) return; runBar(); tm = setTimeout(function () { go(cur + 1); }, DUR); };
    var go = function (n) {
      var old = slides[cur];
      old.classList.remove('active'); old.classList.add('leaving');
      setTimeout(function () { old.classList.remove('leaving'); }, 1300);
      dots[cur].setAttribute('aria-current', 'false');
      cur = (n + slides.length) % slides.length;
      slides[cur].classList.add('active'); dots[cur].setAttribute('aria-current', 'true');
      arm();
    };
    dots.forEach(function (dt, i) { dt.addEventListener('click', function () { if (i !== cur) go(i); }); });
    var pv = $('.arrow.prev', hero), nx = $('.arrow.next', hero);
    if (pv) pv.addEventListener('click', function () { go(cur - 1); });
    if (nx) nx.addEventListener('click', function () { go(cur + 1); });
    var pause = function () { hero.classList.add('paused'); clearTimeout(tm); };
    var resume = function () { hero.classList.remove('paused'); arm(); };
    hero.addEventListener('mouseenter', pause); hero.addEventListener('mouseleave', resume);
    hero.addEventListener('focusin', pause); hero.addEventListener('focusout', resume);
    d.addEventListener('visibilitychange', function () { if (d.hidden) pause(); else resume(); });
    var sx = null;
    hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); sx = null; }, { passive: true });
    slides[0].classList.add('active'); arm();
  }

  /* ---------- Intro + reveal ---------- */
  $$('[data-stagger]').forEach(function (p) { $$(':scope > .reveal', p).forEach(function (c, i) { c.style.setProperty('--d', (i * 110) + 'ms'); }); });
  $$('.reveal[data-delay]').forEach(function (e) { e.style.setProperty('--d', e.getAttribute('data-delay') + 'ms'); });
  function runIntro() { $$('.intro').forEach(function (e, i) { if (rm) return e.classList.add('in'); setTimeout(function () { e.classList.add('in'); }, 250 + i * 170); }); }
  if (d.readyState === 'complete') runIntro(); else window.addEventListener('load', runIntro);
  var rv = $$('.reveal');
  if (rm || !('IntersectionObserver' in window)) rv.forEach(function (e) { e.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Count-up numbers ---------- */
  var counters = $$('[data-count]');
  function countUp(el) {
    var end = parseFloat(el.getAttribute('data-count')), suf = el.getAttribute('data-suffix') || '', t0 = null;
    if (rm) { el.textContent = end + suf; return; }
    (function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1600), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(end * e) + suf; if (p < 1) requestAnimationFrame(step); })(performance.now());
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { countUp(x.target); co.unobserve(x.target); } }); }, { threshold: .6 });
    counters.forEach(function (c) { co.observe(c); });
  } else counters.forEach(countUp);

  /* ---------- Scroll: progress, parallax, scene ---------- */
  var pbar = $('.progress'), topBtn = $('.to-top'), par = $$('[data-speed]');
  var sw = $('.scene-wrap'), sc = $('.scene'), far = $('.l-far'), mid = $('.l-mid'), trees = $('.l-trees'), car = $('.sc-car'), bike = $('.sc-bike'), road = $('.sc-road');
  var clouds = $$('.cloud'), card = $('.sc-card'), sdots = $$('.sc-dots i');
  var STEPS = [
    ['Tell us what you want to drive', 'Send your name and number. We call you back and fix your first class.'],
    ['Learner’s licence (LLR)', 'We explain the rules and application steps so the paperwork is not a surprise.'],
    ['Practise on real roads', 'Short, regular sessions: starting, steering, junctions, reversing and parking.'],
    ['Mock test, then licence test', 'One full practice run of the RTO test, so test day feels familiar.']
  ];
  var stepNow = -1, lastP = 0, mt;
  function setStep(n) {
    stepNow = n; card.classList.add('swap');
    setTimeout(function () {
      $('[data-s-count]').textContent = 'STOP ' + (n + 1) + ' OF 4';
      $('[data-s-title]').textContent = STEPS[n][0];
      $('[data-s-text]').textContent = STEPS[n][1];
      card.classList.remove('swap');
    }, 180);
    sdots.forEach(function (s, i) { s.classList.toggle('on', i <= n); });
  }
  if (sw && rm) { car.style.left = '40%'; bike.style.left = '62%'; }
  if (sw && !rm) setStep(0);
  var ticking = false;
  function update() {
    ticking = false;
    var y = window.pageYOffset, vh = window.innerHeight, h = root.scrollHeight - vh;
    if (pbar) pbar.style.width = (h > 0 ? y / h * 100 : 0) + '%';
    if (nav) nav.classList.toggle('scrolled', y > 10);
    if (topBtn) topBtn.classList.toggle('show', y > 700);
    if (rm) return;
    par.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      el.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - vh / 2) * parseFloat(el.getAttribute('data-speed'))).toFixed(1) + 'px,0)';
    });
    if (sw) {
      var NAVH = 72, b = sw.getBoundingClientRect(), total = b.height - (vh - NAVH);
      var p = Math.min(1, Math.max(0, (NAVH - b.top) / total));
      car.style.left = (6 + 56 * p) + '%';
      bike.style.left = (20 + 64 * p) + '%';
      far.style.transform = 'translate3d(' + (-10 * p) + '%,0,0)';
      mid.style.transform = 'translate3d(' + (-16 * p) + '%,0,0)';
      trees.style.transform = 'translate3d(' + (-28 * p) + '%,0,0)';
      road.style.setProperty('--rx', (-1400 * p) + 'px');
      clouds.forEach(function (c, i) { c.style.marginLeft = (-60 * (i + 1) * p) + 'px'; });
      var n = Math.round(p * 3);
      if (n !== stepNow) setStep(n);
      if (Math.abs(p - lastP) > 0.0004) { sc.classList.add('moving'); clearTimeout(mt); mt = setTimeout(function () { sc.classList.remove('moving'); }, 160); }
      lastP = p;
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
  if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: rm ? 'auto' : 'smooth' }); });

  /* ---------- Button ripple ---------- */
  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.btn');
    if (!b || rm) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) / 2, sp2 = d.createElement('span');
    sp2.className = 'rip';
    sp2.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
    b.appendChild(sp2); setTimeout(function () { sp2.remove(); }, 650);
  });

  /* ---------- WhatsApp bubble (after delay) ---------- */
  var bub = $('.wa-bubble');
  if (bub) {
    setTimeout(function () { bub.classList.add('show'); }, 7000);
    setTimeout(function () { bub.classList.remove('show'); }, 17000);
    $('button', bub).addEventListener('click', function () { bub.classList.remove('show'); });
  }

  /* ---------- Enquiry form -> WhatsApp ---------- */
  var form = $('[data-enquiry]');
  if (form) {
    var def = form.getAttribute('data-default') || 'four-wheeler', rd = $('input[value="' + def + '"]', form);
    if (rd) rd.checked = true;
    var ph = form.elements.phone;
    ph.addEventListener('input', function () { ph.value = ph.value.replace(/\D/g, '').slice(0, 10); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form), name = String(f.get('name') || '').trim(), phone = String(f.get('phone') || '');
      var okP = /^[6-9]\d{9}$/.test(phone);
      $('[data-err=name]', form).textContent = name.length < 2 ? 'Enter your name.' : '';
      $('[data-err=phone]', form).textContent = okP ? '' : 'Enter a 10-digit mobile number.';
      if (name.length < 2 || !okP || f.get('website')) return;
      var vm = { 'four-wheeler': 'car (four-wheeler) driving', 'two-wheeler': 'two-wheeler riding', both: 'both car and two-wheeler' };
      var tm2 = { any: 'any time', morning: 'the morning', afternoon: 'the afternoon', evening: 'the evening' };
      var msg = String(f.get('message') || '').trim();
      var text = 'Hello Fathima Driving School, I am ' + name + '. I want to learn ' + (vm[f.get('vehicle')] || 'driving') + '. My number: ' + phone + '. Best time to call: ' + (tm2[f.get('time')] || 'any time') + '.' + (msg ? ' Note: ' + msg : '');
      var done = function () { var ok = $('.form-ok'); form.hidden = true; ok.hidden = false; var s = $('.veh-slot', ok); if (s && !rm) s.classList.add('enter'); };
      if (CFG.endpoint) {
        fetch(CFG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify({ name: name, phone: phone, vehicle: f.get('vehicle'), time: f.get('time'), message: msg }) })
          .then(function (r) { if (!r.ok) throw 0; done(); })
          .catch(function () { $('[data-err=phone]', form).textContent = 'Could not send. Please call us instead.'; });
      } else { window.open('https://wa.me/' + CFG.wa + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); done(); }
    });
  }
  $$('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
})();
