/* CE home: live clock (Gregorian + Hijri) and the rotating "try now" highlight in the hero panel.
   Presentation only — no data, storage or network. Respects reduced motion and hidden tabs. */
(function () {
  'use strict';
  var panel = document.querySelector('.ce-panel');
  if (!panel) return;

  /* ---- clock ---- */
  var clock = document.getElementById('ceClock'), date = document.getElementById('ceDate');
  var fTime, fDate, fHijri, curL = '';
  function lang() { return (document.body.classList.contains('site-language-en') || document.documentElement.lang === 'en') ? 'en' : 'ar'; }
  function build(L) {
    curL = L;
    try {
      fTime = new Intl.DateTimeFormat(L, { hour: 'numeric', minute: '2-digit', numberingSystem: 'latn' });
      fDate = new Intl.DateTimeFormat(L, { weekday: 'long', day: 'numeric', month: 'long', numberingSystem: 'latn' });
      fHijri = new Intl.DateTimeFormat(L + '-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' });
    } catch (e) { fTime = null; }
  }
  function tick() {
    var L = lang(); if (L !== curL) build(L);
    if (!fTime || !clock) return;
    var now = new Date();
    clock.textContent = fTime.format(now);
    var h = ''; try { h = ' · ' + fHijri.format(now); } catch (e) {}
    if (date) date.textContent = fDate.format(now) + h;
  }
  /* follow the site language toggle */
  try { new MutationObserver(function () { if (lang() !== curL) tick(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
  tick();
  setInterval(function () { if (!document.hidden) tick(); }, 15000);

  /* ---- rotating highlight ---- */
  var mods = [].slice.call(panel.querySelectorAll('.ce-mod'));
  var now = document.getElementById('cePanelNow');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var i = 0, paused = false, timer = null;
  function show(n) {
    mods.forEach(function (m, k) { m.classList.toggle('is-on', k === n); });
    if (now && mods[n]) {
      var b = mods[n].querySelector('b');
      now.classList.remove('is-swap'); void now.offsetWidth; now.classList.add('is-swap');
      now.textContent = b ? b.textContent : '';
    }
  }
  var offscreen = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { offscreen = !es[0].isIntersecting; panel.classList.toggle('is-idle', offscreen); }).observe(panel);
  }
  function step() { if (paused || offscreen || document.hidden) return; i = (i + 1) % mods.length; show(i); }
  if (!reduce && mods.length) {
    timer = setInterval(step, 2800);
    panel.addEventListener('mouseenter', function () { paused = true; });
    panel.addEventListener('mouseleave', function () { paused = false; });
    panel.addEventListener('focusin', function (e) {
      paused = true;
      var k = mods.indexOf(e.target.closest ? e.target.closest('.ce-mod') : null);
      if (k > -1) { i = k; show(k); }
    });
    panel.addEventListener('focusout', function () { paused = false; });
  }
  mods.forEach(function (m, k) { m.addEventListener('mouseenter', function () { i = k; show(k); }); });
})();

/* Community photo: attach the background only when the block gets close (saves ~50–110KB on first load). */
(function () {
  'use strict';
  var cta = document.querySelector('.sx-cta');
  if (!cta) return;
  function on() { cta.classList.add('ce-photo-on'); }
  if (!('IntersectionObserver' in window)) { on(); return; }
  var io = new IntersectionObserver(function (es) {
    if (es[0].isIntersecting) { on(); io.disconnect(); }
  }, { rootMargin: '600px 0px' });
  io.observe(cta);
})();
