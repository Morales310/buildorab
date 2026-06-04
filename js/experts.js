/* =========================================================
   BuildOra — Experts Page JavaScript
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- FILTER CHIPS ---- */
  const chips = document.querySelectorAll('.filter-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', function () {
      chips.forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      filterExperts(this.dataset.filter || 'all');
    });
  });

  function filterExperts(cat) {
    document.querySelectorAll('.expert-full-card').forEach(card => {
      const cats = (card.dataset.category || '').split(' ');
      const show = cat === 'all' || cats.includes(cat);
      card.style.display = show ? '' : 'none';
      if (show) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        requestAnimationFrame(() => {
          setTimeout(() => {
            card.style.transition = 'opacity 0.3s, transform 0.3s';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        });
      }
    });
  }

  /* ---- LIVE SEARCH ---- */
  const searchInput = document.getElementById('expertSearch');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const q = this.value.toLowerCase().trim();
      document.querySelectorAll('.expert-full-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = (!q || text.includes(q)) ? '' : 'none';
      });
    });
  }

  /* ---- SCROLL ANIMATION ---- */
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, (i % 3) * 80);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.expert-full-card').forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      obs.observe(card);
    });
  }

  /* ---- BOOKING MODAL ---- */
  window.bookExpert = function (btn, name) {
    const modal = document.getElementById('bookingModal');
    const title = document.getElementById('modalTitle');
    if (modal && title) {
      title.textContent = 'Book a session with ' + name;
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeModal = function () {
    const modal = document.getElementById('bookingModal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  };

  window.confirmBooking = function () {
    closeModal();
    // Show success toast
    showToast('Session booked! Check your dashboard for details.');
  };

  // Close modal on backdrop click
  const modal = document.getElementById('bookingModal');
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === this) closeModal();
    });
  }

  /* ---- TOAST NOTIFICATION ---- */
  function showToast(msg) {
    const toast = document.createElement('div');
    toast.textContent = msg;
    Object.assign(toast.style, {
      position: 'fixed', bottom: '24px', right: '24px',
      background: 'var(--success)', color: '#fff',
      padding: '14px 20px', borderRadius: '12px',
      fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: '600',
      boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
      zIndex: '1000', opacity: '0', transform: 'translateY(8px)',
      transition: 'opacity 0.3s, transform 0.3s'
    });
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    });
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

});