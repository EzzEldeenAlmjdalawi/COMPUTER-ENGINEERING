/**
 * COMPUTER ENGINEERING IUG — CORE VANILLA JAVASCRIPT MODULE
 * Handles: Dark Mode, Color Themes, Sidebar Drawer, Live Header Search,
 * Favorites Bookmarking, Study Checklist, and Pomodoro Timer.
 */

(function () {
  'use strict';

  // ==========================================
  // 1. THEME & DARK MODE MANAGER
  // ==========================================
  function safeGetStorage(key) {
    try {
      if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
    } catch (e) {}
    return null;
  }

  function safeSetStorage(key, val) {
    try {
      if (typeof localStorage !== 'undefined') {
        if (val === null) localStorage.removeItem(key);
        else localStorage.setItem(key, val);
      }
    } catch (e) {}
  }

  function initTheme() {
    const themes = getThemeOptions();
    const savedColor = safeGetStorage('ui-theme');
    const savedMode = safeGetStorage('themeMode');
    const current = themes.find((theme) => theme.id === savedColor);
    const selected = current || themes.find((theme) => theme.id === (savedMode === 'light' ? 'palette-light' : 'palette-dark'));
    document.body.classList.remove(...Array.from(document.body.classList).filter((name) => name.startsWith('theme-') || name.startsWith('palette-')));
    document.body.classList.add(selected.id);
    document.body.classList.toggle('dark-mode', selected.dark);
    safeSetStorage('ui-theme', selected.id);
    safeSetStorage('themeMode', selected.dark ? 'dark' : 'light');
    updateThemeToggleIcons(selected.dark);
    updateThemeSelection(selected.id);
  }

  window.toggleDarkMode = function () {
    const current = safeGetStorage('ui-theme');
    window.applyColorTheme(current === 'palette-light' ? 'palette-dark' : 'palette-light');
  };

  function getThemeOptions() {
    return [
      { id: 'palette-dark', name: 'داكن', colors: ['#08101c', '#13203a', '#3aa8e0', '#2fc4a4'], dark: true },
      { id: 'palette-light', name: 'فاتح', colors: ['#eef3f9', '#ffffff', '#0068a9', '#0e9384'], dark: false },
      { id: 'palette-aurora', name: 'الشفق', colors: ['#0a0620', '#24165a', '#b18cff', '#3cf2c8'], dark: true },
      { id: 'palette-pearl', name: 'اللؤلؤ', colors: ['#f7f1ed', '#fffaf7', '#b4536b', '#c9965f'], dark: false },
      { id: 'palette-nebula', name: 'السديم', colors: ['#120a1e', '#241634', '#d77bff', '#ff8fa8'], dark: true },
      { id: 'palette-olive', name: 'الزيتون', colors: ['#06110d', '#16241c', '#9ccc65', '#e2b866'], dark: true },
      { id: 'palette-silver', name: 'الفضة', colors: ['#d8dfe7', '#f6f8fb', '#0b9be0', '#7b8ea6'], dark: false },
      { id: 'palette-sunset', name: 'الغروب', colors: ['#150c0a', '#2a1711', '#ff8a4c', '#ffd166'], dark: true },
      { id: 'palette-lavender', name: 'الخزامى', colors: ['#f3f0fb', '#ffffff', '#7c5cff', '#e879a8'], dark: false },
      { id: 'palette-ocean', name: 'المحيط', colors: ['#031a1f', '#0b2c33', '#2dd4bf', '#7dd3fc'], dark: true }
    ];
  }

  function updateThemeSelection(themeId) {
    document.querySelectorAll('.sb-swatch-btn, .portal-theme-btn').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.theme === themeId);
      btn.setAttribute('aria-pressed', btn.dataset.theme === themeId ? 'true' : 'false');
    });
  }

  function themePickerMarkup(buttonClass) {
    return getThemeOptions().map((theme) => `
      <button type="button" class="${buttonClass}" data-theme="${theme.id}" onclick="window.applyColorTheme('${theme.id}')" title="${theme.name}" aria-label="${theme.name}" aria-pressed="false">
        <span class="theme-preview-dots" aria-hidden="true"><i style="background:${theme.colors[0]}"></i><i style="background:${theme.colors[2]}"></i><i style="background:${theme.colors[3]}"></i></span>
        <small>${theme.name}</small>
      </button>`).join('');
  }

  function sidebarNavigationMarkup() {
    const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const groups = [
      { title: 'السنوات الدراسية', icon: 'fa-graduation-cap', open: true, links: [
        ['firstYear.html', 'السنة الأولى', 'fa-cubes'], ['secndYear.html', 'السنة الثانية', 'fa-microchip'], ['thirdYear.html', 'السنة الثالثة', 'fa-network-wired'], ['fourthYear.html', 'السنة الرابعة', 'fa-laptop-code'], ['fifthYear.html', 'السنة الخامسة', 'fa-award']
      ] },
      { title: 'متطلبات الجامعة والخطة', icon: 'fa-diagram-project', open: false, links: [
        ['university-requirements.html', 'متطلبات الجامعة', 'fa-building-columns'], ['degree-tracker.html', 'شجرة المتطلبات والخطة', 'fa-diagram-project']
      ] },
      { title: 'الأدوات الأكاديمية', icon: 'fa-screwdriver-wrench', open: false, links: [
        ['search.html', 'البحث الشامل في المواد', 'fa-magnifying-glass'], ['gpa-calculator.html', 'حاسبة المعدل التراكمي', 'fa-calculator'], ['final-calculator.html', 'حاسبة علامة الفاينل', 'fa-bullseye'], ['schedule-builder.html', 'صانع الجدول الأسبوعي', 'fa-calendar-days'], ['study-tools.html', 'أدوات الدراسة والوايت بورد', 'fa-brain'], ['quran-wird.html', 'الورد اليومي', 'fa-book-quran']
      ] }
    ];
    return `<nav class="sidebar-nav" aria-label="التنقل والأدوات الأكاديمية"><a href="index.html" class="sidebar-nav-item sidebar-home-link ${path === 'index.html' ? 'active' : ''}"><i class="fa-solid fa-house"></i><span>الرئيسية</span></a>${groups.map((group) => `
      <details class="sidebar-nav-group" ${group.open ? 'open' : ''}>
        <summary><i class="fa-solid ${group.icon}"></i><span>${group.title}</span><b>${group.links.length}</b></summary>
        <div class="sidebar-links-list">${group.links.map(([href, label, icon]) => `<a href="${href}" class="sidebar-nav-item ${path === href.toLowerCase() ? 'active' : ''}"><i class="fa-solid ${icon}"></i><span>${label}</span></a>`).join('')}</div>
      </details>`).join('')}</nav>`;
  }

  function initGroupedNavigation() {
    const container = document.querySelector('.desktop-subnav .subnav-container');
    if (container && container.dataset.grouped !== 'true') {
    const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const yearLinks = [
      ['firstYear.html', 'السنة الأولى', 'fa-cubes'], ['secndYear.html', 'السنة الثانية', 'fa-microchip'], ['thirdYear.html', 'السنة الثالثة', 'fa-network-wired'], ['fourthYear.html', 'السنة الرابعة', 'fa-laptop-code'], ['fifthYear.html', 'السنة الخامسة', 'fa-award']
    ];
    const toolLinks = [
      ['search.html', 'البحث عن المواد', 'fa-magnifying-glass'], ['gpa-calculator.html', 'حاسبة المعدل', 'fa-calculator'], ['final-calculator.html', 'حاسبة الفاينل', 'fa-bullseye'], ['schedule-builder.html', 'صانع الجدول', 'fa-calendar-days'], ['degree-tracker.html', 'شجرة الخطة', 'fa-diagram-project'], ['study-tools.html', 'أدوات الدراسة', 'fa-brain'], ['quran-wird.html', 'الورد اليومي', 'fa-book-quran'], ['#contact', 'التواصل والدعم', 'fa-headset'],
      ['#', 'المواد المحفوظة', 'fa-star', 'window.openFavoritesModal()'], ['#', 'مؤقت بومودورو', 'fa-stopwatch', 'window.openPomodoroModal()'], ['#', 'تثبيت التطبيق', 'fa-mobile-screen-button', 'window.triggerPwaInstall()'],
      ['https://t.me/+lUyeZmUh7KpjM2Fi', 'قناة التليجرام', 'fa-brands fa-telegram'], ['http://t.me/iug_computer_Enfuneering_bot', 'بوت الملفات', 'fa-robot']
    ];
    const menu = (label, icon, links, active) => `<details class="nav-menu-group ${active ? 'is-current' : ''}"><summary class="subnav-link"><i class="fa-solid ${icon}"></i><span>${label}</span><i class="fa-solid fa-chevron-down nav-menu-chevron"></i></summary><div class="nav-menu-popover">${links.map(([href, text, ico, action]) => action ? `<button type="button" onclick="${action}"><i class="fa-solid ${ico}"></i><span>${text}</span></button>` : `<a href="${href}" ${href.startsWith('https://') || href.startsWith('http://') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="${path === href.toLowerCase() ? 'active' : ''}"><i class="fa-solid ${ico}"></i><span>${text}</span></a>`).join('')}</div></details>`;
    container.innerHTML = `<a href="index.html" class="subnav-link ${path === 'index.html' ? 'active' : ''}"><i class="fa-solid fa-house"></i><span>الرئيسية</span></a>
      ${menu('كل السنوات', 'fa-graduation-cap', yearLinks, yearLinks.some(([href]) => href.toLowerCase() === path))}
      <a href="university-requirements.html" class="subnav-link ${path === 'university-requirements.html' ? 'active' : ''}"><i class="fa-solid fa-building-columns"></i><span>متطلبات الجامعة</span></a>
      ${menu('الأدوات الأكاديمية', 'fa-screwdriver-wrench', toolLinks, toolLinks.some(([href]) => href.toLowerCase() === path))}`;
    container.dataset.grouped = 'true';
    container.querySelectorAll('.nav-menu-group').forEach((group) => group.addEventListener('toggle', () => {
      if (group.open) container.querySelectorAll('.nav-menu-group').forEach((other) => { if (other !== group) other.open = false; });
    }));
    if (container.dataset.dismissBound !== 'true') {
      document.addEventListener('click', (event) => {
        if (!container.contains(event.target)) container.querySelectorAll('.nav-menu-group').forEach((group) => { group.open = false; });
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') container.querySelectorAll('.nav-menu-group').forEach((group) => { group.open = false; });
      });
      container.dataset.dismissBound = 'true';
    }
    }
    const sidebarNav = document.querySelector('#globalSidebar .sidebar-nav');
    if (sidebarNav) sidebarNav.outerHTML = sidebarNavigationMarkup();
    const palette = document.querySelector('#globalSidebar .sb-swatches-grid');
    if (palette) palette.innerHTML = themePickerMarkup('sb-swatch-btn');
    updateThemeSelection(safeGetStorage('ui-theme') || 'palette-dark');
  }

  function updateThemeToggleIcons(isDark) {
    const btns = document.querySelectorAll('.theme-toggle-btn i');
    btns.forEach((icon) => {
      icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    });
    document.querySelectorAll('.portal-mode-button span').forEach((label) => {
      label.textContent = isDark ? 'الوضع النهاري' : 'الوضع الليلي';
    });
  }

  window.applyColorTheme = function (themeId) {
    const themes = getThemeOptions();
    const selected = themes.find((theme) => theme.id === themeId) || themes[0];
    Array.from(document.body.classList).filter((name) => name.startsWith('theme-') || name.startsWith('palette-')).forEach((name) => document.body.classList.remove(name));
    document.body.classList.add(selected.id);
    document.body.classList.toggle('dark-mode', selected.dark);
    safeSetStorage('ui-theme', selected.id);
    safeSetStorage('themeMode', selected.dark ? 'dark' : 'light');
    updateThemeToggleIcons(selected.dark);
    updateThemeSelection(selected.id);
  };

  // ==========================================
  // 2. SIDEBAR DRAWER CONTROLLER
  // ==========================================
  window.openSidebar = function () {
    const trigger = document.querySelector('.sidebar-trigger-btn');
    let sidebar = document.getElementById('globalSidebar');
    let backdrop = document.getElementById('sidebarBackdrop');
    if (!sidebar) {
      injectGlobalSidebar();
      sidebar = document.getElementById('globalSidebar');
      backdrop = document.getElementById('sidebarBackdrop');
    }
    initGroupedNavigation();
    if (sidebar) {
      sidebar.classList.add('sidebar-open');
      sidebar.querySelector('.sidebar-close-btn')?.focus();
    }
    if (backdrop) backdrop.style.display = 'block';
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
  };

  window.toggleMenu = window.openSidebar;

  window.closeSidebar = function () {
    const sidebar = document.getElementById('globalSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar) sidebar.classList.remove('sidebar-open');
    if (backdrop) backdrop.style.display = 'none';
    const trigger = document.querySelector('.sidebar-trigger-btn');
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus();
    }
  };

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && document.getElementById('globalSidebar')?.classList.contains('sidebar-open')) {
      window.closeSidebar();
    }
  });

  function injectGlobalSidebar() {
    if (document.getElementById('globalSidebar')) return;

    const div = document.createElement('div');
    div.innerHTML = `
      <div id="sidebarBackdrop" class="sidebar-backdrop" style="display:none;" onclick="window.closeSidebar()"></div>
      <aside id="globalSidebar" class="collapsible-sidebar" dir="rtl">
    <div class="sidebar-inner">
      <div class="sidebar-header">
        <div style="display:flex; align-items:center; gap:0.65rem;">
          <img src="engineering-logo.png" alt="شعار كلية الهندسة" class="brand-emblem-img brand-emblem-sm" width="32" height="32" />
          <div>
            <span style="font-family:var(--font-mono); font-size:0.68rem; letter-spacing:-.035em; font-weight:900; color:var(--text-main); display:block;">COMPUTER ENGINEERING</span>
            <span style="font-size:0.7rem; color:var(--text-subtle);">IUG القائمة الأكاديمية الشاملة</span>
          </div>
        </div>
        <button type="button" class="sidebar-close-btn" onclick="window.closeSidebar()" aria-label="إغلاق">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="sb-pwa-card" onclick="window.triggerPwaInstall()">
        <div class="sb-pwa-icon">
          <i class="fa-solid fa-mobile-screen-button"></i>
        </div>
        <div class="sb-pwa-text">
          <strong>تثبيت التطبيق على هاتفك 📲</strong>
          <span>وصول فوري للمساقات بدون إنترنت</span>
        </div>
      </div>

      ${sidebarNavigationMarkup()}

      <div class="sidebar-theme-section">
        <div class="sb-theme-head">
          <span class="sidebar-section-label">تخصيص لون السمة</span>
          <button type="button" class="sb-theme-reset" onclick="window.applyColorTheme('')">الافتراضي</button>
        </div>
        <div class="sb-swatches-grid">${themePickerMarkup('sb-swatch-btn')}</div>
      </div>

      <div class="sidebar-footer">
        <span class="sidebar-section-label">قنوات ومجتمع القسم</span>
        <div class="sb-channels-grid">
          <a href="https://t.me/+lUyeZmUh7KpjM2Fi" target="_blank" rel="noopener noreferrer" class="sb-channel-btn tg" title="قناة التليجرام الرسمية">
            <i class="fa-brands fa-telegram"></i> <span>قناة التليجرام</span>
          </a>
          <a href="http://t.me/iug_computer_Enfuneering_bot" target="_blank" rel="noopener noreferrer" class="sb-channel-btn bot" title="بوت الملفات والبرامج">
            <i class="fa-solid fa-robot"></i> <span>بوت الملفات</span>
          </a>
        </div>

        <span class="sidebar-section-label" style="margin-top:0.65rem;">التواصل المباشر والدعم</span>
        <div class="sb-contact-grid">
          <a href="https://wa.me/972595346617" target="_blank" rel="noopener noreferrer" class="sb-contact-btn wa" title="واتساب">
            <i class="fa-brands fa-whatsapp"></i> <span dir="ltr">+972 59-534-6617</span>
          </a>
          <a href="mailto:mnmaassddll@gmail.com" class="sb-contact-btn email" title="راسلني عبر الإيميل">
            <i class="fa-solid fa-envelope"></i> <span>راسلني عبر الإيميل</span>
          </a>
        </div>
      </div>
    </div>
  </aside>
    `;
    document.body.appendChild(div);
  }

  function initHeaderAyah() {
    const navbar = document.querySelector('.navbar-container');
    if (!navbar) return;

    let strip = navbar.querySelector('.header-ayah-strip');
    if (!strip) {
      strip = document.createElement('div');
      strip.className = 'header-ayah-strip';
      strip.setAttribute('role', 'group');
      strip.setAttribute('aria-label', 'آية قرآنية متغيرة');
      strip.innerHTML = `
        <span class="header-ayah-ornament" aria-hidden="true">۞</span>
        <div class="header-ayah-copy">
          <p class="header-ayah-text quran-scripture" data-language-ignore>وَقُل رَّبِّ زِدْنِي عِلْمًا</p>
          <span class="header-ayah-reference quran-reference" data-language-ignore>سورة طه · الآية ١١٤</span>
        </div>
        <span class="header-ayah-ornament" aria-hidden="true">۞</span>`;
      const actions = navbar.querySelector('.navbar-actions');
      if (actions) actions.before(strip);
      else navbar.appendChild(strip);
    }

    if (strip.dataset.rotatorReady === 'true') return;
    strip.dataset.rotatorReady = 'true';
    const verses = [
      ['وَقُل رَّبِّ زِدْنِي عِلْمًا', 'سورة طه · الآية ١١٤'],
      ['إِنَّ مَعَ الْعُسْرِ يُسْرًا', 'سورة الشرح · الآية ٦'],
      ['فَإِذَا فَرَغْتَ فَانصَبْ', 'سورة الشرح · الآية ٧'],
      ['وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ', 'سورة النجم · الآية ٣٩'],
      ['إِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ', 'سورة التوبة · الآية ١٢٠']
    ];
    const text = strip.querySelector('.header-ayah-text');
    const reference = strip.querySelector('.header-ayah-reference');
    if (!text || !reference) return;
    let index = 0;
    window.setInterval(() => {
      index = (index + 1) % verses.length;
      text.classList.add('is-changing');
      window.setTimeout(() => {
        text.textContent = verses[index][0];
        reference.textContent = verses[index][1];
        text.classList.remove('is-changing');
      }, 180);
    }, 3000);
  }

  // ==========================================
  // 3. FAVORITES / BOOKMARKS SYSTEM
  // ==========================================
  window.getFavorites = function () {
    try {
      const favs = localStorage.getItem('ce_favorites');
      return favs ? JSON.parse(favs) : [];
    } catch (e) {
      return [];
    }
  };

  window.toggleFavorite = function (subjectName) {
    let favs = window.getFavorites();
    const exists = favs.includes(subjectName);
    if (exists) {
      favs = favs.filter((s) => s !== subjectName);
    } else {
      favs.push(subjectName);
    }
    localStorage.setItem('ce_favorites', JSON.stringify(favs));
    updateFavoritesUI();
  };

  function updateFavoritesUI() {
    const favs = window.getFavorites();
    // Update navbar badges
    document.querySelectorAll('.fav-count-badge').forEach((el) => {
      el.textContent = favs.length;
      el.style.display = favs.length > 0 ? 'inline-block' : 'none';
    });

    // Update star icons on cards
    document.querySelectorAll('.subject-tool-btn.star-btn').forEach((btn) => {
      const subject = btn.dataset.subject;
      if (subject) {
        const isFav = favs.includes(subject);
        btn.classList.toggle('is-fav', isFav);
        const icon = btn.querySelector('i');
        if (icon) {
          icon.className = isFav ? 'fa-solid fa-star' : 'fa-regular fa-star';
        }
      }
    });
  }

  function getFavoritesResourceHref(href, year) {
    const validYearPages = ['firstYear', 'secndYear', 'thirdYear', 'fourthYear', 'fifthYear'];
    if (!href || !validYearPages.includes(year)) return href || '#';

    try {
      const destination = new URL(href, window.location.href);
      if (destination.origin !== window.location.origin || !/\.html$/i.test(destination.pathname)) return href;
      destination.searchParams.set('returnTo', `${year}.html`);
      return destination.href;
    } catch (e) {
      return href;
    }
  }

  function initSubpageBackLink() {
    const backLink = document.querySelector('.subpage-back-nav');
    if (!backLink) return;

    const returnTo = new URLSearchParams(window.location.search).get('returnTo');
    const validYearPages = ['firstYear.html', 'secndYear.html', 'thirdYear.html', 'fourthYear.html', 'fifthYear.html'];
    if (!returnTo || !validYearPages.includes(returnTo)) return;

    try {
      const destination = new URL(returnTo, window.location.href);
      if (destination.origin !== window.location.origin) return;
      backLink.href = destination.href;
      backLink.removeAttribute('onclick');
    } catch (e) {}
  }

  function injectFavoritesModal() {
    if (document.getElementById('favoritesModal')) return;
    const div = document.createElement('div');
    div.innerHTML = `
      <div id="favoritesModal" class="ce-modal-backdrop" style="display:none;" onclick="window.closeFavoritesModal()">
        <div class="ce-modal-card animate-fade-in" onclick="event.stopPropagation()">
          <div class="ce-modal-header">
            <h3 class="ce-modal-title"><i class="fa-solid fa-star" style="color:var(--accent-amber);"></i> المواد المحفوظة في المفضلة</h3>
            <button type="button" class="sidebar-close-btn" onclick="window.closeFavoritesModal()"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div id="favoritesModalList" class="ce-modal-body"></div>
        </div>
      </div>
    `;
    const el = div.firstElementChild;
    if (el) document.body.appendChild(el);
  }

  window.openFavoritesModal = function () {
    let modal = document.getElementById('favoritesModal');
    let listEl = document.getElementById('favoritesModalList');
    if (!modal || !listEl) {
      injectFavoritesModal();
      modal = document.getElementById('favoritesModal');
      listEl = document.getElementById('favoritesModalList');
    }
    if (!modal || !listEl) return;
    const favs = window.getFavorites();

    if (favs.length === 0) {
      listEl.innerHTML = `
        <div style="text-align:center; padding: 2rem 1rem; color: var(--text-muted);">
          <i class="fa-regular fa-star" style="font-size: 2.5rem; color: var(--accent-amber); margin-bottom: 0.75rem;"></i>
          <p style="font-weight: 700;">لا توجد مواد محفوظة في المفضلة بعد.</p>
          <p style="font-size: 0.85rem; color: var(--text-subtle);">اضغط على أيقونة النجمة ⭐ بجانب أي مادة لحفظها والوصول السريع إليها هنا.</p>
        </div>
      `;
    } else {
      const allSubs = (window.CE_DATA && window.CE_DATA.allSubjects) || [];
      const linksData = (window.CE_DATA && window.CE_DATA.subjectLinks) || {};

      listEl.innerHTML = favs
        .map((name) => {
          const subInfo = allSubs.find((s) => s.name === name) || {};
          const links = linksData[name] || {};
          const linkKeys = Object.keys(links);

          return `
            <div style="background: var(--bg-surface-subtle); border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 1rem; margin-bottom: 0.75rem;">
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 0.5rem;">
                <strong style="font-size: 1rem; color: var(--text-main);">${name}</strong>
                <button type="button" onclick="window.toggleFavorite('${name}'); window.openFavoritesModal();" style="background:none; border:none; color:#EF4444; cursor:pointer; font-size:0.8rem; font-weight:700;">
                  <i class="fa-solid fa-trash-can"></i> إزالة
                </button>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap: 0.4rem;">
                ${
                  linkKeys.length > 0
                    ? linkKeys
                        .map((k) => {
                          const href = getFavoritesResourceHref(links[k], subInfo.year);
                          return `<a href="${href}" target="_blank" rel="noopener noreferrer" style="font-size:0.775rem; font-weight:700; padding: 0.25rem 0.55rem; background:var(--bg-surface); border:1px solid var(--border-default); border-radius:var(--radius-sm); color:var(--text-main); text-decoration:none;">${k}</a>`;
                        })
                        .join('')
                    : '<span style="font-size:0.8rem; color:var(--text-subtle);">لا تتوفر روابط مباشرة</span>'
                }
              </div>
            </div>
          `;
        })
        .join('');
    }

    modal.style.display = 'flex';
  };

  window.closeFavoritesModal = function () {
    const modal = document.getElementById('favoritesModal');
    if (modal) modal.style.display = 'none';
  };

  // ==========================================
  // 4. STUDY PROGRESS CHECKLIST SYSTEM
  // ==========================================
  const CHECKLIST_ITEMS = [
    { key: 'book', label: 'الكتاب وحلول الأسئلة' },
    { key: 'lectures', label: 'المحاضرات والشروحات' },
    { key: 'slides', label: 'السلايدات والملخصات' },
    { key: 'problems', label: 'المناقشات وحل التمارين' },
    { key: 'exams', label: 'الكويزات والامتحانات السابقة' },
    { key: 'lab', label: 'المختبر والتجارب العملية' },
  ];

  window.getChecklist = function (subjectName) {
    try {
      const data = localStorage.getItem('ce_study_checklist');
      const all = data ? JSON.parse(data) : {};
      return all[subjectName] || {};
    } catch (e) {
      return {};
    }
  };

  window.toggleChecklistItem = function (subjectName, key) {
    try {
      const data = localStorage.getItem('ce_study_checklist');
      const all = data ? JSON.parse(data) : {};
      const current = all[subjectName] || {};
      current[key] = !current[key];
      all[subjectName] = current;
      localStorage.setItem('ce_study_checklist', JSON.stringify(all));
      window.renderChecklistModalContent(subjectName);
    } catch (e) {}
  };

  window.openChecklistModal = function (subjectName) {
    const modal = document.getElementById('checklistModal');
    if (!modal) return;
    modal.dataset.currentSubject = subjectName;
    window.renderChecklistModalContent(subjectName);
    modal.style.display = 'flex';
  };

  window.renderChecklistModalContent = function (subjectName) {
    const titleEl = document.getElementById('checklistSubjectTitle');
    const bodyEl = document.getElementById('checklistModalBody');
    if (titleEl) titleEl.textContent = subjectName;
    if (!bodyEl) return;

    const checked = window.getChecklist(subjectName);
    const completedCount = CHECKLIST_ITEMS.filter((item) => checked[item.key]).length;
    const percent = Math.round((completedCount / CHECKLIST_ITEMS.length) * 100);

    bodyEl.innerHTML = `
      <div style="margin-bottom: 1.25rem;">
        <div style="display:flex; justify-content:space-between; font-size:0.85rem; font-weight:800; margin-bottom:0.4rem;">
          <span>نسبة إنجاز دراسة المساق:</span>
          <span style="color: var(--accent-emerald);">${percent}% (${completedCount}/${CHECKLIST_ITEMS.length})</span>
        </div>
        <div style="width:100%; height:8px; background:var(--bg-surface-subtle); border-radius:var(--radius-full); overflow:hidden;">
          <div style="width:${percent}%; height:100%; background:linear-gradient(90deg, var(--accent-emerald), var(--accent-teal)); border-radius:var(--radius-full); transition:width 0.3s ease;"></div>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap: 0.6rem;">
        ${CHECKLIST_ITEMS.map((item) => {
          const isDone = !!checked[item.key];
          return `
            <label style="display:flex; align-items:center; gap:0.75rem; padding: 0.75rem 1rem; background:var(--bg-surface-subtle); border:1px solid var(--border-default); border-radius:var(--radius-md); cursor:pointer; font-weight:700; font-size:0.9rem;">
              <input type="checkbox" ${isDone ? 'checked' : ''} onchange="window.toggleChecklistItem('${subjectName}', '${item.key}')" style="width:18px; height:18px; accent-color:var(--accent-emerald); cursor:pointer;" />
              <span style="${isDone ? 'text-decoration: line-through; color: var(--text-subtle);' : 'color: var(--text-main);'}">${item.label}</span>
            </label>
          `;
        }).join('')}
      </div>
    `;
  };

  window.closeChecklistModal = function () {
    const modal = document.getElementById('checklistModal');
    if (modal) modal.style.display = 'none';
  };

  // ==========================================
  // 5. POMODORO FOCUS TIMER WIDGET
  // ==========================================
  let pomoTimer = null;
  let pomoTimeLeft = 25 * 60;
  let pomoIsRunning = false;
  let pomoMode = 'focus'; // 'focus' (25m) | 'short' (5m) | 'long' (15m)

  function playSynthChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3); // A5
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    } catch (e) {}
  }

  function formatPomoTime(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  window.setPomoMode = function (mode) {
    pomoMode = mode;
    pomoIsRunning = false;
    clearInterval(pomoTimer);
    if (mode === 'focus') pomoTimeLeft = 25 * 60;
    else if (mode === 'short') pomoTimeLeft = 5 * 60;
    else if (mode === 'long') pomoTimeLeft = 15 * 60;
    updatePomoUI();
  };

  window.togglePomoTimer = function () {
    pomoIsRunning = !pomoIsRunning;
    if (pomoIsRunning) {
      pomoTimer = setInterval(() => {
        if (pomoTimeLeft > 0) {
          pomoTimeLeft--;
          updatePomoUI();
        } else {
          clearInterval(pomoTimer);
          pomoIsRunning = false;
          playSynthChime();
          alert(pomoMode === 'focus' ? '🎉 انتهت جلسة التركيز! حان وقت استراحة قصيرة.' : '⏰ انتهت الاستراحة! استعد للعودة للتركيز.');
          updatePomoUI();
        }
      }, 1000);
    } else {
      clearInterval(pomoTimer);
    }
    updatePomoUI();
  };

  window.resetPomoTimer = function () {
    window.setPomoMode(pomoMode);
  };

  function updatePomoUI() {
    const str = formatPomoTime(pomoTimeLeft);
    // Floating Pill
    const pill = document.getElementById('floatingPomoPill');
    const pillTime = document.getElementById('floatingPomoTime');
    if (pillTime) pillTime.textContent = str;

    // Modal
    const modalTime = document.getElementById('pomoModalDisplay');
    const toggleBtn = document.getElementById('pomoToggleBtn');
    if (modalTime) modalTime.textContent = str;
    if (toggleBtn) {
      toggleBtn.innerHTML = pomoIsRunning
        ? '<i class="fa-solid fa-pause"></i> إيقاف مؤقت'
        : '<i class="fa-solid fa-play"></i> بدء المؤقت';
    }

    // Update Mode Buttons in Modal
    document.querySelectorAll('.pomo-mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === pomoMode);
    });
  }

  function injectPomodoroModal() {
    if (document.getElementById('pomodoroModal')) return;
    const div = document.createElement('div');
    div.innerHTML = `
      <div id="pomodoroModal" class="ce-modal-backdrop" style="display:none;" onclick="window.closePomodoroModal()">
        <div class="ce-modal-card animate-fade-in" style="max-width:440px; text-align:center;" onclick="event.stopPropagation()">
          <div class="ce-modal-header">
            <h3 class="ce-modal-title"><i class="fa-solid fa-stopwatch" style="color:var(--accent-teal);"></i> مؤقت التركيز (بومودورو)</h3>
            <button type="button" class="sidebar-close-btn" onclick="window.closePomodoroModal()"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div class="ce-modal-body" style="padding:2rem 1.5rem;">
            <div style="display:flex; justify-content:center; gap:0.5rem; margin-bottom:1.5rem;">
              <button type="button" class="gpa-tab-btn pomo-mode-btn active" data-mode="focus" onclick="window.setPomoMode('focus')">جلسة تركيز (25 د)</button>
              <button type="button" class="gpa-tab-btn pomo-mode-btn" data-mode="short" onclick="window.setPomoMode('short')">استراحة (5 د)</button>
              <button type="button" class="gpa-tab-btn pomo-mode-btn" data-mode="long" onclick="window.setPomoMode('long')">استراحة (15 د)</button>
            </div>
            <div id="pomoModalDisplay" style="font-family:var(--font-mono); font-size:3.5rem; font-weight:900; color:var(--accent-amber); margin-bottom:1.5rem;">25:00</div>
            <div style="display:flex; justify-content:center; gap:0.75rem;">
              <button type="button" id="pomoToggleBtn" class="gpa-btn-solid" onclick="window.togglePomoTimer()" style="padding:0.75rem 1.75rem; font-size:1rem;">
                <i class="fa-solid fa-play"></i> بدء المؤقت
              </button>
              <button type="button" class="gpa-btn-outline" onclick="window.resetPomoTimer()" style="padding:0.75rem 1.25rem;">
                <i class="fa-solid fa-rotate-right"></i> إعادة ضبط
              </button>
            </div>
          </div>
        </div>
      </div>
      <div id="floatingPomoPill" class="floating-pomodoro-pill" onclick="window.openPomodoroModal()" title="فتح مؤقت بومودورو">
        <i class="fa-solid fa-stopwatch" style="color:var(--accent-amber);"></i>
        <span id="floatingPomoTime" class="pomo-time-display">25:00</span>
      </div>
    `;
    while (div.firstChild) {
      document.body.appendChild(div.firstChild);
    }
  }

  window.openPomodoroModal = function () {
    let modal = document.getElementById('pomodoroModal');
    if (!modal) {
      injectPomodoroModal();
      modal = document.getElementById('pomodoroModal');
    }
    if (modal) {
      modal.style.display = 'flex';
      updatePomoUI();
    }
  };

  window.closePomodoroModal = function () {
    const modal = document.getElementById('pomodoroModal');
    if (modal) modal.style.display = 'none';
  };

  // ==========================================
  // 6. LIVE HEADER SEARCH
  // ==========================================
  function normalizeSearchQuery(str) {
    if (!str) return '';
    return str
      .toLowerCase()
      .replace(/[\u064B-\u065F]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\s\-_–—,.:/\\()]+/g, '');
  }

  function initHeaderSearch() {
    const input = document.getElementById('globalSearchInput');
    const dropdown = document.getElementById('headerSearchResults');
    if (!input || !dropdown) return;

    function doSearch() {
      const rawQ = input.value.trim();
      const normQ = normalizeSearchQuery(rawQ);
      const lowerQ = rawQ.toLowerCase();

      if (!rawQ) {
        dropdown.style.display = 'none';
        dropdown.innerHTML = '';
        return;
      }

      const allSubs = (window.CE_DATA && window.CE_DATA.allSubjects) || (window.allSubjects) || [];
      const linksData = (window.CE_DATA && window.CE_DATA.subjectLinks) || (window.subjectLinks) || {};

      const matches = allSubs.filter((s) => {
        const normName = normalizeSearchQuery(s.name);
        const normCode = normalizeSearchQuery(s.code);
        const normAlt = normalizeSearchQuery(s.altName);
        const normCat = normalizeSearchQuery(s.category);

        return (
          normName.includes(normQ) ||
          normCode.includes(normQ) ||
          normAlt.includes(normQ) ||
          normCat.includes(normQ) ||
          (s.name && s.name.toLowerCase().includes(lowerQ)) ||
          (s.code && s.code.toLowerCase().includes(lowerQ)) ||
          (s.altName && s.altName.toLowerCase().includes(lowerQ))
        );
      }).slice(0, 6);

      if (matches.length === 0) {
        dropdown.innerHTML = `
          <div class="search-dropdown-empty">
            <i class="fa-solid fa-magnifying-glass" style="font-size:1.4rem; color:var(--text-subtle); margin-bottom:0.4rem; display:block;"></i>
            <span>لا توجد نتائج مطابقة لـ "<strong>${rawQ}</strong>"</span>
            <a href="search.html?q=${encodeURIComponent(rawQ)}" class="search-dropdown-all-btn" style="margin-top:0.6rem;">
              الانتقال إلى صفحة البحث الشامل <i class="fa-solid fa-arrow-left"></i>
            </a>
          </div>
        `;
      } else {
        const itemsHtml = matches
          .map((s) => {
            const links = linksData[s.name] || {};
            const linkKeys = Object.keys(links).slice(0, 3);
            const isLab = s.isLab || (window.CE_DATA && window.CE_DATA.isLabCourse(s.name));
            const isUnivReq = s.category === 'متطلب جامعة' || (s.category && s.category.includes('جامعة'));
            const targetUrl = isUnivReq ? 'university-requirements.html' : `${s.year}.html#${encodeURIComponent(s.name)}`;
            const subMeta = isUnivReq ? 'متطلب جامعة عام' : `${s.yearTitleAr || ''} • ${s.semesterTitleAr || ''}`;

            return `
              <div class="search-dropdown-item">
                <a href="${targetUrl}" class="search-dropdown-main-link" target="_self">
                  <div style="flex:1;">
                    <div style="display:flex; align-items:center; gap:0.4rem; margin-bottom:0.2rem; flex-wrap:wrap;">
                      ${s.code ? `<span class="search-dd-code">${s.code}</span>` : ''}
                      ${s.category ? `<span class="search-dd-cat">${s.category}</span>` : ''}
                      ${isLab ? `<span class="search-dd-lab">مختبر</span>` : ''}
                    </div>
                    <strong class="search-dd-title">${s.name}</strong>
                    <span class="search-dd-meta">${subMeta}</span>
                  </div>
                  <i class="fa-solid fa-chevron-left search-dd-arrow"></i>
                </a>
                ${
                  linkKeys.length > 0
                    ? `
                  <div class="search-dd-quick-links">
                    ${linkKeys
                      .map((k) => {
                        const url = links[k];
                        const isExt = url.startsWith('http://') || url.startsWith('https://') || url.startsWith('//');
                        const targetAttr = isExt ? 'target="_blank" rel="noopener noreferrer"' : 'target="_self"';
                        return `<a href="${url}" ${targetAttr} class="search-dd-pill">${k}</a>`;
                      })
                      .join('')}
                  </div>
                `
                    : ''
                }
              </div>
            `;
          })
          .join('');

        dropdown.innerHTML = `
          <div class="search-dropdown-header">
            <span>النتائج والمقترحات السريعة (${matches.length})</span>
            <span style="font-size:0.75rem; color:var(--text-subtle);">اضغط Enter للبحث الشامل</span>
          </div>
          <div class="search-dropdown-list">${itemsHtml}</div>
          <a href="search.html?q=${encodeURIComponent(rawQ)}" class="search-dropdown-all-btn">
            <span>عرض كافة النتائج في صفحة البحث الشامل 🔍</span>
            <i class="fa-solid fa-arrow-left"></i>
          </a>
        `;
      }

      dropdown.style.display = 'block';
    }

    input.addEventListener('input', doSearch);
    input.addEventListener('focus', doSearch);

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (e && e.target && !input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.style.display = 'none';
      }
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        const val = input.value.trim();
        if (val) {
          window.location.href = `search.html?q=${encodeURIComponent(val)}`;
        }
      } else if (e.key === 'Escape') {
        dropdown.style.display = 'none';
      }
    });
  }

  window.initHeaderSearch = initHeaderSearch;

  // ==========================================
  // 7. SEMESTER & SUBJECT ACCORDION TOGGLERS
  // ==========================================
  window.toggleSemesterAccordion = function (semId) {
    const block = document.getElementById(semId);
    if (!block) return;
    block.classList.toggle('is-collapsed');
  };

  window.toggleSubjectAccordion = function (cardId) {
    const card = document.getElementById(cardId);
    if (!card) return;
    card.classList.toggle('is-open');
  };

  // ==========================================
  // 8. DOM READY INITIALIZER & MOTION OBSERVER
  // ==========================================
  function initScrollObserver() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealElements.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -20px 0px'
    });

    revealElements.forEach(el => {
      observer.observe(el);
    });
  }

  // Interactive 3D Cursor Parallax & Gyro Tilt
  function init3DParallaxTilt() {
    const tiltElements = document.querySelectorAll('.tool-suite-card, .subject-card');

    tiltElements.forEach((card) => {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xPct = (x / rect.width) - 0.5;
        const yPct = (y / rect.height) - 0.5;

        const rotX = -yPct * 12;
        const rotY = xPct * 12;

        card.style.transform = `perspective(850px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-3px) scale3d(1.015, 1.015, 1.015)`;

        // Shift floating HUD badges for layered depth
        const badges = card.querySelectorAll('.floating-hud-badge');
        badges.forEach((b) => {
          b.style.transform = `translate3d(${xPct * 18}px, ${yPct * 18}px, 20px)`;
        });
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
        card.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
        const badges = card.querySelectorAll('.floating-hud-badge');
        badges.forEach((b) => {
          b.style.transform = '';
          b.style.transition = 'transform 0.45s ease';
        });
        setTimeout(() => {
          card.style.transition = '';
          badges.forEach(b => b.style.transition = '');
        }, 450);
      });
    });
  }

  // 3-Image Interactive Holographic Showcase Gallery Switcher
  window.switchShowcaseGallery = function (tabIndex) {
    const imgEl = document.getElementById('showcaseMainImg');
    const badgeTop = document.getElementById('showcaseHudTop');
    const badgeBottom = document.getElementById('showcaseHudBottom');
    const buttons = document.querySelectorAll('.showcase-tab-btn');

    if (!imgEl) return;

    buttons.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === tabIndex);
    });

    imgEl.style.opacity = '0.3';
    imgEl.style.transform = 'scale(0.96)';

    setTimeout(() => {
      if (tabIndex === 0) {
        imgEl.src = 'iug-engineering.png';
        imgEl.alt = 'مبنى كلية الهندسة بالجامعة الإسلامية بغزة';
        if (badgeTop) badgeTop.innerHTML = '<i class="fa-solid fa-microchip" style="color:#00D2FF;"></i> <span>Faculty of Engineering • IUG</span>';
        if (badgeBottom) badgeBottom.innerHTML = '<i class="fa-solid fa-bolt" style="color:#FFB800;"></i> <span>AI & Embedded Systems Lab</span>';
      } else if (tabIndex === 1) {
        imgEl.src = 'iug-main-building.jpg';
        imgEl.alt = 'المبنى الرئيسي للجامعة الإسلامية بغزة';
        if (badgeTop) badgeTop.innerHTML = '<i class="fa-solid fa-building-columns" style="color:#00FF9D;"></i> <span>Islamic University of Gaza</span>';
        if (badgeBottom) badgeBottom.innerHTML = '<i class="fa-solid fa-gauge-high" style="color:#FF1E56;"></i> <span>Hardware & FPGA Track</span>';
      } else if (tabIndex === 2) {
        imgEl.src = 'iug-gate.jpg';
        imgEl.alt = 'البوابة الرئيسية للجامعة الإسلامية بغزة';
        if (badgeTop) badgeTop.innerHTML = '<i class="fa-solid fa-compass-drafting" style="color:#FFB800;"></i> <span>Computer Engineering • CE</span>';
        if (badgeBottom) badgeBottom.innerHTML = '<i class="fa-solid fa-shield-halved" style="color:#00D2FF;"></i> <span>Architecture & Systems</span>';
      }

      imgEl.style.opacity = '1';
      imgEl.style.transform = 'scale(1)';
    }, 200);
  };

  // ==========================================
  // KINETIC MATRIX WORD MORPH & 3D FANNED DECK PHYSICS
  // ==========================================
  function initKineticWordMorph() {
    const el = document.getElementById('ceKineticWord');
    if (!el || el.dataset.kineticReady === 'true') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.dataset.kineticReady = 'true';

    const glyphsAr = 'أبجدهوزحطيكلمنسعفصقرشتثخذضظغ01';
    const glyphsEn = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ01#%';
    let index = 0;

    function scrambleTo(targetWord, isEn) {
      const pool = isEn ? glyphsEn : glyphsAr;
      const len = targetWord.length;
      const totalSteps = 10;
      let step = 0;
      el.classList.add('is-scrambling');

      const timer = window.setInterval(() => {
        step++;
        const resolvedCount = Math.floor((step / totalSteps) * len);
        let output = '';
        for (let i = 0; i < len; i++) {
          if (targetWord[i] === ' ') {
            output += ' ';
          } else if (i < resolvedCount || step >= totalSteps) {
            output += targetWord[i];
          } else {
            output += pool[Math.floor(Math.random() * pool.length)];
          }
        }
        el.textContent = output;
        if (step >= totalSteps) {
          window.clearInterval(timer);
          el.textContent = targetWord;
          el.classList.remove('is-scrambling');
        }
      }, 36);
    }

    window.setInterval(() => {
      const isEn = document.documentElement.classList.contains('site-language-en');
      const raw = isEn ? el.dataset.wordsEn : el.dataset.wordsAr;
      if (!raw) return;
      const words = raw.split('|').map((w) => w.trim()).filter(Boolean);
      if (words.length < 2) return;
      index = (index + 1) % words.length;
      scrambleTo(words[index], isEn);
    }, 2800);
  }

  function initFannedCardDeck() {
    const deck = document.getElementById('ceFannedDeck');
    if (!deck) return;
    const cards = Array.from(deck.querySelectorAll('.ce-fan-card'));
    if (!cards.length) return;

    function triggerDealAnimation() {
      deck.classList.add('is-aperture-open');
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          deck.classList.remove('is-dealing');
        }, 70);
      });
    }

    if (document.documentElement.classList.contains('ce-entry-pending')) {
      window.addEventListener('ce-splash-finished', triggerDealAnimation, { once: true });
      window.setTimeout(triggerDealAnimation, 3000);
    } else {
      triggerDealAnimation();
    }

    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        cards.forEach((c) => c.classList.remove('is-focused'));
        card.classList.add('is-focused');
      });
      card.addEventListener('focus', () => {
        cards.forEach((c) => c.classList.remove('is-focused'));
        card.classList.add('is-focused');
      });
    });

    deck.addEventListener('mouseleave', () => {
      cards.forEach((c, idx) => c.classList.toggle('is-focused', idx === 2));
      deck.style.setProperty('--tilt-x', '0deg');
      deck.style.setProperty('--tilt-y', '0deg');
    });

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

    if (!isCoarse && !reducedMotion) {
      deck.addEventListener('mousemove', (e) => {
        const rect = deck.getBoundingClientRect();
        const xp = (e.clientX - rect.left) / rect.width - 0.5;
        const yp = (e.clientY - rect.top) / rect.height - 0.5;
        deck.style.setProperty('--tilt-x', `${(-yp * 6).toFixed(2)}deg`);
        deck.style.setProperty('--tilt-y', `${(xp * 8).toFixed(2)}deg`);
      });

      window.addEventListener('scroll', () => {
        const ratio = Math.min(1.5, Math.max(0, window.scrollY / 420));
        deck.style.setProperty('--scroll-spread', ratio.toFixed(3));
      }, { passive: true });
    }
  }

  function initCursorSpotlightsAndProgress() {
    const nav = document.querySelector('.unified-navbar');
    if (nav && !nav.querySelector('.ce-scroll-progress')) {
      const bar = document.createElement('span');
      bar.className = 'ce-scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      nav.appendChild(bar);
      const updateBar = () => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
        bar.style.transform = `scaleX(${pct.toFixed(4)})`;
      };
      window.addEventListener('scroll', updateBar, { passive: true });
      updateBar();
    }

    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest?.('a.subject-card, .tool-suite-card, .domain-interactive-card, .community-card-item, .req-card, .search-result-card, .tracker-course-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, { passive: true });
  }

  function initBackToTop() {
    let btn = document.getElementById('backToTopBtn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'backToTopBtn';
      btn.type = 'button';
      btn.className = 'floating-back-to-top';
      btn.setAttribute('aria-label', 'العودة لأعلى الصفحة');
      btn.setAttribute('title', 'العودة لأعلى الصفحة ⬆️');
      btn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
      document.body.appendChild(btn);
    }

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', function () {
      if (window.scrollY > 350) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active');
      }
    }, { passive: true });
  }

  // ==========================================
  // DEGREE STUDY PLAN MANAGER (5-Year & 4-Year)
  // ==========================================
  const PLAN_STORAGE_KEY = 'ce_study_plan';

  function getStudyPlan() {
    const saved = safeGetStorage(PLAN_STORAGE_KEY);
    return saved === '4year' ? '4year' : '5year';
  }

  function applyStudyPlan(plan) {
    const is4Year = plan === '4year';
    safeSetStorage(PLAN_STORAGE_KEY, is4Year ? '4year' : '5year');

    document.body.classList.toggle('plan-4year-active', is4Year);
    document.body.classList.toggle('plan-5year-active', !is4Year);

    document.querySelectorAll('.degree-plan-switcher [data-plan], .sb-plan-btn[data-plan]').forEach(function (btn) {
      const btnPlan = btn.getAttribute('data-plan');
      const active = (btnPlan === '4year' && is4Year) || (btnPlan === '5year' && !is4Year);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    window.dispatchEvent(new CustomEvent('ce-plan-changed', { detail: { plan: is4Year ? '4year' : '5year' } }));
  }

  window.switchDegreePlan = function (plan) {
    applyStudyPlan(plan);
  };

  window.getStudyPlan = getStudyPlan;

  function initStudyPlan() {
    applyStudyPlan(getStudyPlan());
  }

  function initAllApp() {
    initStudyPlan();
    initHeaderAyah();
    initSubpageBackLink();
    initTheme();
    initGroupedNavigation();
    initHeaderSearch();
    updateFavoritesUI();
    updatePomoUI();
    initScrollObserver();
    init3DParallaxTilt();
    initKineticWordMorph();
    initFannedCardDeck();
    initCursorSpotlightsAndProgress();
    initBackToTop();

    // Keep already-open pages on the same palette and study plan when it changes in another tab.
    window.addEventListener('storage', function (event) {
      if (event.key === 'ui-theme') window.applyColorTheme(event.newValue || 'palette-dark');
      if (event.key === PLAN_STORAGE_KEY) applyStudyPlan(event.newValue || '5year');
    });

    // Sticky Navbar Scroll Listener
    window.addEventListener('scroll', function () {
      const nav = document.querySelector('.unified-navbar');
      if (nav) {
        nav.classList.toggle('is-scrolled', window.scrollY > 20);
      }
    }, { passive: true });

    // Enforce same-tab navigation for internal links
    document.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('http://') && !href.startsWith('https://') && !href.startsWith('//') && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
        link.target = '_self';
        link.removeAttribute('rel');
      }
    });

    // Auto-inject sidebar for sub-pages if not present
    if (!document.getElementById('globalSidebar')) {
      injectGlobalSidebar();
      initGroupedNavigation();
    }
  }

    // ==========================================
  // 9. PWA & OFFLINE SERVICE WORKER
  // ==========================================
  if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('service-worker.js').catch(function (err) {
        console.warn('SW registration:', err);
      });
    });
  }

  let deferredPwaPrompt = null;

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPwaPrompt = e;
    showPwaInstallToast();
  });

  window.addEventListener('appinstalled', function () {
    deferredPwaPrompt = null;
    window.dismissPwaToast();
    window.closePwaInstallModal();
    showToastNotification('🎉 تم تثبيت تطبيق هندسة الحاسوب بنجاح!');
  });

  function getClientEnvironment() {
    const ua = navigator.userAgent || navigator.vendor || window.opera || '';
    const isTelegram = /Telegram/i.test(ua);
    const isWhatsApp = /WhatsApp/i.test(ua);
    const isMessenger = /FBAN|FBAV|Messenger/i.test(ua);
    const isInstagram = /Instagram/i.test(ua);
    const isFacebook = /FB_IAB|FB4A|FBIOS/i.test(ua);
    const isInApp = isTelegram || isWhatsApp || isMessenger || isInstagram || isFacebook || /Line|MicroMessenger|Snapchat|Bytedance|TikTok/i.test(ua);
    const isIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    const isAndroid = /Android/i.test(ua);
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const isSafari = isIos || (/Safari/i.test(ua) && !/Chrome|CriOS|FxiOS|EdgiOS/i.test(ua));
    
    let appSource = '';
    if (isTelegram) appSource = 'تطبيق تليجرام (Telegram)';
    else if (isWhatsApp) appSource = 'تطبيق واتساب (WhatsApp)';
    else if (isMessenger) appSource = 'تطبيق مسنجر (Messenger)';
    else if (isInstagram) appSource = 'تطبيق انستغرام (Instagram)';
    else if (isFacebook) appSource = 'تطبيق فيسبوك (Facebook)';
    else if (isInApp) appSource = 'المتصفح الداخلي للتطبيق';

    return { ua, isInApp, appSource, isIos, isAndroid, isStandalone, isSafari, isTelegram };
  }

  window.triggerPwaInstall = function () {
    const env = getClientEnvironment();

    if (env.isStandalone) {
      showToastNotification('✨ التطبيق مثبت بالفعل ويعمل بأعلى سرعة وبدون إنترنت!');
      return;
    }

    if (deferredPwaPrompt) {
      deferredPwaPrompt.prompt();
      deferredPwaPrompt.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted') {
          window.dismissPwaToast();
          window.closePwaInstallModal();
          showToastNotification('🎉 جاري تثبيت التطبيق...');
        }
        deferredPwaPrompt = null;
      });
      return;
    }

    // Otherwise open the rich interactive guide modal
    window.openPwaInstallModal();
  };

  window.openPwaInstallModal = function () {
    const env = getClientEnvironment();
    let modal = document.getElementById('pwaInstallModal');
    if (modal) modal.remove();

    let guideHtml = '';

    if (env.isInApp) {
      guideHtml = `
        <div class="pwa-env-badge inapp-badge">
          <i class="fa-solid fa-circle-exclamation"></i>
          <span>أنت تتصفح الآن من داخل ${env.appSource}</span>
        </div>
        <p class="pwa-modal-intro">المتصفحات الداخلية للتطبيقات تمنع التثبيت المباشر. لتنزيل التطبيق بأيقونته الرسمية على هاتفك، اتبع الخطوات البسيطة التالية:</p>
        <div class="pwa-steps-container">
          <div class="pwa-step-card">
            <div class="pwa-step-num">1</div>
            <div class="pwa-step-text">
              <strong>اضغط على أيقونة الخيارات</strong>
              <span>انقر على النقاط الثلاث (⋮) أو (⋯) أعلى أو أسفل شاشة التطبيق.</span>
            </div>
          </div>
          <div class="pwa-step-card">
            <div class="pwa-step-num">2</div>
            <div class="pwa-step-text">
              <strong>اختر "فتح في المتصفح"</strong>
              <span>اختر <b>Open in Chrome</b> للأندرويد أو <b>Open in Safari</b> للآيفون.</span>
            </div>
          </div>
          <div class="pwa-step-card">
            <div class="pwa-step-num">3</div>
            <div class="pwa-step-text">
              <strong>تثبيت فوري</strong>
              <span>عند فتح الصفحة في متصفحك الأساسي، اضغط على <b>"تثبيت التطبيق"</b> وسيظهر على شاشة هاتفك فوراً!</span>
            </div>
          </div>
        </div>
        <div class="pwa-modal-actions-grid">
          <button type="button" class="pwa-btn-primary" onclick="window.copySiteUrl()">
            <i class="fa-solid fa-copy"></i> نسخ رابط المنصة
          </button>
          ${env.isAndroid ? `
          <a href="intent://${window.location.host}${window.location.pathname}#Intent;scheme=https;package=com.android.chrome;end;" class="pwa-btn-chrome" target="_blank">
            <i class="fa-brands fa-chrome"></i> فتح في Chrome فوراً
          </a>
          ` : ''}
        </div>
      `;
    } else if (env.isIos) {
      guideHtml = `
        <div class="pwa-env-badge ios-badge">
          <i class="fa-brands fa-apple"></i>
          <span>تثبيت التطبيق على آيفون و iPad (iOS)</span>
        </div>
        <p class="pwa-modal-intro">يمكنك تثبيت منصة هندسة الحاسوب كتطبيق أصلي سريع على شاشتك الرئيسية عبر خطوات بسيطة:</p>
        <div class="pwa-steps-container">
          <div class="pwa-step-card">
            <div class="pwa-step-num">1</div>
            <div class="pwa-step-text">
              <strong>اضغط على زر المشاركة</strong>
              <span>انقر على زر المشاركة (Share <i class="fa-solid fa-arrow-up-from-bracket" style="color:#0EA5E9;"></i>) في شريط Safari بالأسفل.</span>
            </div>
          </div>
          <div class="pwa-step-card">
            <div class="pwa-step-num">2</div>
            <div class="pwa-step-text">
              <strong>اختر "إضافة إلى الصفحة الرئيسية"</strong>
              <span>مرر لأسفل القائمة واضغط على <b>Add to Home Screen ➕</b>.</span>
            </div>
          </div>
          <div class="pwa-step-card">
            <div class="pwa-step-num">3</div>
            <div class="pwa-step-text">
              <strong>اضغط "إضافة" (Add)</strong>
              <span>انقر على <b>إضافة</b> في الزاوية العلوية، وستظهر أيقونة التطبيق الذهبية الفخمة على جهازك!</span>
            </div>
          </div>
        </div>
        <div class="pwa-modal-actions-grid">
          <button type="button" class="pwa-btn-primary" onclick="window.copySiteUrl()">
            <i class="fa-solid fa-copy"></i> نسخ الرابط
          </button>
          <button type="button" class="pwa-btn-secondary" onclick="window.closePwaInstallModal()">
            فهمت ذلك ✓
          </button>
        </div>
      `;
    } else if (env.isAndroid) {
      guideHtml = `
        <div class="pwa-env-badge android-badge">
          <i class="fa-brands fa-android"></i>
          <span>تثبيت التطبيق على نظام أندرويد</span>
        </div>
        <p class="pwa-modal-intro">لتثبيت التطبيق واستخدامه بدون إنترنت وبكامل سرعته:</p>
        <div class="pwa-steps-container">
          <div class="pwa-step-card">
            <div class="pwa-step-num">1</div>
            <div class="pwa-step-text">
              <strong>قائمة المتصفح</strong>
              <span>اضغط على النقاط الثلاث (⋮) أعلى يمين متصفح Chrome أو متصفحك الحالي.</span>
            </div>
          </div>
          <div class="pwa-step-card">
            <div class="pwa-step-num">2</div>
            <div class="pwa-step-text">
              <strong>تثبيت التطبيق أو إضافة للشاشة</strong>
              <span>اختر <b>"تثبيت التطبيق" (Install app)</b> أو <b>"إضافة إلى الشاشة الرئيسية"</b>.</span>
            </div>
          </div>
          <div class="pwa-step-card">
            <div class="pwa-step-num">3</div>
            <div class="pwa-step-text">
              <strong>تأكيد التثبيت</strong>
              <span>اضغط "تثبيت"، وسيظهر التطبيق بين تطبيقات هاتفك بأيقونته الرسمية فوراً!</span>
            </div>
          </div>
        </div>
        <div class="pwa-modal-actions-grid">
          <button type="button" class="pwa-btn-primary" onclick="window.copySiteUrl()">
            <i class="fa-solid fa-copy"></i> نسخ الرابط
          </button>
          <button type="button" class="pwa-btn-secondary" onclick="window.closePwaInstallModal()">
            إغلاق
          </button>
        </div>
      `;
    } else {
      guideHtml = `
        <div class="pwa-env-badge desktop-badge">
          <i class="fa-solid fa-laptop"></i>
          <span>تثبيت التطبيق على الكمبيوتر واللابتوب</span>
        </div>
        <p class="pwa-modal-intro">يمكنك تنزيل الموقع كتطبيق ديسكتوب خفيف وسريع على Windows / Mac:</p>
        <div class="pwa-steps-container">
          <div class="pwa-step-card">
            <div class="pwa-step-num">1</div>
            <div class="pwa-step-text">
              <strong>أيقونة التثبيت في شريط العنوان</strong>
              <span>انقر على أيقونة التنزيل <i class="fa-solid fa-circle-down" style="color:var(--accent-amber);"></i> الموجودة في شريط عنوان المتصفح (URL bar) بالأعلى.</span>
            </div>
          </div>
          <div class="pwa-step-card">
            <div class="pwa-step-num">2</div>
            <div class="pwa-step-text">
              <strong>أو من قائمة المتصفح</strong>
              <span>اضغط على قائمة المتصفح (⋮) واختر <b>"تثبيت تطبيق هندسة الحاسوب"</b> (Install App).</span>
            </div>
          </div>
          <div class="pwa-step-card">
            <div class="pwa-step-num">3</div>
            <div class="pwa-step-text">
              <strong>تشغيل فوري</strong>
              <span>ستحصل على اختصار فخم على سطح المكتب مع دعم العمل بدون إنترنت!</span>
            </div>
          </div>
        </div>
        <div class="pwa-modal-actions-grid">
          <button type="button" class="pwa-btn-primary" onclick="window.copySiteUrl()">
            <i class="fa-solid fa-copy"></i> نسخ الرابط
          </button>
          <button type="button" class="pwa-btn-secondary" onclick="window.closePwaInstallModal()">
            إغلاق
          </button>
        </div>
      `;
    }

    modal = document.createElement('div');
    modal.id = 'pwaInstallModal';
    modal.className = 'pwa-install-modal-overlay animate-fade-in';
    modal.innerHTML = `
      <div class="pwa-install-modal-container" role="dialog" aria-modal="true" dir="rtl">
        <button type="button" class="pwa-modal-close-btn" onclick="window.closePwaInstallModal()" aria-label="إغلاق">
          <i class="fa-solid fa-xmark"></i>
        </button>
        
        <div class="pwa-modal-header">
          <div class="pwa-app-badge-box">
            <img src="icon-192.png" alt="شعار هندسة الحاسوب" class="pwa-app-icon-img" />
            <div class="pwa-app-badge-glow"></div>
          </div>
          <h2 class="pwa-modal-title">تطبيق هندسة الحاسوب — IUG</h2>
          <p class="pwa-modal-subtitle">المنصة الأكاديمية الرسمية الشاملة لمهندسي الحاسوب</p>
        </div>

        <div class="pwa-perks-row">
          <div class="pwa-perk-item"><i class="fa-solid fa-bolt" style="color:#F59E0B;"></i> بدون إنترنت</div>
          <div class="pwa-perk-item"><i class="fa-solid fa-gauge-high" style="color:#0EA5E9;"></i> سرعة فائقة</div>
          <div class="pwa-perk-item"><i class="fa-solid fa-mobile-screen" style="color:#10B981;"></i> خفيف ومجاني</div>
        </div>

        <div class="pwa-modal-body">
          ${guideHtml}
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    modal.addEventListener('click', function (e) {
      if (e.target === modal) window.closePwaInstallModal();
    });
  };

  window.closePwaInstallModal = function () {
    const modal = document.getElementById('pwaInstallModal');
    if (modal) {
      modal.classList.add('animate-fade-out');
      setTimeout(function () {
        if (modal) modal.remove();
        document.body.style.overflow = '';
      }, 200);
    }
  };

  window.copySiteUrl = function () {
    const url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToastNotification('📋 تم نسخ رابط الموقع بنجاح! الصقه في Chrome أو Safari.');
      }).catch(function () {
        fallbackCopy(url);
      });
    } else {
      fallbackCopy(url);
    }
  };

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToastNotification('📋 تم نسخ رابط الموقع بنجاح!');
    } catch (e) {
      prompt('انسخ الرابط التالي:', text);
    }
    ta.remove();
  }

  function showToastNotification(msg) {
    let toast = document.getElementById('globalFeedbackToast');
    if (toast) toast.remove();
    toast = document.createElement('div');
    toast.id = 'globalFeedbackToast';
    toast.className = 'global-feedback-toast animate-fade-in';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${msg}</span>`;
    document.body.appendChild(toast);
    setTimeout(function () {
      if (toast) toast.remove();
    }, 3800);
  }

  function showPwaInstallToast() {
    try {
      if (sessionStorage.getItem('pwa_toast_dismissed')) return;
    } catch (e) {}
    if (document.getElementById('pwaInstallBanner')) return;

    const banner = document.createElement('div');
    banner.id = 'pwaInstallBanner';
    banner.className = 'pwa-install-banner animate-fade-in';
    banner.innerHTML = `
      <div class="pwa-banner-header">
        <img src="icon-192.png" alt="App Icon" class="pwa-banner-icon" />
        <div>
          <div class="pwa-banner-title">تطبيق هندسة الحاسوب IUG</div>
          <div class="pwa-banner-desc">ثبّت الموقع كتطبيق للوصول السريع بدون إنترنت 📲</div>
        </div>
      </div>
      <div class="pwa-banner-actions">
        <button type="button" class="pwa-banner-install-btn" onclick="window.triggerPwaInstall()">
          <i class="fa-solid fa-download"></i> تثبيت الآن
        </button>
        <button type="button" class="pwa-banner-close-btn" onclick="window.dismissPwaToast()">
          لاحقاً
        </button>
      </div>
    `;
    document.body.appendChild(banner);
  }

  window.dismissPwaToast = function () {
    const b = document.getElementById('pwaInstallBanner');
    if (b) b.remove();
    try {
      sessionStorage.setItem('pwa_toast_dismissed', 'true');
    } catch (e) {}
  };



  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllApp);
  } else {
    initAllApp();
  }
})();
