/* PX motion layer: tilt, spotlight, reveal. Design by Code Nexus */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var CARDS = '.subject-card, .search-result-card, .req-card, .containar .subject a, .sx-tool, .sx-card, .px-tile, .pxm__it, .pxs__r, .pxh__yt, .pxh__tt, .tc-card, .tracker-card, .gpa-card, .stat-card, .tool-card';
  var TILT = '.px-emb, .req-icon-box, .pxg, .sx-tool__ic, .sx-card__ic, .px-tile__ic, .px-sart__main';
  if (fine && !reduce) {
    var raf = 0, ev = null;
    document.addEventListener('pointermove', function (e) {
      ev = e; if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0; var t = ev.target && ev.target.closest && ev.target.closest(CARDS); if (!t) return;
        var r = t.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        t.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); t.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        var ic = t.querySelector(TILT);
        if (ic) { ic.style.setProperty('--ry', ((x - .5) * 22).toFixed(2) + 'deg'); ic.style.setProperty('--rx', ((.5 - y) * 22).toFixed(2) + 'deg'); }
      });
    }, { passive: true });
    document.addEventListener('pointerout', function (e) {
      var t = e.target.closest && e.target.closest(CARDS); if (!t || t.contains(e.relatedTarget)) return;
      var ic = t.querySelector(TILT); if (ic) { ic.style.removeProperty('--rx'); ic.style.removeProperty('--ry'); }
    }, { passive: true });
  }
  /* reveal on scroll */
  if (reduce || !('IntersectionObserver' in window)) return;
  var SEL = '.subject-card, .req-card, .search-result-card, .containar .subject, .semester-title-bar, .px-sart, .pxf__grid > *';
  var io = new IntersectionObserver(function (es) {
    var i = 0;
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target; el.style.setProperty('--rvd', (i++ * 55) + 'ms'); el.classList.add('px-in'); io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: .06 });
  function scan(root) {
    (root || document).querySelectorAll(SEL).forEach(function (el) {
      if (el.classList.contains('px-rv')) return;
      var r = el.getBoundingClientRect();
      el.classList.add('px-rv');
      if (r.top < innerHeight && r.bottom > 0) { el.classList.add('px-in'); return; }
      io.observe(el);
    });
  }
  function boot() {
    scan();
    var pend = false;
    new MutationObserver(function () { if (pend) return; pend = true; setTimeout(function () { pend = false; scan(); }, 120); }).observe(document.body, { childList: true, subtree: true });
  }
  /* v8: in English mode, right-aligned text (authored for RTL) becomes left-aligned */
  var KEEP = '.mushaf-text-content,.tafseer-verses-list,.tadabbur-intro-text,.benefits-list,.tafseer-points-list,.purpose-text,.subject-name-ar,.basmalah-container,.surah-title-text,.header-ayah-text,.pxh__mk,script,style';
  function fixAlign() {
    var en = document.body.classList.contains('site-language-en');
    var marked = document.querySelectorAll('.px-ta-l');
    if (!en) { for (var i = 0; i < marked.length; i++) marked[i].classList.remove('px-ta-l'); return; }
    var all = document.body.getElementsByTagName('*');
    for (var j = 0; j < all.length; j++) {
      var e = all[j]; if (e.classList.contains('px-ta-l')) continue;
      var ta = getComputedStyle(e).textAlign;
      if ((ta === 'right' || ta === '-webkit-right') && !e.closest(KEEP)) e.classList.add('px-ta-l');
    }
  }
  function bootAlign() {
    var t = null; var run = function () { clearTimeout(t); t = setTimeout(fixAlign, 160); };
    new MutationObserver(run).observe(document.body, { attributes: true, attributeFilter: ['class'], childList: true, subtree: true });
    run();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { boot(); bootAlign(); }); else { boot(); bootAlign(); }
})();
