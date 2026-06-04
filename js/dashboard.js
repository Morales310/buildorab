/* =========================================================
   BuildOra — Dashboard JavaScript
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- ANIMATED METRIC COUNTERS ---- */
  function animateValue(el, target, duration, prefix) {
    const isFloat = String(target).includes('.');
    const start = performance.now();
    const startVal = 0;
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = eased * target;
      el.textContent = (prefix || '') + (isFloat ? val.toFixed(1) : Math.floor(val).toLocaleString());
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const raw = parseFloat((el.dataset.count || '').replace(/[^0-9.]/g, ''));
        const prefix = el.dataset.prefix || '';
        if (!isNaN(raw)) animateValue(el, raw, 1600, prefix);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.metric-value[data-count]').forEach(el => obs.observe(el));
  }

  /* ---- REVENUE BAR ANIMATION ---- */
  if ('IntersectionObserver' in window) {
    const barObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('.bar-fill[data-width]').forEach((bar, i) => {
          setTimeout(() => {
            bar.style.width = bar.dataset.width;
            if (bar.dataset.accent) {
              bar.style.background = 'linear-gradient(90deg, var(--accent), var(--accent-2))';
            }
          }, i * 100);
        });
        barObs.unobserve(entry.target);
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.bar-chart, .panel').forEach(el => barObs.observe(el));
  }

  /* ---- USAGE BAR ANIMATION ---- */
  if ('IntersectionObserver' in window) {
    const usageObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('.usage-bar-fill[data-width]').forEach((bar, i) => {
          setTimeout(() => { bar.style.width = bar.dataset.width; }, i * 150);
        });
        usageObs.unobserve(entry.target);
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.usage-list').forEach(el => usageObs.observe(el));
  }

  /* ---- QUICK ACTION HOVER ---- */
  document.querySelectorAll('.page-content a.panel, .page-content div.panel').forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-3px)';
      this.style.boxShadow = 'var(--shadow)';
    });
    card.addEventListener('mouseleave', function () {
      this.style.transform = '';
      this.style.boxShadow = '';
    });
  });

});