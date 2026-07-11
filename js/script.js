(() => {
  'use strict';

  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     THEME TOGGLE (dark default, persisted in localStorage)
  --------------------------------------------------------- */
  const themeToggle = document.getElementById('themeToggle');
  const THEME_KEY = 'kh-portfolio-theme';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
  }

  (function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* storage unavailable */ }
    applyTheme(saved === 'light' || saved === 'dark' ? saved : 'dark');
  })();

  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* storage unavailable */ }
  });

  /* ---------------------------------------------------------
     HERO TERMINAL TYPING EFFECT (bilingual) — declared early so
     applyLang() below can safely call restartTerminal() on load
  --------------------------------------------------------- */
  const terminalOutput = document.getElementById('terminalOutput');
  let terminalToken = 0;
  let currentLang = 'en';

  const buildLines = {
    en: [
      { text: '$ whoami', cls: '' },
      { text: 'kareem-hany · senior full-stack developer', cls: 'tl-amber' },
      { text: '$ status --check', cls: '' },
      { text: '✓ systems operational', cls: 'tl-ok' },
      { text: '✓ open to new opportunities', cls: 'tl-ok' },
    ],
    ar: [
      { text: '$ whoami', cls: '' },
      { text: 'كريم هاني · مطوّر برمجيات متكامل أول', cls: 'tl-amber' },
      { text: '$ status --check', cls: '' },
      { text: '✓ الأنظمة تعمل بكفاءة', cls: 'tl-ok' },
      { text: '✓ متاح لفرص عمل جديدة', cls: 'tl-ok' },
    ],
  };

  function typeLines(lines, container, token) {
    let lineIndex = 0;
    let charIndex = 0;

    function typeChar() {
      if (token !== terminalToken) return;
      if (lineIndex >= lines.length) return;
      const current = lines[lineIndex];
      if (charIndex === 0) {
        const span = document.createElement('div');
        span.className = current.cls;
        span.setAttribute('data-line', lineIndex);
        container.appendChild(span);
      }
      const activeSpan = container.querySelector(`[data-line="${lineIndex}"]`);
      if (charIndex <= current.text.length) {
        activeSpan.textContent = current.text.slice(0, charIndex);
        charIndex++;
        setTimeout(typeChar, current.text.startsWith('$') ? 34 : 16);
      } else {
        lineIndex++;
        charIndex = 0;
        setTimeout(typeChar, 260);
      }
    }
    typeChar();
  }

  function restartTerminal() {
    if (!terminalOutput) return;
    terminalToken++;
    terminalOutput.innerHTML = '';
    const lines = buildLines[currentLang] || buildLines.en;
    if (reducedMotion) {
      lines.forEach((line) => {
        const div = document.createElement('div');
        div.className = line.cls;
        div.textContent = line.text;
        terminalOutput.appendChild(div);
      });
    } else {
      typeLines(lines, terminalOutput, terminalToken);
    }
  }

  /* ---------------------------------------------------------
     LANGUAGE TOGGLE (EN default / AR with RTL layout)
  --------------------------------------------------------- */
  const langToggle = document.getElementById('langToggle');
  const LANG_KEY = 'kh-portfolio-lang';

  const formStatusText = {
    en: 'Message sent. I\u2019ll be in touch soon.',
    ar: 'تم إرسال الرسالة. سأتواصل معك قريبًا.',
  };

  function applyLang(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    root.setAttribute('lang', currentLang);
    root.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-en]').forEach((el) => {
      const value = currentLang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      if (value !== null) el.textContent = value;
    });

    document.querySelectorAll('[data-en-placeholder]').forEach((el) => {
      const value = currentLang === 'ar' ? el.getAttribute('data-ar-placeholder') : el.getAttribute('data-en-placeholder');
      if (value !== null) el.setAttribute('placeholder', value);
    });

    langToggle.textContent = currentLang === 'ar' ? 'EN' : 'AR';
    langToggle.setAttribute('aria-pressed', currentLang === 'ar' ? 'true' : 'false');
    langToggle.setAttribute('aria-label', currentLang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');

    restartTerminal();
  }

  (function initLang() {
    let saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) { /* storage unavailable */ }
    applyLang(saved === 'ar' ? 'ar' : 'en');
  })();

  langToggle.addEventListener('click', () => {
    const next = currentLang === 'ar' ? 'en' : 'ar';
    applyLang(next);
    try { localStorage.setItem(LANG_KEY, next); } catch (e) { /* storage unavailable */ }
  });

  /* ---------------------------------------------------------
     MOBILE NAV
  --------------------------------------------------------- */
  const navBurger = document.getElementById('navBurger');
  const siteNav = document.getElementById('siteNav');

  navBurger.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    navBurger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      navBurger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------------
     SCROLL-TRIGGERED FADE-INS
  --------------------------------------------------------- */
  const fadeEls = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    fadeEls.forEach((el) => observer.observe(el));
  } else {
    fadeEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------------------------------------------------------
     UPTIME COUNTER (decorative)
  --------------------------------------------------------- */
  const uptimeEl = document.getElementById('uptimeCounter');
  if (uptimeEl) {
    let seconds = 0;
    function pad(n) { return String(n).padStart(2, '0'); }
    function tick() {
      seconds++;
      const h = pad(Math.floor(seconds / 3600));
      const m = pad(Math.floor((seconds % 3600) / 60));
      const s = pad(seconds % 60);
      uptimeEl.textContent = `${h}:${m}:${s}`;
    }
    setInterval(tick, 1000);
  }

  /* ---------------------------------------------------------
     CONTACT FORM (no backend — front-end only)
  --------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formStatus.textContent = formStatusText[currentLang] || formStatusText.en;
      contactForm.reset();
      setTimeout(() => { formStatus.textContent = ''; }, 5000);
    });
  }

  /* ---------------------------------------------------------
     FOOTER YEAR
  --------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     INTRO SPLASH
  --------------------------------------------------------- */
  const introSplash = document.getElementById('introSplash');
  const introName = document.getElementById('introName');
  const introBarFill = document.getElementById('introBarFill');

  function hideIntro() {
    if (!introSplash) return;
    introSplash.classList.add('intro-hidden');
    document.body.style.overflow = '';
    setTimeout(() => { introSplash.style.display = 'none'; }, 650);
  }

  function runIntro() {
    if (!introSplash) return;
    document.body.style.overflow = 'hidden';
    const nameText = currentLang === 'ar' ? 'كريم هاني' : 'Kareem Hany';

    if (reducedMotion) {
      introName.textContent = nameText;
      introBarFill.style.width = '100%';
      setTimeout(hideIntro, 400);
      return;
    }

    let i = 0;
    function typeName() {
      if (i <= nameText.length) {
        introName.textContent = nameText.slice(0, i);
        i++;
        setTimeout(typeName, 55);
      }
    }
    typeName();

    requestAnimationFrame(() => {
      setTimeout(() => { introBarFill.style.width = '100%'; }, 120);
    });

    setTimeout(hideIntro, 2000);
  }

  if (document.readyState === 'complete') {
    runIntro();
  } else {
    window.addEventListener('load', runIntro);
  }

})();
