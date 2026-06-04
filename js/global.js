/* =========================================================
   BuildOra — Global JavaScript
   ========================================================= */

(function () {
  'use strict';

  /* ---- THEME SYSTEM ---- */
  const THEME_KEY = 'buildora-theme';

  function getStoredTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch { return null; }
  }
  function storeTheme(t) {
    try { localStorage.setItem(THEME_KEY, t); } catch {}
  }
  function getPreferredTheme() {
    const stored = getStoredTheme();
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    // sync all theme toggles on page
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
    storeTheme(theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  // Apply immediately to avoid flash
  applyTheme(getPreferredTheme());

  document.addEventListener('DOMContentLoaded', function () {

    /* ---- THEME TOGGLE BUTTONS ---- */
    document.querySelectorAll('#themeToggle, #themeToggle2, [data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', toggleTheme);
    });

    /* ---- MOBILE NAV ---- */
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');

    if (hamburger && navLinks) {
      hamburger.addEventListener('click', function () {
        const open = navLinks.classList.toggle('nav-open');
        hamburger.classList.toggle('is-open', open);
        hamburger.setAttribute('aria-expanded', open);
      });
      // Close on link click
      navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          navLinks.classList.remove('nav-open');
          hamburger.classList.remove('is-open');
        });
      });
    }

    /* ---- STICKY NAV SHADOW ---- */
    const nav = document.getElementById('mainNav');
    if (nav) {
      window.addEventListener('scroll', function () {
        nav.classList.toggle('nav-scrolled', window.scrollY > 12);
      }, { passive: true });
    }

    /* ---- SMOOTH SCROLL for anchor links ---- */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    /* ---- ANIMATE ELEMENTS ON SCROLL ---- */
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      document.querySelectorAll('.feat-card, .expert-card, .expert-full-card, .testi-card, .stat-item, .plan-card, .disc-post, .story-card').forEach(el => {
        el.classList.add('fade-up');
        observer.observe(el);
      });
    }

    /* ---- ACTIVE NAV LINK ---- */
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

  }); // DOMContentLoaded

  // Expose toggle globally for inline use
  window.buildoraToggleTheme = toggleTheme;

})();