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
    if (!root || root.nodeType !== 1) return;
    var els = root.matches && root.matches(SEL) ? [root] : [];
    if (root.querySelectorAll) {
      var found = root.querySelectorAll(SEL);
      for (var i = 0; i < found.length; i++) els.push(found[i]);
    }
    var toReveal = [];
    for (var j = 0; j < els.length; j++) {
      var el = els[j];
      if (el.classList.contains('px-rv')) continue;
      el.classList.add('px-rv');
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) toReveal.push(el);
      else io.observe(el);
    }
    for (var k = 0; k < toReveal.length; k++) toReveal[k].classList.add('px-in');
  }
  function boot() {
    scan(document.body);
    var queue = [], raf = 0;
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          if (added[j].nodeType === 1) queue.push(added[j]);
        }
      }
      if (queue.length && !raf) {
        raf = requestAnimationFrame(function () {
          raf = 0;
          var batch = queue.splice(0);
          for (var k = 0; k < batch.length; k++) scan(batch[k]);
        });
      }
    }).observe(document.body, { childList: true, subtree: true });
  }
  /* v8: in English mode, right-aligned text (authored for RTL) becomes left-aligned */
  var KEEP = '.mushaf-text-content,.tafseer-verses-list,.tadabbur-intro-text,.benefits-list,.tafseer-points-list,.purpose-text,.subject-name-ar,.basmalah-container,.surah-title-text,.header-ayah-text,.pxh__mk';
  var TX_SEL = 'p,li,h1,h2,h3,h4,span,a,div,td,th,label,small,b,strong';
  function fixAlign(root) {
    var en = document.body.classList.contains('site-language-en');
    if (!en) {
      var marked = document.querySelectorAll('.px-ta-l');
      for (var i = 0; i < marked.length; i++) marked[i].classList.remove('px-ta-l');
      return;
    }
    var scope = (root && root.querySelectorAll) ? root : document.body;
    var els = scope.querySelectorAll(TX_SEL);
    var hits = [];
    for (var j = 0; j < els.length; j++) {
      var e = els[j];
      if (e.classList.contains('px-ta-l') || e.closest(KEEP)) continue;
      var ta = getComputedStyle(e).textAlign;
      if (ta === 'right' || ta === '-webkit-right') hits.push(e);
    }
    for (var k = 0; k < hits.length; k++) hits[k].classList.add('px-ta-l');
  }
  function bootAlign() {
    var t = null, childObs = null;
    function syncChildObs() {
      var en = document.body.classList.contains('site-language-en');
      if (en && !childObs) {
        childObs = new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { fixAlign(document.body); }, 180); });
        childObs.observe(document.body, { childList: true, subtree: true });
      } else if (!en && childObs) {
        childObs.disconnect(); childObs = null;
      }
    }
    new MutationObserver(function () {
      syncChildObs();
      clearTimeout(t); t = setTimeout(function () { fixAlign(document.body); }, 80);
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    syncChildObs();
    if (document.body.classList.contains('site-language-en')) fixAlign(document.body);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { boot(); bootAlign(); }); else { boot(); bootAlign(); }
})();
