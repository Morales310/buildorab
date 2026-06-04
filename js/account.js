/* =========================================================
   BuildOra — Account Page JavaScript
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- THEME PICKER ---- */
  const THEME_KEY = 'buildora-theme';

  function getActive() {
    try { return localStorage.getItem(THEME_KEY) || 'light'; } catch { return 'light'; }
  }

  function updateThemeUI(theme) {
    ['light', 'dark', 'system'].forEach(t => {
      const el = document.getElementById('theme' + t.charAt(0).toUpperCase() + t.slice(1));
      if (el) el.classList.toggle('selected', t === theme);
    });
    const label = document.getElementById('currentThemeLabel');
    if (label) {
      const names = { light: 'Light mode', dark: 'Dark mode', system: 'System default' };
      label.textContent = 'Current: ' + (names[theme] || 'Light mode');
    }
  }

  window.setTheme = function (theme) {
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
    let resolved = theme;
    if (theme === 'system') {
      resolved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', resolved);
    updateThemeUI(theme);
  };

  updateThemeUI(getActive());

  /* ---- USAGE BAR ANIMATION ---- */
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('.usage-bar-fill[data-width]').forEach((bar, i) => {
          setTimeout(() => { bar.style.width = bar.dataset.width; }, i * 150);
        });
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.usage-list').forEach(el => obs.observe(el));
  }

  /* ---- SIDEBAR NAV STATE ---- */
  document.querySelectorAll('.sidebar-link:not([style])').forEach(link => {
    link.addEventListener('click', function (e) {
      if (!this.getAttribute('href') || this.getAttribute('href') === '#') {
        e.preventDefault();
        document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
      }
    });
  });

});