/* =====================================================
   MAIN JS — Shared animations, particle background,
   scroll-reveal, DNA canvas animation
   ===================================================== */

// ─── Particle / Star Background ───
(function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, stars = [], particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createStars(n = 120) {
    stars = [];
    for (let i = 0; i < n; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        a: Math.random(),
        da: (Math.random() - 0.5) * 0.005,
      });
    }
  }

  function drawStars() {
    stars.forEach(s => {
      s.a += s.da;
      if (s.a <= 0 || s.a >= 1) s.da *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 212, 170, ${s.a * 0.6})`;
      ctx.fill();
    });
  }

  // Floating glowing orbs
  function createParticles(n = 6) {
    particles = [];
    for (let i = 0; i < n; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 80 + 40,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        color: i % 2 === 0 ? '0,212,170' : '124,58,237',
        a: Math.random() * 0.06 + 0.02,
      });
    }
  }

  function drawParticles() {
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -p.r) p.x = W + p.r;
      if (p.x > W + p.r) p.x = -p.r;
      if (p.y < -p.r) p.y = H + p.r;
      if (p.y > H + p.r) p.y = -p.r;

      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      grad.addColorStop(0, `rgba(${p.color},${p.a})`);
      grad.addColorStop(1, `rgba(${p.color},0)`);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    drawParticles();
    drawStars();
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => { resize(); createStars(); createParticles(); });
  resize(); createStars(); createParticles(); loop();
})();

// ─── DNA Canvas Animation (Landing Page) ───
(function initDNA() {
  const canvas = document.getElementById('dna-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t = 0;

  const COLORS_A = ['#00d4aa', '#7c3aed', '#f59e0b', '#00d4aa', '#22c55e'];
  const COLORS_B = ['#7c3aed', '#00d4aa', '#ef4444', '#f59e0b', '#7c3aed'];

  function drawDNA() {
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2;
    const steps = 30;
    const stepH = H / steps;
    const amp = 80;
    const freq = 0.22;

    for (let i = 0; i <= steps; i++) {
      const y = i * stepH;
      const angle = i * freq + t;
      const x1 = cx + Math.sin(angle) * amp;
      const x2 = cx - Math.sin(angle) * amp;

      const progress = i / steps;
      const alpha = 0.3 + progress * 0.5;

      // Draw backbone left
      if (i > 0) {
        const prevY = (i - 1) * stepH;
        const prevA = (i - 1) * freq + t;
        const prevX1 = cx + Math.sin(prevA) * amp;
        const prevX2 = cx - Math.sin(prevA) * amp;

        const g1 = ctx.createLinearGradient(prevX1, prevY, x1, y);
        g1.addColorStop(0, `rgba(0,212,170,0.5)`);
        g1.addColorStop(1, `rgba(0,212,170,0.7)`);
        ctx.beginPath();
        ctx.moveTo(prevX1, prevY);
        ctx.lineTo(x1, y);
        ctx.strokeStyle = g1;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        const g2 = ctx.createLinearGradient(prevX2, prevY, x2, y);
        g2.addColorStop(0, `rgba(124,58,237,0.5)`);
        g2.addColorStop(1, `rgba(124,58,237,0.7)`);
        ctx.beginPath();
        ctx.moveTo(prevX2, prevY);
        ctx.lineTo(x2, y);
        ctx.strokeStyle = g2;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      // Cross-bridges (rungs)
      if (i % 3 === 0) {
        const colorIdx = Math.floor(i / 3) % COLORS_A.length;
        const midX = (x1 + x2) / 2;

        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.strokeStyle = `rgba(0, 212, 170, 0.25)`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Left nucleotide
        ctx.beginPath();
        ctx.arc(x1, y, 6, 0, Math.PI * 2);
        const gLeft = ctx.createRadialGradient(x1, y, 0, x1, y, 8);
        gLeft.addColorStop(0, COLORS_A[colorIdx]);
        gLeft.addColorStop(1, COLORS_A[colorIdx] + '44');
        ctx.fillStyle = gLeft;
        ctx.fill();
        ctx.shadowBlur = 10;
        ctx.shadowColor = COLORS_A[colorIdx];
        ctx.fill();
        ctx.shadowBlur = 0;

        // Right nucleotide
        ctx.beginPath();
        ctx.arc(x2, y, 6, 0, Math.PI * 2);
        const gRight = ctx.createRadialGradient(x2, y, 0, x2, y, 8);
        gRight.addColorStop(0, COLORS_B[colorIdx]);
        gRight.addColorStop(1, COLORS_B[colorIdx] + '44');
        ctx.fillStyle = gRight;
        ctx.shadowBlur = 10;
        ctx.shadowColor = COLORS_B[colorIdx];
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    t += 0.025;
    requestAnimationFrame(drawDNA);
  }

  drawDNA();
})();

// ─── Scroll-Reveal (Intersection Observer) ───
(function initScrollReveal() {
  const els = document.querySelectorAll('.animate-fade-up');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach(el => observer.observe(el));
})();

// ─── Navbar Scroll Effect ───
(function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.style.background = 'rgba(5, 13, 26, 0.97)';
      nav.style.borderBottomColor = 'rgba(0,212,170,0.2)';
    } else {
      nav.style.background = 'rgba(5, 13, 26, 0.85)';
      nav.style.borderBottomColor = 'rgba(0,212,170,0.1)';
    }
  });
})();
