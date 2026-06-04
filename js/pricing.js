/* =========================================================
   BuildOra — Pricing Page JavaScript
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- BILLING TOGGLE ---- */
  const prices = {
    starter:  { monthly: 19,  annual: 13  },
    grower:   { monthly: 49,  annual: 34  },
    premium:  { monthly: 99,  annual: 69  }
  };

  let isAnnual = false;

  const toggle    = document.getElementById('billingToggle');
  const savePill  = document.getElementById('savePill');
  const lblMonth  = document.getElementById('lblMonthly');
  const lblAnnual = document.getElementById('lblAnnual');

  function updatePrices() {
    Object.keys(prices).forEach(plan => {
      const el = document.getElementById('price-' + plan);
      const annualEl = document.getElementById('annual-' + plan);
      if (!el) return;

      const monthly = prices[plan].monthly;
      const annual  = prices[plan].annual;

      if (isAnnual) {
        el.textContent = annual;
        if (annualEl) annualEl.textContent = `Billed $${annual * 12}/yr · Save $${(monthly - annual) * 12}`;
      } else {
        el.textContent = monthly;
        if (annualEl) annualEl.textContent = '';
      }
    });
  }

  function setBilling(annual) {
    isAnnual = annual;
    toggle.classList.toggle('on', annual);
    savePill.style.display  = annual ? 'inline-block' : 'none';
    lblMonth.classList.toggle('active', !annual);
    lblAnnual.classList.toggle('active', annual);
    updatePrices();
  }

  if (toggle) {
    toggle.addEventListener('click', () => setBilling(!isAnnual));
  }

  /* ---- FAQ ACCORDION ---- */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', function () {
      const item = this.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));

      // Open clicked (unless it was already open)
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---- PLAN CTA CLICK TRACKING (stub) ---- */
  document.querySelectorAll('.plan-cta').forEach(btn => {
    btn.addEventListener('click', function () {
      // Animation feedback
      this.textContent = 'Starting…';
      this.disabled = true;
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 500);
    });
  });

  /* ---- ANIMATE PLAN CARDS ON SCROLL ---- */
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = entry.target.classList.contains('featured')
              ? 'scale(1.02) translateY(0)'
              : 'translateY(0)';
          }, i * 80);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.plan-card').forEach(card => {
      card.style.opacity = '0';
      card.style.transform = card.classList.contains('featured')
        ? 'scale(1.02) translateY(20px)'
        : 'translateY(20px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      obs.observe(card);
    });
  }

});