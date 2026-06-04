/* =========================================================
   BuildOra — Animations
   (was incorrectly stored in css/animations.css as JS)
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- DISCUSSION TABS ---- */
  const discTabs = document.querySelectorAll('.disc-tab');
  discTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      discTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      // Visual feedback only — real filtering would be server-side
      const posts = document.querySelectorAll('.disc-post');
      posts.forEach(p => {
        p.style.opacity = '0.5';
        p.style.transition = 'opacity 0.2s';
        setTimeout(() => { p.style.opacity = '1'; }, 300);
      });
    });
  });

  /* ---- LIKE BUTTONS ---- */
  document.querySelectorAll('.dp-action').forEach(btn => {
    if (!btn.textContent.trim().includes('like')) return;

    btn.addEventListener('click', function () {
      const text = this.textContent.trim();
      const match = text.match(/(\d+)\s*like/);
      if (!match) return;

      const current = parseInt(match[1], 10);
      const liked = this.dataset.liked === 'true';
      const newCount = liked ? current - 1 : current + 1;

      this.dataset.liked = liked ? 'false' : 'true';

      // Replace first "<n> like(s)" occurrence
      this.innerHTML = this.innerHTML.replace(
        /(\d+)\s*likes?/, 
        newCount + (newCount === 1 ? ' like' : ' likes')
      );

      this.style.color = liked ? '' : 'var(--accent)';

      // Pulse animation
      this.style.transform = 'scale(1.2)';
      setTimeout(() => { this.style.transform = ''; }, 200);
    });
  });

  /* ---- GROUP JOIN BUTTONS ---- */
  document.querySelectorAll('.group-join').forEach(btn => {
    btn.addEventListener('click', function () {
      const joined = this.dataset.joined === 'true';
      this.dataset.joined = joined ? 'false' : 'true';
      this.textContent = joined ? 'Join' : 'Joined ✓';
      this.style.background = joined ? '' : 'rgba(16,185,129,0.10)';
      this.style.color = joined ? '' : 'var(--success)';
    });
  });

  /* ---- SCROLL ANIMATION ---- */
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;

        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);

        obs.unobserve(entry.target);
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.disc-post, .story-card').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(12px)';
      el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      obs.observe(el);
    });
  }

  /* ---- COUNTER ANIMATION for comm stats ---- */
  if ('IntersectionObserver' in window) {
    const statsObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.querySelectorAll('.comm-stat-val').forEach(el => {
          const original = el.textContent.trim();
          const raw = original.replace(/,/g, '');

          const isK = /K\+?/.test(raw);
          const isPlus = /\+/.test(raw);

          // extract numeric part
          const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
          if (Number.isNaN(num)) return;

          // Decide target and suffix
          const suffix = isK ? (isPlus ? 'K+' : 'K') : (isPlus ? '+' : '');
          const realTarget = isK ? num * 1000 : num;

          const startTime = performance.now();
          const duration = 1400;

          function step(now) {
            const p = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = Math.floor(eased * realTarget);

            if (isK) {
              // Display as K+ when original was K+
              const kVal = Math.floor(val / 1000);
              el.textContent = kVal.toString() + suffix;
            } else {
              el.textContent = val.toLocaleString('en-US') + suffix;
            }

            if (p < 1) requestAnimationFrame(step);
          }

          requestAnimationFrame(step);
        });

        statsObs.unobserve(entry.target);
      });
    }, { threshold: 0.4 });

    document.querySelectorAll('.comm-stats').forEach(el => statsObs.observe(el));
  }

});

