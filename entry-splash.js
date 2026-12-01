/* Cinematic Orbital Engineering Entry Splash inspired by elwafa-hospital.vercel.app */
(function () {
  'use strict';

  const root = document.documentElement;
  const splash = document.getElementById('ceEntrySplash');
  if (!splash || !root.classList.contains('ce-entry-pending')) {
    splash?.remove();
    return;
  }

  try { sessionStorage.setItem('ce-entry-splash-shown', 'true'); } catch (_) {}
  root.setAttribute('aria-busy', 'true');
  splash.setAttribute('aria-hidden', 'false');

  // Upgrade splash markup dynamically so all 144 pages share the new orbital engineering splash
  splash.innerHTML = `
    <div class="ce-splash-backdrop" aria-hidden="true"></div>
    <div class="ce-splash-grid" aria-hidden="true"></div>
    <div class="ce-splash-stage" dir="rtl">
      <div class="ce-splash-radar-col" aria-hidden="true">
        <div class="ce-orbit-rig">
          <div class="ce-orbit-ticks"></div>
          <div class="ce-orbit-dashed"></div>
          <svg class="ce-orbit-arc-svg" viewBox="0 0 260 260">
            <circle class="ce-orbit-track" cx="130" cy="130" r="114"></circle>
            <circle class="ce-orbit-fill" cx="130" cy="130" r="114"></circle>
          </svg>
          <div class="ce-orbit-nodes">
            <span class="ce-orbit-node" data-at="8" style="--angle:-90deg"><i class="fa-solid fa-microchip"></i></span>
            <span class="ce-orbit-node" data-at="24" style="--angle:-30deg"><i class="fa-solid fa-code"></i></span>
            <span class="ce-orbit-node" data-at="42" style="--angle:30deg"><i class="fa-solid fa-network-wired"></i></span>
            <span class="ce-orbit-node" data-at="60" style="--angle:90deg"><i class="fa-solid fa-brain"></i></span>
            <span class="ce-orbit-node" data-at="76" style="--angle:150deg"><i class="fa-solid fa-shield-halved"></i></span>
            <span class="ce-orbit-node" data-at="90" style="--angle:210deg"><i class="fa-solid fa-graduation-cap"></i></span>
          </div>
          <div class="ce-orbit-core">
            <img src="engineering-logo.png" alt="شعار كلية الهندسة — الجامعة الإسلامية بغزة" class="ce-orbit-logo" />
          </div>
        </div>
      </div>

      <div class="ce-splash-info-col">
        <div class="ce-splash-brand-head">
          <span class="ce-splash-kicker"><i class="fa-solid fa-compass-drafting"></i> الجامعة الإسلامية بغزة · كلية الهندسة</span>
          <h1 class="ce-splash-title">هندسة الحاسوب</h1>
          <p class="ce-splash-subtitle">المنصة الأكاديمية الشاملة لمساقات ومختبرات وأدوات القسم</p>
        </div>

        <div class="ce-splash-telemetry">
          <div class="ce-telemetry-head">
            <span class="ce-telemetry-label"><span class="ce-telemetry-dot"></span> تهيئة المنصة</span>
            <span class="ce-entry-percent" dir="ltr">0%</span>
          </div>

          <ul class="ce-telemetry-steps">
            <li class="ce-t-step" data-start="0" data-done="24">
              <span class="ce-t-icon"><i class="fa-solid fa-circle-notch"></i></span>
              <span class="ce-t-text">تهيئة البوابة الأكاديمية</span>
              <span class="ce-t-tag" dir="ltr">INIT</span>
            </li>
            <li class="ce-t-step" data-start="24" data-done="52">
              <span class="ce-t-icon"><i class="fa-solid fa-circle-notch"></i></span>
              <span class="ce-t-text">ربط المساقات والمحاضرات</span>
              <span class="ce-t-tag" dir="ltr">SYNC</span>
            </li>
            <li class="ce-t-step" data-start="52" data-done="78">
              <span class="ce-t-icon"><i class="fa-solid fa-circle-notch"></i></span>
              <span class="ce-t-text">تشغيل الحاسبات وأدوات الخطة</span>
              <span class="ce-t-tag" dir="ltr">TOOLS</span>
            </li>
            <li class="ce-t-step" data-start="78" data-done="96">
              <span class="ce-t-icon"><i class="fa-solid fa-circle-notch"></i></span>
              <span class="ce-t-text">تجهيز مساحة العمل</span>
              <span class="ce-t-tag" dir="ltr">READY</span>
            </li>
          </ul>

          <div class="ce-entry-progress" role="progressbar" aria-label="تجهيز المنصة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <span class="ce-entry-progress-fill"></span>
          </div>
        </div>
      </div>
    </div>

    <div class="ce-entry-pulse" aria-hidden="true">
      <svg viewBox="0 0 1200 56" preserveAspectRatio="none">
        <path class="ce-pulse-base" d="M0 28h240l36-1 26-16 24 34 22-18 32 1h180l34-1 24-18 24 36 22-18 34 1h200l34-1 22-14 20 30 22-16 32 1h174" />
        <path class="ce-pulse-beam" d="M0 28h240l36-1 26-16 24 34 22-18 32 1h180l34-1 24-18 24 36 22-18 34 1h200l34-1 22-14 20 30 22-16 32 1h174" />
      </svg>
    </div>

    <div class="ce-splash-foot" dir="rtl">
      <span>كلية الهندسة · الجامعة الإسلامية بغزة</span>
      <span class="ce-foot-sep">•</span>
      <span dir="ltr">COMPUTER ENGINEERING IUG</span>
      <button type="button" class="ce-splash-skip" aria-label="دخول سريع">دخول مباشر <i class="fa-solid fa-arrow-left"></i></button>
    </div>
  `;

  const progress = splash.querySelector('.ce-entry-progress');
  const fill = splash.querySelector('.ce-entry-progress-fill');
  const percent = splash.querySelector('.ce-entry-percent');
  const orbitFill = splash.querySelector('.ce-orbit-fill');
  const nodes = Array.from(splash.querySelectorAll('.ce-orbit-node'));
  const steps = Array.from(splash.querySelectorAll('.ce-t-step'));
  const skipBtn = splash.querySelector('.ce-splash-skip');

  const circumference = 2 * Math.PI * 114;
  if (orbitFill) {
    orbitFill.style.strokeDasharray = String(circumference);
    orbitFill.style.strokeDashoffset = String(circumference);
  }

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const duration = reducedMotion ? 700 : 2300;
  const start = performance.now();
  let finished = false;
  let rafId = 0;

  function renderValue(value) {
    if (fill) fill.style.width = `${value}%`;
    if (percent) percent.textContent = `${value}%`;
    if (progress) progress.setAttribute('aria-valuenow', String(value));
    if (orbitFill) {
      orbitFill.style.strokeDashoffset = String(circumference * (1 - value / 100));
    }

    nodes.forEach((node) => {
      const at = Number(node.dataset.at || 0);
      node.classList.toggle('is-lit', value >= at);
    });

    steps.forEach((step) => {
      const s = Number(step.dataset.start || 0);
      const d = Number(step.dataset.done || 100);
      const isDone = value >= d;
      const isActive = !isDone && value >= s;
      step.classList.toggle('is-done', isDone);
      step.classList.toggle('is-active', isActive);
      const icon = step.querySelector('.ce-t-icon i');
      const tag = step.querySelector('.ce-t-tag');
      if (icon) {
        icon.className = isDone ? 'fa-solid fa-check' : 'fa-solid fa-circle-notch';
      }
      if (tag && isDone) {
        tag.textContent = 'OK';
      }
    });
  }

  function finish(immediate) {
    if (finished) return;
    finished = true;
    if (rafId) window.cancelAnimationFrame(rafId);
    renderValue(100);
    window.setTimeout(() => {
      splash.classList.add('is-leaving');
      splash.setAttribute('aria-hidden', 'true');
      root.classList.remove('ce-entry-pending');
      root.removeAttribute('aria-busy');
      window.dispatchEvent(new CustomEvent('ce-splash-finished'));
      window.setTimeout(() => splash.remove(), 520);
    }, immediate ? 40 : (reducedMotion ? 90 : 240));
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', () => finish(true));
  }
  document.addEventListener('keydown', function onKey(e) {
    if (e.key === 'Escape' && !finished) {
      document.removeEventListener('keydown', onKey);
      finish(true);
    }
  });

  function tick(now) {
    if (finished) return;
    const ratio = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - ratio, 2.2);
    const value = Math.round(eased * 100);
    renderValue(value);
    if (ratio >= 1) {
      finish(false);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  rafId = window.requestAnimationFrame(tick);
  window.setTimeout(() => finish(false), 5500);
})();
