/* PX chrome: header, launcher, search palette, footer. Design by Code Nexus */
(function () {
  'use strict';
  var IC = {"search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />", "moon": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\" />", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" />", "chevron-down": "<path d=\"m6 9 6 6 6-6\" />", "arrow-up": "<path d=\"m5 12 7-7 7 7\" /> <path d=\"M12 19V5\" />", "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "languages": "<path d=\"m5 8 6 6\" /> <path d=\"m4 14 6-6 2-3\" /> <path d=\"M2 5h12\" /> <path d=\"M7 2h1\" /> <path d=\"m22 22-5-10-5 10\" /> <path d=\"M14 18h6\" />", "layout-grid": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />", "send": "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /> <path d=\"m21.854 2.147-10.94 10.939\" />", "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />", "mail": "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\" /> <path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\" />", "smartphone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />", "bot": "<path d=\"M12 8V4H8\" /> <rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\" /> <path d=\"M2 14h2\" /> <path d=\"M20 14h2\" /> <path d=\"M15 13v2\" /> <path d=\"M9 13v2\" />", "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />", "arrow-up-left": "<path d=\"M7 17V7h10\" /> <path d=\"M17 17 7 7\" />", "command": "<path d=\"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3\" />", "corner-down-left": "<polyline points=\"9 10 4 15 9 20\" /> <path d=\"M20 4v7a4 4 0 0 1-4 4H4\" />", "arrow-left": "<path d=\"m12 19-7-7 7-7\" /> <path d=\"M19 12H5\" />", "sparkles": "<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\" /> <path d=\"M20 3v4\" /> <path d=\"M22 5h-4\" /> <path d=\"M4 17v2\" /> <path d=\"M5 18H3\" />"};
  function ic(n, c) { return '<svg class="pxi pxi--' + n + ' ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; }
  var FX = 'assets/img/fx/';
  function fx(n) { return '<img src="' + FX + n + '.svg" alt="" width="64" height="64" decoding="async">'; }
  var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var isHome = file === 'index.html' || file === '';
  var root = document.documentElement;

  /* ---------- theme: only light / dark ---------- */
  try {
    var t = localStorage.getItem('ui-theme');
    if (t !== 'palette-light' && t !== 'palette-dark') {
      var dark = t && /dark|night|ocean|midnight|carbon/.test(t) || localStorage.getItem('themeMode') === 'dark';
      localStorage.setItem('ui-theme', dark ? 'palette-dark' : 'palette-light');
    }
  } catch (_) {}
  function isDark() { return document.body.classList.contains('dark-mode'); }
  function setTheme(d) {
    if (typeof window.applyColorTheme === 'function') window.applyColorTheme(d ? 'palette-dark' : 'palette-light');
    else {
      document.body.classList.toggle('dark-mode', d);
      document.body.classList.remove('palette-light', 'palette-dark'); document.body.classList.add(d ? 'palette-dark' : 'palette-light');
      try { localStorage.setItem('ui-theme', d ? 'palette-dark' : 'palette-light'); } catch (_) {}
    }
    root.classList.add('px-theme-anim'); setTimeout(function () { root.classList.remove('px-theme-anim'); }, 600);
  }
  window.pxToggleTheme = function () { setTheme(!isDark()); };

  var YEARS = [
    ['firstYear.html', 'السنة الأولى', '01', 'atom-symbol', 'الرياضيات والفيزياء ومقدمات البرمجة'],
    ['secndYear.html', 'السنة الثانية', '02', 'high-voltage', 'الدوائر والتصميم المنطقي والإلكترونيات'],
    ['thirdYear.html', 'السنة الثالثة', '03', 'desktop-computer', 'المعمارية وهياكل البيانات والإشارات'],
    ['fourthYear.html', 'السنة الرابعة', '04', 'globe-with-meridians', 'الشبكات ونظم التشغيل والمدمجة'],
    ['fifthYear.html', 'السنة الخامسة', '05', 'graduation-cap', 'الذكاء الاصطناعي والأمن والتخصص']
  ];
  var TOOLS = [
    ['gpa-calculator.html', 'حاسبة المعدل', 'abacus', 'الفصلي والتراكمي'],
    ['final-calculator.html', 'حاسبة الفاينل', 'bullseye', 'كم بدك بالنهائي'],
    ['schedule-builder.html', 'صانع الجدول', 'spiral-calendar', 'جدولك الأسبوعي'],
    ['degree-tracker.html', 'شجرة الخطة', 'deciduous-tree', 'المتطلبات السابقة'],
    ['study-tools.html', 'أدوات الدراسة', 'brain', 'ملاحظات وسبورة'],
    ['quran-wird.html', 'الورد القرآني', 'open-book', 'صفحة كل يوم']
  ];
  var LINKS = { tg: 'https://t.me/+lUyeZmUh7KpjM2Fi', bot: 'http://t.me/iug_computer_Enfuneering_bot', wa: 'https://wa.me/972595346617', mail: 'mailto:mnmaassddll@gmail.com' };
  var active = isHome ? 'home' : /year\.html$/.test(file) ? 'years' : file === 'university-requirements.html' ? 'req' : TOOLS.some(function (x) { return x[0] === file; }) || file === 'search.html' ? 'tools' : '';

  /* ---------- header ---------- */
  var logo = '<img src="assets/brand/ce-mark.svg" alt="هندسة الحاسوب - الجامعة الإسلامية بغزة" onerror="this.parentNode.classList.add(\'is-mark\');this.remove()"><span class="pxh__mk" aria-hidden="true" data-language-ignore><b>IUG</b><small>هندسة</small></span>';
  var header =
    '<header class="pxh" id="pxh"><div class="pxh__bar">' +
      '<a class="pxh__brand" href="index.html" aria-label="الرئيسية"><span class="pxh__logo">' + logo + '</span><span class="pxh__name"><b>هندسة الحاسوب</b><small>كلية الهندسة · الجامعة الإسلامية بغزة</small></span></a>' +
      '<nav class="pxh__nav" aria-label="التنقل الرئيسي"><span class="pxh__ind" aria-hidden="true"></span>' +
        '<a href="index.html" data-k="home">الرئيسية</a>' +
        '<div class="pxh__dd" data-k="years"><button type="button" aria-expanded="false">السنوات' + ic('chevron-down', 'pxh__chev') + '</button>' +
          '<div class="pxh__panel pxh__panel--years">' + YEARS.map(function (y) { return '<a href="' + y[0] + '" class="pxh__yt"><span class="pxg">' + fx(y[3]) + '</span><span><b>' + y[1] + '</b><small>' + y[4] + '</small></span><i>' + y[2] + '</i></a>'; }).join('') + '</div></div>' +
        '<div class="pxh__dd" data-k="tools"><button type="button" aria-expanded="false">الأدوات' + ic('chevron-down', 'pxh__chev') + '</button>' +
          '<div class="pxh__panel pxh__panel--tools">' + TOOLS.map(function (y) { return '<a href="' + y[0] + '" class="pxh__tt"><span class="pxg">' + fx(y[2]) + '</span><span><b>' + y[1] + '</b><small>' + y[3] + '</small></span></a>'; }).join('') + '</div></div>' +
        '<a href="university-requirements.html" data-k="req">متطلبات الجامعة</a>' +
      '</nav>' +
      '<div class="pxh__act navbar-actions">' +
        '<button type="button" class="pxh__search" data-pxs aria-label="ابحث عن مادة">' + ic('search') + '<span>ابحث عن مادة</span><kbd>/</kbd></button>' +
        '<button type="button" class="pxh__ib pxh__fav" onclick="window.openFavoritesModal && window.openFavoritesModal()" aria-label="المفضلة" title="المفضلة">' + ic('star') + '<span class="fav-count-badge pxh__badge"></span></button>' +
        '<button type="button" class="pxh__ib pxh__theme" onclick="window.pxToggleTheme()" aria-label="الوضع الليلي والنهاري" title="الوضع الليلي والنهاري"><span class="s">' + ic('sun') + '</span><span class="m">' + ic('moon') + '</span></button>' +
      '</div>' +
    '</div></header>';
  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.classList.add('pxc', isHome ? 'pxc-home' : 'pxc-inner');
  var pxh = document.getElementById('pxh');
  var nav = pxh.querySelector('.pxh__nav'), ind = pxh.querySelector('.pxh__ind');
  function moveInd(el) {
    nav.querySelectorAll('.is-lit').forEach(function (x) { x.classList.remove('is-lit'); });
    if (!el) { ind.style.opacity = 0; return; }
    var r = el.getBoundingClientRect(), n = nav.getBoundingClientRect();
    ind.style.opacity = 1; ind.style.width = r.width + 'px'; ind.style.transform = 'translateX(' + (r.left - n.left) + 'px)';
    el.classList.add('is-lit');
  }
  function activeEl() { var a = nav.querySelector('[data-k="' + active + '"]'); return a && (a.tagName === 'A' ? a : a.querySelector('button')); }
  nav.querySelectorAll(':scope > a').forEach(function (el) {
    el.addEventListener('mouseenter', function () { moveInd(el); });
  });
  nav.querySelectorAll('.pxh__dd').forEach(function (dd) {
    var b = dd.querySelector('button');
    dd.addEventListener('mouseenter', function () { moveInd(b); });
  });
  nav.addEventListener('mouseleave', function () {
    var openDd = nav.querySelector('.pxh__dd.is-open > button');
    moveInd(openDd || activeEl());
  });
  var actEl = activeEl(); if (actEl) actEl.classList.add('is-active'); /* v9: renamed — 'act' shadowed the launcher's act() so search/fav/pomodoro/pwa did nothing */
  window.addEventListener('load', function () { moveInd(activeEl()); });
  window.addEventListener('resize', function () { moveInd(activeEl()); });
  setTimeout(function () { moveInd(activeEl()); }, 300);
  // dropdowns
  pxh.querySelectorAll('.pxh__dd').forEach(function (dd) {
    var b = dd.querySelector('button'), tm;
    function open(v) { dd.classList.toggle('is-open', v); b.setAttribute('aria-expanded', v); }
    dd.addEventListener('mouseenter', function () { clearTimeout(tm); pxh.querySelectorAll('.pxh__dd.is-open').forEach(function (o) { if (o !== dd) { o.classList.remove('is-open'); var ob = o.querySelector('button'); if (ob) ob.setAttribute('aria-expanded', 'false'); } }); open(true); moveInd(b); });
    dd.addEventListener('mouseleave', function () { tm = setTimeout(function () { open(false); if (!nav.matches(':hover')) moveInd(activeEl()); }, 160); });
    b.addEventListener('click', function () { var next = !dd.classList.contains('is-open'); open(next); if (next) moveInd(b); });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.pxh__dd')) { pxh.querySelectorAll('.pxh__dd.is-open').forEach(function (d) { d.classList.remove('is-open'); }); if (!nav.matches(':hover')) moveInd(activeEl()); } });
  // scroll behaviour
  var lastY = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    pxh.classList.toggle('is-scrolled', y > 10);
    pxh.classList.toggle('is-hidden', y > 260 && y > lastY + 4 && !document.querySelector('.pxh__dd.is-open'));
    if (y < lastY - 4) pxh.classList.remove('is-hidden');
    lastY = y;
    if (top) top.classList.toggle('is-on', y > 700);
  }, { passive: true });

  /* ---------- launcher (burst menu) ---------- */
  var ITEMS = [
    ['index.html', 'الرئيسية', 'house'],
    ['#search', 'البحث', 'magnifying-glass-tilted-left'],
    ['university-requirements.html', 'المتطلبات', 'classical-building'],
    ['gpa-calculator.html', 'حاسبة المعدل', 'abacus'],
    ['final-calculator.html', 'حاسبة الفاينل', 'bullseye'],
    ['schedule-builder.html', 'صانع الجدول', 'spiral-calendar'],
    ['degree-tracker.html', 'شجرة الخطة', 'deciduous-tree'],
    ['study-tools.html', 'أدوات الدراسة', 'brain'],
    ['quran-wird.html', 'الورد القرآني', 'open-book'],
    ['#fav', 'المفضلة', 'glowing-star'],
    ['#pomo', 'بومودورو', 'tomato'],
    [LINKS.tg, 'قناة القسم', 'megaphone']
  ];
  var menu =
    '<div class="pxm" id="pxm">' +
      '<div class="pxm__veil" data-close></div>' +
      '<div class="pxm__panel" role="dialog" aria-modal="true" aria-label="قائمة المنصة">' +
        '<div class="pxm__head"><span><b>إلى وين رايح؟</b><small>كل المنصة بلمسة وحدة</small></span>' +
          '<button type="button" class="pxm__theme" onclick="window.pxToggleTheme()" aria-label="الوضع الليلي والنهاري"><span class="s">' + ic('sun') + '</span><span class="m">' + ic('moon') + '</span></button></div>' +
        '<div class="pxm__years">' + YEARS.map(function (y, i) { return '<a href="' + y[0] + '" class="pxm__y pxm__b" style="--i:' + i + '"><i>' + y[2] + '</i><span>' + y[1].replace('السنة ', '') + '</span></a>'; }).join('') + '</div>' +
        '<div class="pxm__grid">' + ITEMS.map(function (it, i) {
          var ext = /^https?:/.test(it[0]);
          return '<a href="' + (it[0].charAt(0) === '#' ? 'javascript:void(0)' : it[0]) + '" data-act="' + (it[0].charAt(0) === '#' ? it[0].slice(1) : '') + '" class="pxm__it pxm__b" style="--i:' + (i + 5) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '><span class="pxg">' + fx(it[2]) + '</span><span class="pxm__l">' + it[1] + '</span></a>';
        }).join('') + '</div>' +
        '<div class="pxm__foot"><a href="' + LINKS.bot + '" target="_blank" rel="noopener">' + ic('bot') + 'بوت الملفات</a><a href="javascript:void(0)" data-act="pwa">' + ic('smartphone') + 'ثبّت التطبيق</a></div>' +
      '</div>' +
      '<button type="button" class="pxm__fab" aria-expanded="false" aria-label="فتح القائمة"><span class="pxm__dots"><i></i><i></i><i></i><i></i></span></button>' +
    '</div>' +
    '<button type="button" class="pxtop" id="pxtop" aria-label="للأعلى" onclick="window.scrollTo({top:0,behavior:\'smooth\'})">' + ic('arrow-up') + '</button>';

  /* ---------- search palette ---------- */
  var pal =
    '<div class="pxs" id="pxs" aria-hidden="true">' +
      '<div class="pxs__veil" data-close></div>' +
      '<div class="pxs__box" role="dialog" aria-modal="true" aria-label="البحث عن مادة">' +
        '<label class="pxs__in">' + ic('search') + '<input type="search" id="pxsInput" autocomplete="off" placeholder="اكتب اسم المادة أو رمزها… مثال: تفاضل، ECOM 2401"><kbd>Esc</kbd></label>' +
        '<div class="pxs__chips"><button type="button" class="is-on" data-y="">الكل</button>' + YEARS.map(function (y) { return '<button type="button" data-y="' + y[0].replace('.html', '') + '">' + y[1].replace('السنة ', '') + '</button>'; }).join('') + '<button type="button" data-y="uni">متطلبات الجامعة</button></div>' +
        '<div class="pxs__list" id="pxsList" role="listbox"></div>' +
        '<div class="pxs__foot"><span><kbd>↑</kbd><kbd>↓</kbd> تنقّل</span><span><kbd>Enter</kbd> فتح</span><a href="search.html" id="pxsAll">البحث الشامل' + ic('arrow-left') + '</a></div>' +
      '</div>' +
    '</div>';

  /* ---------- footer ---------- */
  var foot =
    '<footer class="pxf" id="pxf">' +
      (isHome ? '' : '<div class="pxf__cta"><div><b>خليك قريب من قسمك</b><span>إعلانات، ملفات، وتحديثات أول بأول على قناة القسم.</span></div><div class="pxf__ctab"><a class="pxf__btn pxf__btn--p" href="' + LINKS.tg + '" target="_blank" rel="noopener">' + ic('send') + 'قناة التليجرام</a><a class="pxf__btn" href="' + LINKS.bot + '" target="_blank" rel="noopener">' + ic('bot') + 'بوت الملفات</a></div></div>') +
      '<div class="pxf__in">' +
        '<div class="pxf__grid">' +
          '<div class="pxf__brand"><a href="index.html" class="pxf__logo"><span class="pxh__logo">' + logo + '</span><span><b>هندسة الحاسوب</b><small>كلية الهندسة · الجامعة الإسلامية بغزة</small></span></a>' +
            '<p>المنصة الأكاديمية الأولى لطلبة هندسة الحاسوب: مساقات، مراجع، أدوات حساب وتخطيط، كلها بمكان واحد.</p>' +
            '<div class="pxf__soc"><a href="' + LINKS.tg + '" target="_blank" rel="noopener" aria-label="تيليجرام">' + ic('send') + '</a><a href="' + LINKS.wa + '" target="_blank" rel="noopener" aria-label="واتساب">' + ic('phone') + '</a><a href="' + LINKS.mail + '" aria-label="البريد">' + ic('mail') + '</a><a href="' + LINKS.bot + '" target="_blank" rel="noopener" aria-label="بوت الملفات">' + ic('bot') + '</a></div></div>' +
          '<div class="pxf__col"><h4>السنوات</h4>' + YEARS.map(function (y) { return '<a href="' + y[0] + '"><i>' + y[2] + '</i>' + y[1] + '</a>'; }).join('') + '</div>' +
          '<div class="pxf__col"><h4>الأدوات</h4>' + TOOLS.slice(0, 4).map(function (y) { return '<a href="' + y[0] + '"><span class="pxg pxg--s">' + fx(y[2]) + '</span>' + y[1] + '</a>'; }).join('') + '<a href="university-requirements.html"><span class="pxg pxg--s">' + fx('classical-building') + '</span>متطلبات الجامعة</a></div>' +
          '<div class="pxf__col"><h4>تواصل معنا</h4><a href="' + LINKS.wa + '" target="_blank" rel="noopener">' + ic('phone') + 'تواصل عبر واتساب</a><a href="' + LINKS.mail + '">' + ic('mail') + 'راسلنا عبر الإيميل</a><a href="' + LINKS.tg + '" target="_blank" rel="noopener">' + ic('send') + 'قناة هندسة الحاسوب</a><a href="javascript:void(0)" data-act="pwa">' + ic('smartphone') + 'ثبّت الموقع كتطبيق</a></div>' +
        '</div>' +
        '<div class="pxf__word" aria-hidden="true">COMPUTER ENGINEERING</div>' +
        '<div class="pxf__bottom"><span>© 2026 كلية الهندسة · الجامعة الإسلامية بغزة</span><span>تطوير وبرمجة: <b>م. مصعب موسى الأسود</b> و <b>م. عز الدين بسام المجدلاوي</b></span></div>' +
      '</div>' +
    '</footer>';

  var top, pm, ps, subjects = null;
  function act(a) {
    if (a === 'search') { closeMenu(); openPal(''); }
    else if (a === 'fav') { closeMenu(); window.openFavoritesModal && window.openFavoritesModal(); }
    else if (a === 'pomo') { closeMenu(); window.openPomodoroModal && window.openPomodoroModal(); }
    else if (a === 'pwa') { closeMenu(); window.triggerPwaInstall && window.triggerPwaInstall(); }
  }
  function placeBurst() {
    var f = pm.querySelector('.pxm__fab').getBoundingClientRect(), fx0 = f.left + f.width / 2, fy0 = f.top + f.height / 2;
    var panel = pm.querySelector('.pxm__panel').getBoundingClientRect();
    pm.style.setProperty('--ox', (fx0 - panel.left) + 'px'); pm.style.setProperty('--oy', (fy0 - panel.top) + 'px');
    pm.querySelectorAll('.pxm__b').forEach(function (b) {
      var r = b.getBoundingClientRect();
      b.style.setProperty('--dx', (fx0 - (r.left + r.width / 2)) + 'px');
      b.style.setProperty('--dy', (fy0 - (r.top + r.height / 2)) + 'px');
    });
  }
  function openMenu() {
    pm.classList.add('is-measure'); placeBurst(); pm.classList.remove('is-measure');
    void pm.offsetWidth; pm.classList.add('is-open'); root.classList.add('pxm-lock');
    pm.querySelector('.pxm__fab').setAttribute('aria-expanded', 'true');
  }
  function closeMenu() {
    if (!pm.classList.contains('is-open')) return;
    pm.classList.remove('is-open'); root.classList.remove('pxm-lock');
    pm.querySelector('.pxm__fab').setAttribute('aria-expanded', 'false');
  }
  window.openSidebar = function () { openMenu(); };
  window.closeSidebar = closeMenu;

  /* search */
  function norm(s) { return String(s || '').toLowerCase().replace(/[أإآا]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[ً-ْ]/g, '').replace(/[\s\-_.()،,]+/g, ''); }
  function loadSubjects(cb) {
    if (subjects) return cb();
    function ready() { var d = window.CE_DATA && window.CE_DATA.allSubjects || []; subjects = d.map(function (s) { return { s: s, k: norm(s.name + ' ' + (s.code || '') + ' ' + (s.altName || '') + ' ' + (s.category || '')) }; }); cb(); }
    if (window.CE_DATA && window.CE_DATA.allSubjects) return ready();
    var sc = document.createElement('script'); sc.src = 'subjects-data.js'; sc.onload = ready; sc.onerror = function () { subjects = []; cb(); }; document.head.appendChild(sc);
  }
  var yf = '', sel = 0, results = [];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render() {
    var q = norm(document.getElementById('pxsInput').value), list = document.getElementById('pxsList');
    document.getElementById('pxsAll').href = 'search.html' + (q ? '?q=' + encodeURIComponent(document.getElementById('pxsInput').value.trim()) : '');
    if (!q && !yf) {
      list.innerHTML = '<div class="pxs__sec">اختصارات سريعة</div><div class="pxs__quick">' + TOOLS.map(function (t) { return '<a href="' + t[0] + '"><span class="pxg pxg--s">' + fx(t[2]) + '</span>' + t[1] + '</a>'; }).join('') + '</div>' +
        '<div class="pxs__sec">السنوات الدراسية</div><div class="pxs__quick">' + YEARS.map(function (y) { return '<a href="' + y[0] + '"><span class="pxg pxg--s">' + fx(y[3]) + '</span>' + y[1] + '</a>'; }).join('') + '</div>';
      results = []; return;
    }
    results = subjects.filter(function (o) {
      if (yf === 'uni') { if (!(o.s.category || '').match(/جامعة/)) return false; }
      else if (yf && o.s.year !== yf) return false;
      return !q || o.k.indexOf(q) !== -1;
    }).slice(0, 40);
    sel = 0;
    if (!results.length) { list.innerHTML = '<div class="pxs__empty"><span class="pxg">' + fx('magnifying-glass-tilted-left') + '</span><b>ما لقينا مادة بهالاسم</b><span>جرّب الرمز (مثل ECOM 2401) أو كلمة من الاسم بالعربي.</span></div>'; return; }
    list.innerHTML = '<div class="pxs__sec">النتائج <i>' + results.length + '</i></div>' + results.map(function (o, i) {
      var s = o.s, lab = s.isLab || (window.CE_DATA && window.CE_DATA.isLabCourse && window.CE_DATA.isLabCourse(s.name));
      var em = window.pxEmblemFor ? window.pxEmblemFor(s.name) : 'books';
      return '<a class="pxs__r' + (i === 0 ? ' is-sel' : '') + '" role="option" href="search.html?q=' + encodeURIComponent(s.name) + '"><span class="pxg">' + fx(em) + '</span>' +
        '<span class="pxs__t"><b>' + esc(s.name) + '</b><small>' + (s.code ? '<code>' + esc(s.code) + '</code> · ' : '') + '<span>' + esc(s.yearTitleAr || '') + '</span>' + (s.semesterTitleAr ? ' · <span>' + esc(s.semesterTitleAr) + '</span>' : '') + '</small></span>' +
        (lab ? '<em>عملي</em>' : '') + ic('arrow-left', 'pxs__go') + '</a>';
    }).join('');
  }
  function openPal(q) {
    loadSubjects(function () {
      ps.classList.add('is-open'); ps.setAttribute('aria-hidden', 'false'); root.classList.add('pxm-lock');
      var inp = document.getElementById('pxsInput'); inp.value = q || ''; render();
      setTimeout(function () { inp.focus(); var l = inp.value.length; try { inp.setSelectionRange(l, l); } catch (_) {} }, 30);
    });
  }
  function closePal() { ps.classList.remove('is-open'); ps.setAttribute('aria-hidden', 'true'); root.classList.remove('pxm-lock'); }
  window.pxOpenSearch = openPal;

  function updatePrintHeader() {
    var head = document.getElementById('pxPrintHead');
    if (!head) return;
    var isEn = document.body.classList.contains('site-language-en');
    var uniEl = head.querySelector('.px-print-head__uni');
    var deptEl = head.querySelector('.px-print-head__dept');
    var titleEl = document.getElementById('pxPrintTitle');
    var dateEl = document.getElementById('pxPrintDate');
    if (uniEl) uniEl.textContent = isEn ? 'Islamic University of Gaza · Faculty of Engineering' : 'الجامعة الإسلامية بغزة · كلية الهندسة';
    if (deptEl) deptEl.textContent = isEn ? 'Computer Engineering Department' : 'قسم هندسة الحاسوب';
    if (titleEl) {
      var activeTab = document.querySelector('.gpa-tab-btn.active');
      var h1 = document.querySelector('.gpa-hero-title, .final-hero-title, .schedule-hero-title, .tracker-hero-title, main h1, h1');
      var raw = activeTab ? activeTab.textContent : (h1 ? h1.textContent : document.title.split('—')[0].split('|')[0]);
      raw = raw.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').replace(/\s+/g, ' ').trim();
      titleEl.textContent = raw;
    }
    if (dateEl) {
      try {
        dateEl.textContent = (isEn ? 'Printed: ' : 'تاريخ الطباعة: ') + new Intl.DateTimeFormat(isEn ? 'en-GB' : 'ar-EG-u-nu-latn', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      } catch (e) {
        dateEl.textContent = new Date().toLocaleDateString();
      }
    }
  }

  function boot() {
    var chromeScript = document.querySelector('script[src*="px-chrome.js"]');
    var assetBase = chromeScript ? chromeScript.getAttribute('src').replace(/px-chrome\.js.*$/, '') : 'assets/';
    var printHead =
      '<header class="px-print-head" id="pxPrintHead" aria-hidden="true">' +
        '<div class="px-print-head__brand">' +
          '<img class="px-print-head__logo" src="' + assetBase + 'brand/iug-eng-logo.png" alt="كلية الهندسة - الجامعة الإسلامية بغزة">' +
          '<div class="px-print-head__titles">' +
            '<div class="px-print-head__uni">الجامعة الإسلامية بغزة · كلية الهندسة</div>' +
            '<div class="px-print-head__dept">قسم هندسة الحاسوب</div>' +
          '</div>' +
        '</div>' +
        '<div class="px-print-head__meta">' +
          '<div class="px-print-head__doc" id="pxPrintTitle"></div>' +
          '<div class="px-print-head__date" id="pxPrintDate"></div>' +
        '</div>' +
      '</header>';
    var mainEl = document.querySelector('main');
    if (mainEl) {
      mainEl.insertAdjacentHTML('afterbegin', printHead);
    } else {
      document.body.insertAdjacentHTML('afterbegin', printHead);
    }
    updatePrintHeader();
    window.addEventListener('beforeprint', updatePrintHeader);
    document.body.insertAdjacentHTML('beforeend', foot + menu + pal);
    top = document.getElementById('pxtop'); pm = document.getElementById('pxm'); ps = document.getElementById('pxs');
    pm.querySelector('.pxm__fab').addEventListener('click', function () { pm.classList.contains('is-open') ? closeMenu() : openMenu(); });
    pm.querySelector('[data-close]').addEventListener('click', closeMenu);
    document.addEventListener('click', function (e) { var a = e.target.closest('[data-act]'); if (a && a.getAttribute('data-act')) { e.preventDefault(); act(a.getAttribute('data-act')); } });
    document.querySelectorAll('[data-pxs]').forEach(function (b) { b.addEventListener('click', function () { openPal(''); }); });
    ps.querySelector('[data-close]').addEventListener('click', closePal);
    var inp = document.getElementById('pxsInput');
    inp.addEventListener('input', render);
    ps.querySelectorAll('.pxs__chips button').forEach(function (b) {
      b.addEventListener('click', function () { ps.querySelectorAll('.pxs__chips button').forEach(function (x) { x.classList.toggle('is-on', x === b); }); yf = b.getAttribute('data-y'); render(); inp.focus(); });
    });
    inp.addEventListener('keydown', function (e) {
      var rows = ps.querySelectorAll('.pxs__r');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!rows.length) return;
        sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length;
        rows.forEach(function (r, i) { r.classList.toggle('is-sel', i === sel); }); rows[sel].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault(); if (rows[sel]) location.href = rows[sel].href; else location.href = document.getElementById('pxsAll').href;
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closePal(); closeMenu(); }
      var tag = (e.target.tagName || '').toLowerCase();
      if ((e.key === '/' && !/input|textarea|select/.test(tag) && !e.target.isContentEditable) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openPal(''); }
    });
    // home hero search -> palette
    var hero = document.getElementById('pxHeroSearch');
    if (hero) {
      hero.addEventListener('focus', function () { var v = hero.value; hero.blur(); openPal(v); });
      hero.addEventListener('input', function () { var v = hero.value; hero.value = ''; openPal(v); });
    }
    window.addEventListener('resize', function () { if (pm.classList.contains('is-open')) placeBurst(); });

    // Speculative instant prefetch on hover/touchstart for internal .html links
    var prefetched = Object.create(null), prefetchCount = 0;
    var saveData = navigator.connection && navigator.connection.saveData;
    /* v11: where Speculation Rules exist, let the browser prefetch internal links on hover —
       a <link rel=prefetch> document cancels the cross-page view transition in Chrome. */
    var specOK = !!(window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules'));
    if (specOK && !saveData) {
      var sr = document.createElement('script'); sr.type = 'speculationrules';
      sr.textContent = JSON.stringify({ prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/*\\?*' } }] }, eagerness: 'moderate' }] });
      document.head.appendChild(sr);
    }
    function prefetchLink(e) {
      if (specOK || saveData || prefetchCount >= 18) return;
      var a = e.target && e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^(?:mailto:|javascript:|tel:|https?:)/i.test(href)) {
        if (!href || href.indexOf(location.origin) !== 0) return;
      }
      var clean = href.split('#')[0];
      if (!clean || prefetched[clean] || clean === file) return;
      prefetched[clean] = 1; prefetchCount++;
      var l = document.createElement('link');
      l.rel = 'prefetch'; l.as = 'document'; l.href = clean;
      document.head.appendChild(l);
    }
    document.addEventListener('pointerenter', prefetchLink, { capture: true, passive: true });
    document.addEventListener('touchstart', prefetchLink, { capture: true, passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* v12: year pager — at the end of a year page: previous year (right), next year (left),
   university requirements under them; neighbours are prefetched when the browser is idle. */
(function () {
  'use strict';
  var PAGES = [
    ['firstYear.html', 'السنة الأولى', 'First Year'],
    ['secndYear.html', 'السنة الثانية', 'Second Year'],
    ['thirdYear.html', 'السنة الثالثة', 'Third Year'],
    ['fourthYear.html', 'السنة الرابعة', 'Fourth Year'],
    ['fifthYear.html', 'السنة الخامسة', 'Fifth Year'],
    ['university-requirements.html', 'متطلبات الجامعة', 'University requirements']
  ];
  function key(h) { return String(h || '').split(/[?#]/)[0].split('/').pop().replace(/\.html$/i, '').toLowerCase(); }
  var here = key(location.pathname), idx = -1;
  for (var i = 0; i < 5; i++) if (key(PAGES[i][0]) === here) idx = i;
  if (idx < 0) return;
  var LANDMARK = '<svg class="ce-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>';
  function card(i, dir) {
    if (i < 0 || i > 4) return '<span class="ce-pager__gap" aria-hidden="true"></span>';
    var p = PAGES[i];
    var arrow = '<svg class="ce-pager__arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (dir === 'next' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6') + '"/></svg>';
    return '<a class="ce-pager__card ce-pager__card--' + dir + '" href="' + p[0] + '" rel="' + dir + '">' +
      '<span class="ce-pager__txt"><small><span class="ce-ar">' + (dir === 'next' ? 'السنة التالية' : 'السنة السابقة') + '</span><span class="ce-en">' + (dir === 'next' ? 'Next year' : 'Previous year') + '</span></small>' +
      '<b><span class="ce-ar">' + p[1] + '</span><span class="ce-en">' + p[2] + '</span></b></span>' +
      '<span class="ce-pager__num" aria-hidden="true">0' + (i + 1) + '</span>' + arrow + '</a>';
  }
  function build() {
    if (document.querySelector('.ce-pager')) return;
    var main = document.querySelector('main.year-main-content') || document.querySelector('main'); if (!main) return;
    var nav = document.createElement('nav');
    nav.className = 'ce-pager'; nav.setAttribute('aria-label', 'التنقل بين السنوات'); nav.setAttribute('data-language-ignore', '');
    nav.innerHTML = '<div class="ce-pager__row">' + card(idx - 1, 'prev') + card(idx + 1, 'next') + '</div>' +
      '<a class="ce-pager__req" href="' + PAGES[5][0] + '">' + LANDMARK +
      '<span class="ce-ar">' + PAGES[5][1] + '</span><span class="ce-en">' + PAGES[5][2] + '</span></a>';
    main.appendChild(nav);
  }
  function prefetch() {
    var c = navigator.connection;
    if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
    var urls = [idx - 1, idx + 1, 5].filter(function (i) { return i >= 0 && i < PAGES.length && i !== idx; }).map(function (i) { return PAGES[i][0]; });
    if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
      var sr = document.createElement('script'); sr.type = 'speculationrules';
      sr.textContent = JSON.stringify({ prefetch: [{ urls: urls }] });
      document.head.appendChild(sr);
    } else {
      urls.forEach(function (u) { var l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.appendChild(l); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
  window.addEventListener('load', function () { (window.requestIdleCallback || function (f) { setTimeout(f, 1200); })(prefetch); });
})();

/* v13: WhatsApp chooser — any wa.me link to the site contact opens a small sheet so the
   student picks who to message. Links in the HTML are unchanged (no-JS fallback = first contact). */
(function () {
  'use strict';
  var CONTACTS = [
    { ar: 'مصعب الأسود', en: 'Mosab Al-Aswad', num: '+972 59-534-6617', href: 'https://wa.me/972595346617' },
    { ar: 'عز المجدلاوي', en: 'Ezz Almjdalawi', num: '+972 59-861-0906', href: 'https://wa.me/972598610906' }
  ];
  var WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z"/></svg>';
  var sheet = null, lastFocus = null;
  function isEn() { return document.body && document.body.classList.contains('site-language-en'); }
  function close() {
    if (!sheet) return;
    sheet.classList.remove('is-open');
    document.removeEventListener('keydown', onKey, true);
    var s = sheet; setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 200);
    sheet = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); close(); } }
  function open(trigger) {
    if (sheet) return;
    lastFocus = trigger; var en = isEn();
    sheet = document.createElement('div');
    sheet.className = 'ce-wa'; sheet.setAttribute('data-language-ignore', '');
    sheet.innerHTML = '<div class="ce-wa__veil" data-close></div>' +
      '<div class="ce-wa__box" role="dialog" aria-modal="true" aria-labelledby="ceWaT" dir="' + (en ? 'ltr' : 'rtl') + '">' +
      '<button type="button" class="ce-wa__x" data-close aria-label="' + (en ? 'Close' : 'إغلاق') + '">&times;</button>' +
      '<span class="ce-wa__ic">' + WA + '</span>' +
      '<h3 id="ceWaT">' + (en ? 'Message us on WhatsApp' : 'تواصل عبر واتساب') + '</h3>' +
      '<p>' + (en ? 'Choose who you want to message' : 'اختر مين بدك تراسل') + '</p>' +
      '<div class="ce-wa__list">' + CONTACTS.map(function (c) {
        return '<a class="ce-wa__opt" href="' + c.href + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="ce-wa__av" aria-hidden="true">' + (en ? c.en : c.ar).charAt(0) + '</span>' +
          '<span class="ce-wa__who"><b>' + (en ? c.en : c.ar) + '</b><small dir="ltr">' + c.num + '</small></span>' +
          '<span class="ce-wa__go" aria-hidden="true">' + WA + '</span></a>';
      }).join('') + '</div></div>';
    document.body.appendChild(sheet);
    sheet.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) { e.preventDefault(); close(); }
      else if (e.target.closest('.ce-wa__opt')) setTimeout(close, 60);
    });
    document.addEventListener('keydown', onKey, true);
    requestAnimationFrame(function () { sheet.classList.add('is-open'); var bx = sheet.querySelector('.ce-wa__box'); bx.setAttribute('tabindex', '-1'); bx.focus(); });
  }
  /* show a label instead of the raw number wherever the page prints it */
  var NUM = /^\s*(واتساب:\s*)?\+972 59-534-6617\s*$/;
  function relabel(root) {
    var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null), n, hits = [];
    while ((n = w.nextNode())) if (n.nodeValue.indexOf('59-534-6617') > -1 && NUM.test(n.nodeValue)) hits.push(n);
    hits.forEach(function (t) {
      var en = isEn(), el = t.parentNode;
      t.nodeValue = (/^\s/.test(t.nodeValue) ? ' ' : '') + (en ? 'Contact us on WhatsApp' : 'تواصل عبر واتساب');
      if (el && el.getAttribute && el.getAttribute('dir') === 'ltr') { el.removeAttribute('dir'); el.style.fontFamily = 'inherit'; }
    });
  }
  function relabelAll() { if (document.body) relabel(document.body); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', relabelAll); else relabelAll();
  window.addEventListener('load', relabelAll);
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href*="wa.me/972595346617"]');
    if (!a || a.closest('.ce-wa')) return;
    e.preventDefault(); open(a);
  }, true);
})();
