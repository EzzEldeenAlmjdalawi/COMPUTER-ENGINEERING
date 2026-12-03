/* Imagery layer: Fluent Emoji (MIT, Microsoft) + course emblems. Design by Code Nexus */
(function () {
  'use strict';
  var me = document.currentScript || document.querySelector('script[src*="px-media.js"]');
  var BASE = (me ? me.getAttribute('src').replace(/assets\/px-media\.js.*$/, '') : '') + 'assets/img/fx/';
  function src(n) { return BASE + n + '.svg'; }
  function img(n, cls, alt) {
    var i = document.createElement('img');
    i.src = src(n); i.alt = alt || ''; i.className = cls || 'px-emo'; i.decoding = 'async'; i.loading = 'lazy';
    i.width = 64; i.height = 64; i.setAttribute('aria-hidden', alt ? 'false' : 'true');
    return i;
  }

  /* ---------- course emblems ---------- */
  var RULES = [
    [/مختبر الفيزياء|physics lab/i, 'atom-symbol'],
    [/introduction to computers?|مقدمة في الحاسوب/i, 'desktop-computer'],
    [/introduction to engineering|مقدمة في الهندسة/i, 'lab-coat'],
    [/research|بحث علمي|البحث العلمي/i, 'microscope'],
    [/calculus|تفاضل/i, 'abacus'],
    [/linear algebra|جبر/i, 'input-numbers'],
    [/numerical|عددية/i, 'input-numbers'],
    [/probab|statist|احتمال|إحصاء/i, 'bar-chart'],
    [/discrete|متقطعة/i, 'puzzle-piece'],
    [/differential|معادلات/i, 'chart-increasing'],
    [/physics|فيزياء/i, 'atom-symbol'],
    [/chemi|كيمياء/i, 'test-tube'],
    [/data ?com|اتصالات|تراسل/i, 'antenna-bars'],
    [/network|شبكات/i, 'globe-with-meridians'],
    [/secur|أمن/i, 'locked-with-key'],
    [/operating|تشغيل/i, 'gear'],
    [/database|قواعد البيانات/i, 'card-file-box'],
    [/data struct|algorithm|هياكل|خوارزم/i, 'card-index-dividers'],
    [/software eng|هندسة البرمجيات/i, 'hammer-and-wrench'],
    [/vhdl|hardware desc|hdl|توصيف/i, 'computer-disk'],
    [/digital design|logic|تصميم منطقي|التصميم المنطقي|تصميم رقمي/i, 'control-knobs'],
    [/digital electronic|electronic|إلكترون/i, 'battery'],
    [/circuit|دوائر|كهربائية/i, 'electric-plug'],
    [/signal|إشارات/i, 'antenna-bars'],
    [/control|تحكم/i, 'level-slider'],
    [/embedded|مدمجة|microcontroller|متحكم/i, 'satellite-antenna'],
    [/assembly|تجميع|microprocessor|معالجات/i, 'keyboard'],
    [/architecture|organization|معمارية|تنظيم الحاسوب/i, 'desktop-computer'],
    [/\bai\b|artificial|ذكاء|deep|\bdl\b|machine|تعلم/i, 'robot'],
    [/image|\bdip\b|vision|صور|رؤية/i, 'camera'],
    [/programming|برمجة|c\+\+|java|python/i, 'laptop'],
    [/english|إنجليزي/i, 'speech-balloon'],
    [/drawing|رسم/i, 'triangular-ruler'],
    [/workshop|ورش/i, 'toolbox'],
    [/training|تدريب/i, 'briefcase'],
    [/graduation|project|مشروع|تخرج/i, 'trophy'],
    [/selected|topics|مواضيع/i, 'sparkles'],
    [/قرآن|quran/i, 'open-book'],
    [/عقيدة/i, 'star-and-crescent'],
    [/فقه/i, 'balance-scale'],
    [/حديث/i, 'scroll'],
    [/سيرة/i, 'mosque'],
    [/فلسطين/i, 'olive'],
    [/النظم الإسلامية/i, 'classical-building'],
    [/العالم الإسلامي/i, 'world-map'],
    [/عربية|arabic|النحو/i, 'writing-hand'],
    [/إسعاف|first aid/i, 'adhesive-bandage']
  ];
  function emblemFor(name) {
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(name)) return RULES[i][1];
    return 'books';
  }
  window.pxEmblemFor = emblemFor;
  function addEmblem(card, nameEl, where) {
    if (!card || card.querySelector(':scope > .px-emb, .px-emb[data-k]')) return;
    var n = (nameEl && nameEl.textContent || '').trim(); if (!n) return;
    var w = document.createElement('span'); w.className = 'px-emb'; w.setAttribute('data-k', '1');
    w.appendChild(img(emblemFor(n)));
    where(w);
  }
  function emblems(root) {
    root.querySelectorAll('.subject-card .subject-info-left').forEach(function (el) {
      if (el.parentNode.querySelector('.px-emb')) return;
      addEmblem(el.parentNode, el.querySelector('.subject-name'), function (w) { el.parentNode.insertBefore(w, el); });
    });
    root.querySelectorAll('.search-result-card .search-card-header').forEach(function (el) {
      if (el.querySelector('.px-emb')) return;
      addEmblem(el, el.querySelector('.search-card-name'), function (w) { el.insertBefore(w, el.firstChild); });
    });
    root.querySelectorAll('.req-card .req-icon-box').forEach(function (box) {
      if (box.querySelector('img')) return;
      var t = box.parentNode.querySelector('.req-course-title');
      box.innerHTML = ''; box.appendChild(img(emblemFor(t ? t.textContent : ''))); box.classList.add('px-has-img');
    });
  }

  /* ---------- emoji -> Fluent ---------- */
  var EMO = {
    '📁': 'file-folder', '🤍': 'white-heart', '📲': 'mobile-phone-with-arrow', '🌳': 'deciduous-tree', '📘': 'blue-book', '📅': 'calendar',
    '📙': 'orange-book', '🎯': 'bullseye', '📖': 'open-book', '🎓': 'graduation-cap', '🔥': 'fire', '⏳': 'hourglass-not-done', '💚': 'green-heart',
    '🎉': 'party-popper', '📝': 'memo', '🎨': 'artist-palette', '✏': 'pencil', '🧹': 'broom', '🖼': 'framed-picture', '🖐': 'hand-with-fingers-splayed',
    '💾': 'floppy-disk', '✅': 'check-mark-button', '🏛': 'classical-building', '⚠': 'warning', '🌐': 'globe-with-meridians', '🏆': 'trophy', '⭐': 'star',
    '💛': 'yellow-heart', '📋': 'clipboard', '📚': 'books', '📄': 'page-facing-up', '📕': 'closed-book', '📒': 'ledger', '📗': 'green-book', '👍': 'thumbs-up',
    '❌': 'cross-mark', '📈': 'chart-increasing', '📉': 'chart-decreasing', '⏰': 'alarm-clock', '🔍': 'magnifying-glass-tilted-left', '✨': 'sparkles',
    '🔵': 'blue-circle', '🟢': 'green-circle', '🟡': 'yellow-circle', '🔴': 'red-circle'
  };
  var keys = Object.keys(EMO).sort(function (a, b) { return b.length - a.length; });
  var RX = new RegExp('(' + keys.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')\\uFE0F?', 'g');
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, SELECT: 1, TITLE: 1, NOSCRIPT: 1, CODE: 1, PRE: 1 };
  function skip(node) {
    for (var p = node.parentNode; p && p !== document.body; p = p.parentNode) {
      if (p.nodeType !== 1) continue;
      if (SKIP[p.tagName] || p.isContentEditable || p.id === 'app' || p.hasAttribute('data-v-app') || p.namespaceURI === 'http://www.w3.org/2000/svg' || p.classList.contains('pxl')) return true;
    }
    return false;
  }
  function emoji(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) { RX.lastIndex = 0; if (RX.test(n.nodeValue) && !skip(n)) list.push(n); }
    list.forEach(function (t) {
      var frag = document.createDocumentFragment(), s = t.nodeValue, last = 0, m;
      RX.lastIndex = 0;
      while ((m = RX.exec(s))) {
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        frag.appendChild(img(EMO[m[1]], 'px-emo')); last = m.index + m[0].length;
      }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      t.parentNode.replaceChild(frag, t);
    });
  }

  /* ---------- page heroes ---------- */
  var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var YEARS = { 'firstyear.html': ['atom-symbol', 'books', 'triangular-ruler'], 'secndyear.html': ['high-voltage', 'electric-plug', 'laptop'], 'thirdyear.html': ['desktop-computer', 'control-knobs', 'card-file-box'], 'fourthyear.html': ['globe-with-meridians', 'gear', 'satellite-antenna'], 'fifthyear.html': ['graduation-cap', 'robot', 'trophy'] };
  var TOOLS = { 'gpa-calculator.html': 'abacus', 'final-calculator.html': 'bullseye', 'schedule-builder.html': 'spiral-calendar', 'degree-tracker.html': 'deciduous-tree', 'search.html': 'magnifying-glass-tilted-left', 'quran-wird.html': 'open-book', 'university-requirements.html': 'classical-building' };
  /* v8: illustrated banners for tool pages (2x WebP with SVG fallback) */
  var BANNERS = {
    'gpa-calculator.html': ['tool-gpa', 'main.gpa-main-content', 'prepend'],
    'final-calculator.html': ['tool-final', '.final-calc-container', 'prepend'],
    'schedule-builder.html': ['tool-schedule', '.schedule-container', 'prepend'],
    'degree-tracker.html': ['tool-degree', '.tracker-container', 'prepend'],
    'search.html': ['tool-search', '.search-hero-section .container', 'prepend'],
    'quran-wird.html': ['tool-quran', '.quran-announcement-card', 'before'],
    'university-requirements.html': ['tool-requirements', 'header h1', 'parent-prepend'],
    'study-tools.html': ['tool-study', '#app', 'before']
  };
  function banner() {
    var cfg = BANNERS[file]; if (!cfg || document.querySelector('.px-tban')) return;
    var target = document.querySelector(cfg[1]); if (!target) return;
    var fig = document.createElement('figure'); fig.className = 'px-tban'; fig.setAttribute('aria-hidden', 'true');
    var im = new Image(); im.alt = ''; im.decoding = 'async'; im.width = 1600; im.height = 560;
    im.onerror = function () { im.onerror = null; im.src = 'assets/img/art/' + cfg[0] + '.svg'; };
    im.src = 'assets/img/art/' + cfg[0] + '.webp';
    fig.appendChild(im);
    if (cfg[2] === 'prepend') target.insertBefore(fig, target.firstChild);
    else if (cfg[2] === 'before') target.parentNode.insertBefore(fig, target);
    else if (cfg[2] === 'parent-prepend') target.parentNode.insertBefore(fig, target.parentNode.firstChild);
  }
  function heroes() {
    try { banner(); } catch (e) {}
    var yh = document.querySelector('.year-header-hero');
    if (yh && YEARS[file] && !yh.querySelector('.px-yart')) {
      var a = document.createElement('div'); a.className = 'px-yart'; a.setAttribute('aria-hidden', 'true');
      YEARS[file].forEach(function (n, i) { var s = document.createElement('span'); s.className = 'px-yart__' + i; s.appendChild(img(n, 'px-emo')); a.appendChild(s); });
      yh.appendChild(a);
    }
    var sb = document.querySelector('.subpage-hero-banner');
    if (sb && !sb.querySelector('.px-sart')) {
      var t = (sb.querySelector('.subpage-title') || {}).textContent || document.title;
      var kind = /lec|محاضر/i.test(t + file) ? 'man-teacher' : /slide/i.test(t + file) ? 'television' : /chapter|book/i.test(t + file) ? 'open-book' : /lab|مختبر/i.test(t + file) ? 'goggles' : 'books';
      var b = document.createElement('div'); b.className = 'px-sart'; b.setAttribute('aria-hidden', 'true');
      var big = document.createElement('span'); big.className = 'px-sart__main'; big.appendChild(img(emblemFor(t), 'px-emo'));
      var sm = document.createElement('span'); sm.className = 'px-sart__kind'; sm.appendChild(img(kind, 'px-emo'));
      b.appendChild(big); b.appendChild(sm); sb.appendChild(b);
      var title = sb.querySelector('.subpage-title'); if (title) title.classList.add('px-has-art');
    }
    if (TOOLS[file]) {
      var h1 = document.querySelector('main h1, .page-header h1, h1');
      RX.lastIndex = 0;
      if (h1 && !h1.querySelector('.px-h1img') && !RX.test(h1.textContent)) {
        var fa = h1.querySelector('i[class*="fa-"]');
        var im = img(TOOLS[file], 'px-emo px-h1img');
        if (fa) fa.replaceWith(im); else h1.insertBefore(im, h1.firstChild);
      }
    }
  }

  var selfMutating = false;
  function run(root) {
    if (!root || root.nodeType !== 1) return;
    selfMutating = true;
    try { emblems(root); emoji(root); } catch (e) { /* never break the page */ }
    selfMutating = false;
  }
  function boot() {
    try { heroes(); } catch (e) {}
    run(document.body);
    var queue = [], pending = false;
    new MutationObserver(function (muts) {
      if (selfMutating) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t.nodeType === 1 && (t.closest && (t.closest('#app') || t.closest('.pxl')))) continue;
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          if (added[j].nodeType === 1 && !added[j].classList.contains('px-emo') && !added[j].classList.contains('px-emb')) {
            queue.push(added[j]);
          }
        }
      }
      if (queue.length && !pending) {
        pending = true;
        requestAnimationFrame(function () {
          pending = false;
          var batch = queue.splice(0);
          for (var k = 0; k < batch.length; k++) run(batch[k]);
        });
      }
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
