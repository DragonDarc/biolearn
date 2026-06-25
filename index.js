// index.js — Landing page specific logic

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Animate stat numbers on scroll into view
(function animateStats() {
  const statsEl = document.querySelector('.hero-stats');
  if (!statsEl) return;

  const nums = statsEl.querySelectorAll('.stat-num');
  let animated = false;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      // simple pulse on visible
      nums.forEach(n => {
        n.style.animation = 'pulse-glow 2s ease infinite';
      });
    }
  }, { threshold: 0.5 });

  observer.observe(statsEl);
})();
