/* Redesign v2 — motion & interaction layer (runs alongside main.js) */
(function () {
  'use strict';
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* intro after splash */
  function afterSplash(cb) {
    if (!root.classList.contains('ce-entry-pending')) return requestAnimationFrame(() => requestAnimationFrame(cb));
    const mo = new MutationObserver(() => { if (!root.classList.contains('ce-entry-pending')) { mo.disconnect(); setTimeout(cb, 120); } });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  }
  afterSplash(() => document.body.classList.add('is-ready'));

  /* counters */
  function countUp(el) {
    const to = parseFloat(el.dataset.count); const dec = +(el.dataset.dec || 0);
    if (reduce || isNaN(to) || el.dataset.done) return; el.dataset.done = '1';
    const t0 = performance.now(), dur = 1700;
    (function f(t) { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = (to * e).toFixed(dec); if (p < 1) requestAnimationFrame(f); })(t0);
  }

  /* reveal */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-revealed'); $$('[data-count]', e.target).forEach(countUp); io.unobserve(e.target);
  }), { threshold: 0.18, rootMargin: '0px 0px -40px 0px' }) : null;
  $$('.rv').forEach((el) => { const sib = Array.from(el.parentElement.children).filter((c) => c.classList.contains('rv')); el.style.setProperty('--i', String(Math.min(sib.indexOf(el), 5))); io ? io.observe(el) : el.classList.add('is-revealed'); });
  afterSplash(() => setTimeout(() => $$('.sx-shot [data-count]').forEach(countUp), 700));

  /* header: scrolled state + hide on scroll down */
  const header = $('#sxHeader'); let lastY = 0;
  /* product shot tilt + stacking cards — one rAF loop on scroll */
  const shot = $('#sxShot');
  const cards = $$('.sx-card');
  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 10);
      header.classList.toggle('is-hidden', y > lastY && y > 500 && !document.querySelector('.sidebar-open'));
      lastY = y;
    }
    if (shot && !reduce) {
      const r = shot.getBoundingClientRect(); const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
      shot.style.setProperty('--tilt', (1 - p).toFixed(3));
    }
    if (!reduce) cards.forEach((c, i) => {
      const next = cards[i + 1]; if (!next || next.offsetParent === null) { c.style.setProperty('--sc', 1); return; }
      const top = parseFloat(getComputedStyle(c).top);
      const d = next.getBoundingClientRect().top - top;
      const h = c.offsetHeight;
      const p = Math.min(1, Math.max(0, 1 - d / h));
      c.style.setProperty('--sc', (1 - p * 0.06).toFixed(4));
      c.style.filter = p > 0.02 ? `brightness(${(1 - p * 0.35).toFixed(3)})` : '';
    });
  }
  let ticking = false;
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, { passive: true });
  window.addEventListener('resize', onScroll); onScroll();

  /* nav hover pill */
  const nav = $('.sx-nav'), pill = $('.sx-nav__pill');
  if (nav && pill) {
    $$('a', nav).forEach((a) => a.addEventListener('mouseenter', () => {
      pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft - 4}px)`; pill.style.left = '4px'; pill.style.opacity = '1';
    }));
    nav.addEventListener('mouseleave', () => { pill.style.opacity = '0'; });
  }

  /* spotlight on tools */
  if (fine) $$('.sx-tool').forEach((el) => el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect(); el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));

  /* data-driven bits */
  const data = (window.CE_DATA && window.CE_DATA.allSubjects) || window.allSubjects || [];
  const coded = data.filter((s) => s.code && s.name && !/جامعة/.test(s.category || ''));

  // year cards: sample courses
  $$('.sx-card[data-year]').forEach((card) => {
    const ul = $('.sx-card__list', card); if (!ul) return;
    const list = coded.filter((s) => s.year === card.dataset.year && !s.isLab).slice(0, 4);
    ul.innerHTML = list.map((s) => `<li><b>${s.code.replace(/\s+/g, ' ')}</b>${s.name}</li>`).join('');
  });

  // product shot rows from real data
  const rows = $('#sxShotList');
  if (rows && coded.length > 8) {
    const tags = ['سلايدات · امتحانات', 'محاضرات · كتاب', 'سلايدات · لاب', 'فيديوهات · امتحانات'];
    const pick = ['thirdYear', 'fourthYear', 'secndYear', 'fifthYear'].map((y) => coded.find((s) => s.year === y && !s.isLab)).filter(Boolean);
    rows.innerHTML = pick.map((s, i) => `<div class="sx-row" style="animation-delay:${0.9 + i * 0.12}s"><span class="c">${s.code}</span><span class="n">${s.name}</span><span class="t">${tags[i % 4]}</span></div>`).join('');
  }

  // marquee
  const mq = $('#sxMarq');
  if (mq) {
    const items = coded.length ? coded.filter((_, i) => i % 3 === 0).slice(0, 24) : null;
    const html = items ? items.map((s) => `<span><b>${s.code}</b>${s.name}</span>`).join('') : mq.innerHTML;
    mq.innerHTML = html + html;
  }

  // typewriter placeholder for search
  const type = $('#sxType'); const input = $('#globalSearchInput');
  if (type && input) {
    input.setAttribute('placeholder', ' ');
    const words = ['ابحث عن مادة… Data Structures', 'ECOM 2401', 'شبكات الحاسوب', 'Operating Systems', 'امتحانات سابقة', 'Digital Design'];
    if (reduce) type.textContent = words[0];
    else {
      let w = 0, c = 0, del = false;
      (function tick() {
        const word = words[w];
        c += del ? -1 : 1; type.textContent = word.slice(0, c);
        let wait = del ? 35 : 75;
        if (!del && c === word.length) { del = true; wait = 1600; }
        else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 350; }
        setTimeout(tick, wait);
      })();
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== input && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
  }

  // domains tabs (auto-advance)
  const dom = $('#sxDom');
  if (dom) {
    const tabs = $$('[role="tab"]', dom), figs = $$('.sx-dom__stage figure', dom);
    let cur = 0, timer = null; const DUR = 6000;
    dom.style.setProperty('--dur', DUR + 'ms');
    const show = (i) => {
      cur = i; tabs.forEach((t, k) => { t.classList.toggle('is-on', k === i); t.setAttribute('aria-selected', k === i); });
      figs.forEach((f, k) => f.classList.toggle('is-on', k === i));
      const bar = $('.sx-dom__p', tabs[i]); if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
      clearTimeout(timer); if (!reduce) timer = setTimeout(() => show((cur + 1) % tabs.length), DUR);
    };
    tabs.forEach((t, k) => t.addEventListener('click', () => show(k)));
    dom.addEventListener('mouseenter', () => { dom.classList.add('is-paused'); clearTimeout(timer); });
    dom.addEventListener('mouseleave', () => { dom.classList.remove('is-paused'); show(cur); });
    const dIO = new IntersectionObserver((es) => { if (es[0].isIntersecting) { show(cur); dIO.disconnect(); } }, { threshold: 0.3 });
    dIO.observe(dom);
  }

  // ayah rotator
  const verses = [['وَقُل رَّبِّ زِدْنِي عِلْمًا', 'طه · ١١٤'], ['إِنَّ مَعَ الْعُسْرِ يُسْرًا', 'الشرح · ٦'], ['فَإِذَا فَرَغْتَ فَانصَبْ', 'الشرح · ٧'], ['وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ', 'النجم · ٣٩'], ['إِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ', 'التوبة · ١٢٠']];
  const ay = $('#sxAyah'), ar = $('#sxAyahRef');
  if (ay && ar && !reduce) { let v = 0; setInterval(() => { v = (v + 1) % verses.length; ay.classList.add('is-out'); setTimeout(() => { ay.textContent = verses[v][0]; ar.textContent = verses[v][1]; ay.classList.remove('is-out'); }, 420); }, 5200); }

  // hero network canvas
  const cv = $('#sxNet');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d'); let W, H, pts = [], mouse = { x: -1e3, y: -1e3 }, run = true;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = () => { W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); const n = Math.round(Math.min(70, W * H / 18000)); pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 })); };
    size(); window.addEventListener('resize', size);
    cv.parentElement.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    new IntersectionObserver((es) => { run = es[0].isIntersecting; if (run) requestAnimationFrame(draw); }).observe(cv);
    function draw() {
      if (!run) return;
      const col = getComputedStyle(document.body).getPropertyValue('--p').trim() || '#6d8bff';
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) { const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 130) { ctx.globalAlpha = (1 - d / 130) * .35; ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 170) { ctx.globalAlpha = (1 - md / 170) * .7; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.globalAlpha = .7; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1; requestAnimationFrame(draw);
    }
  }

  // campus photo cycler (4 real IUG campus photos)
  const campusTile = $('#pxCampusTile');
  if (campusTile) {
    const slides = $$('.px-campus-slide', campusTile);
    const dots = $$('.px-campus-dots button', campusTile);
    const label = $('#pxCampusLabel', campusTile);
    if (slides.length > 1) {
      let idx = 0, cTimer = null;
      const goSlide = (n) => {
        idx = (n + slides.length) % slides.length;
        slides.forEach((s, k) => s.classList.toggle('is-on', k === idx));
        dots.forEach((d, k) => d.classList.toggle('is-on', k === idx));
        if (label && slides[idx].dataset.label) label.textContent = slides[idx].dataset.label;
      };
      dots.forEach((d, k) => d.addEventListener('click', () => { goSlide(k); clearInterval(cTimer); cTimer = setInterval(() => goSlide(idx + 1), 4500); }));
      if (!reduce) cTimer = setInterval(() => goSlide(idx + 1), 4500);
    }
  }

  // favourites badge hide at 0 handled by main.js (display none). tab bar active
  const tabs = $$('.sx-tabbar a');
  if (tabs.length && 'IntersectionObserver' in window) {
    const map = { years: '#years', tools: '#tools' };
    const sIO = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const h = map[e.target.id] || 'index.html'; tabs.forEach((t) => t.classList.toggle('is-active', t.getAttribute('href') === h)); }), { rootMargin: '-45% 0px -50% 0px' });
    ['platform-home-hero', 'years', 'tools', 'domains'].forEach((id) => { const el = document.getElementById(id); if (el) sIO.observe(el); });
  }
  const yr = document.getElementById('currentYear'); if (yr) yr.textContent = String(new Date().getFullYear());
})();
