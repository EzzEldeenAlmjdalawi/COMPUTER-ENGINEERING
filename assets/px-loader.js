/* Boot loader — short first-visit intro, instant navigation (v5, perf). Design by Code Nexus */
(function () {
  'use strict';
  var root = document.documentElement;
  /* perf: the intro splash hid the whole page for ~2s on every first visit.
     Set SPLASH = true to bring it back exactly as designed. */
  var SPLASH = false;
  if (!SPLASH) {
    root.classList.remove('ce-entry-pending'); root.removeAttribute('aria-busy');
    try { sessionStorage.setItem('px_loader_done', '1'); } catch (_) {}
    var gone = document.getElementById('pxLoader'); if (gone) gone.remove();
    return;
  }
  var isReload = false;
  try {
    var nav = performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    isReload = !!(nav && nav.type === 'reload');
    if (sessionStorage.getItem('px_loader_done') === '1') { /* perf: no replay on reload */
      root.classList.remove('ce-entry-pending');
    }
  } catch (_) {}
  if (!root.classList.contains('ce-entry-pending')) { var old = document.getElementById('pxLoader'); if (old) old.remove(); return; }
  var me = document.currentScript || document.querySelector('script[src*="px-loader.js"]');
  var base = me ? me.getAttribute('src').replace(/assets\/px-loader\.js.*$/, '') : '';
  var el = document.getElementById('pxLoader');
  if (!el) {
    var wrap = document.createElement('div');
    wrap.innerHTML = "<div id=\"pxLoader\" class=\"pxl\" role=\"dialog\" aria-modal=\"true\" aria-label=\"جاري تجهيز المنصة\"><div class=\"pxl__grid\" aria-hidden=\"true\"></div><div class=\"pxl__in\"><div class=\"pxl__copy\"><p class=\"pxl__eyebrow\"><span></span>الجامعة الإسلامية بغزة · كلية الهندسة</p><h2 class=\"pxl__title\">هندسة الحاسوب</h2><p class=\"pxl__sub\">منصّتك الأكاديمية: مساقات، أدوات، وخطة دراسية</p><div class=\"pxl__card\"><div class=\"pxl__head\"><span class=\"pxl__label\"><i></i>تهيئة المنصة</span><b class=\"pxl__pct\"><span id=\"pxlPct\">0</span><small>%</small></b></div><ul class=\"pxl__steps\" id=\"pxlSteps\"><li><span class=\"pxl__box\"><svg class=\"ic ic-check\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path pathLength=\"1\" d=\"M20 6 9 17l-5-5\" /></svg></span><span class=\"pxl__txt\">تحميل الخطة الدراسية</span><code>PLAN</code></li><li><span class=\"pxl__box\"><svg class=\"ic ic-check\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path pathLength=\"1\" d=\"M20 6 9 17l-5-5\" /></svg></span><span class=\"pxl__txt\">ترتيب المساقات والمختبرات</span><code>ECOM</code></li><li><span class=\"pxl__box\"><svg class=\"ic ic-check\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path pathLength=\"1\" d=\"M20 6 9 17l-5-5\" /></svg></span><span class=\"pxl__txt\">تجهيز الأدوات الأكاديمية</span><code>GPA</code></li><li><span class=\"pxl__box\"><svg class=\"ic ic-check\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path pathLength=\"1\" d=\"M20 6 9 17l-5-5\" /></svg></span><span class=\"pxl__txt\">فتح مساحة الدراسة</span><code>OK</code></li></ul><div class=\"pxl__bar\"><span id=\"pxlBar\"></span></div></div></div><div class=\"pxl__orbit\" aria-hidden=\"true\"><svg class=\"pxl__rings\" viewBox=\"0 0 400 400\"><circle class=\"r-ticks\" cx=\"200\" cy=\"200\" r=\"190\"/><circle class=\"r-dash\" cx=\"200\" cy=\"200\" r=\"158\"/><circle class=\"r-prog\" id=\"pxlArc\" cx=\"200\" cy=\"200\" r=\"190\" pathLength=\"100\"/><path class=\"r-arc a1\" d=\"M200 78a122 122 0 0 1 106 61\"/><path class=\"r-arc a2\" d=\"M200 322a122 122 0 0 1-106-61\"/><path class=\"r-arc a3\" d=\"M94 139a122 122 0 0 1 50-50\"/></svg><div class=\"pxl__spin\"><span class=\"pxl__node\" style=\"--a:0deg\"><svg class=\"ic ic-cpu\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect pathLength=\"1\" width=\"16\" height=\"16\" x=\"4\" y=\"4\" rx=\"2\" /><rect pathLength=\"1\" width=\"6\" height=\"6\" x=\"9\" y=\"9\" rx=\"1\" /><path pathLength=\"1\" d=\"M15 2v2\" /><path pathLength=\"1\" d=\"M15 20v2\" /><path pathLength=\"1\" d=\"M2 15h2\" /><path pathLength=\"1\" d=\"M2 9h2\" /><path pathLength=\"1\" d=\"M20 15h2\" /><path pathLength=\"1\" d=\"M20 9h2\" /><path pathLength=\"1\" d=\"M9 2v2\" /><path pathLength=\"1\" d=\"M9 20v2\" /></svg></span><span class=\"pxl__node\" style=\"--a:60deg\"><svg class=\"ic ic-code\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><polyline pathLength=\"1\" points=\"16 18 22 12 16 6\" /><polyline pathLength=\"1\" points=\"8 6 2 12 8 18\" /></svg></span><span class=\"pxl__node\" style=\"--a:120deg\"><svg class=\"ic ic-network\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect pathLength=\"1\" x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" /><rect pathLength=\"1\" x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" /><rect pathLength=\"1\" x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\" /><path pathLength=\"1\" d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\" /><path pathLength=\"1\" d=\"M12 12V8\" /></svg></span><span class=\"pxl__node\" style=\"--a:180deg\"><svg class=\"ic ic-calculator\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect pathLength=\"1\" width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" /><line pathLength=\"1\" x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\" /><line pathLength=\"1\" x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\" /><path pathLength=\"1\" d=\"M16 10h.01\" /><path pathLength=\"1\" d=\"M12 10h.01\" /><path pathLength=\"1\" d=\"M8 10h.01\" /><path pathLength=\"1\" d=\"M12 14h.01\" /><path pathLength=\"1\" d=\"M8 14h.01\" /><path pathLength=\"1\" d=\"M12 18h.01\" /><path pathLength=\"1\" d=\"M8 18h.01\" /></svg></span><span class=\"pxl__node\" style=\"--a:240deg\"><svg class=\"ic ic-book-open\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path pathLength=\"1\" d=\"M12 7v14\" /><path pathLength=\"1\" d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" /></svg></span><span class=\"pxl__node\" style=\"--a:300deg\"><svg class=\"ic ic-binary\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect pathLength=\"1\" x=\"14\" y=\"14\" width=\"4\" height=\"6\" rx=\"2\" /><rect pathLength=\"1\" x=\"6\" y=\"4\" width=\"4\" height=\"6\" rx=\"2\" /><path pathLength=\"1\" d=\"M6 20h4\" /><path pathLength=\"1\" d=\"M14 10h4\" /><path pathLength=\"1\" d=\"M6 14h2v6\" /><path pathLength=\"1\" d=\"M14 4h2v6\" /></svg></span></div><div class=\"pxl__core\"><span class=\"pxl__logo\"><img src=\"{{B}}assets/brand/code-nexus-mark.png\" alt=\"Code Nexus\" width=\"256\" height=\"256\" decoding=\"async\"></span></div></div></div><svg class=\"pxl__trace\" viewBox=\"0 0 1440 80\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path class=\"t-base\" d=\"M0 50H380l14-8 14 8H560l18-34 22 56 18-22H760H900l16-10 16 10H1080l18-30 20 48 16-18H1440\"/><path class=\"t-run\" pathLength=\"1\" d=\"M0 50H380l14-8 14 8H560l18-34 22 56 18-22H760H900l16-10 16 10H1080l18-30 20 48 16-18H1440\"/></svg><p class=\"pxl__foot\"><span>منصة هندسة الحاسوب</span><i></i><span id=\"pxlDate\"></span><i></i><span class=\"pxl__sig\"><img src=\"{{B}}assets/brand/code-nexus-mark.png\" alt=\"\" width=\"20\" height=\"20\"><small>Design by</small> Code Nexus</span></p></div>".replace(/\{\{B\}\}/g, base);
    el = wrap.firstChild;
    document.body.insertBefore(el, document.body.firstChild);
  }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DUR = reduce ? 250 : 650; /* perf: was 1450ms */
  var pct = el.querySelector('#pxlPct'), bar = el.querySelector('#pxlBar'), arc = el.querySelector('#pxlArc');
  var steps = Array.prototype.slice.call(el.querySelectorAll('#pxlSteps li'));
  var date = el.querySelector('#pxlDate');
  try { date.textContent = new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); } catch (_) {}
  root.setAttribute('aria-busy', 'true');
  var marks = [0, 24, 52, 80];
  var t0 = null, done = false;
  function frame(now) {
    if (done) return;
    if (t0 === null) t0 = now;
    var r = Math.min(1, (now - t0) / DUR);
    var v = Math.round((r < .5 ? 2 * r * r : 1 - Math.pow(-2 * r + 2, 2) / 2) * 100);
    pct.textContent = v; bar.style.transform = 'scaleX(' + (v / 100) + ')'; arc.style.strokeDashoffset = String(100 - v);
    steps.forEach(function (li, i) {
      var next = i + 1 < marks.length ? marks[i + 1] : 100;
      li.classList.toggle('is-active', v >= marks[i] && v < next);
      li.classList.toggle('is-done', v >= next || (i === steps.length - 1 && v >= 100));
    });
    if (r < 1) requestAnimationFrame(frame); else finish(false);
  }
  function finish(instant) {
    if (done) return; done = true;
    try { sessionStorage.setItem('px_loader_done', '1'); } catch (_) {}
    setTimeout(function () {
      el.classList.add('is-leaving');
      root.classList.remove('ce-entry-pending'); root.removeAttribute('aria-busy');
      setTimeout(function () { el.remove(); }, 750);
    }, instant ? 0 : (reduce ? 30 : 120));
  }
  el.addEventListener('click', function () { finish(true); });
  requestAnimationFrame(frame);
  setTimeout(function () { finish(false); }, DUR + 1200);
})();
