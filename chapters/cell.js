/* ==============================================
   CELL.JS — Cell diagram canvas + interactivity
   ============================================== */

// ─── Draw Animal Cell on Canvas ───
(function drawCell() {
  const canvas = document.getElementById('cell-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // ── Cell Membrane (outer) ──
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(W/2, H/2, 220, 185, 0, 0, Math.PI*2);
    const bgGrad = ctx.createRadialGradient(W/2, H/2, 60, W/2, H/2, 220);
    bgGrad.addColorStop(0,   'rgba(0, 212, 170, 0.04)');
    bgGrad.addColorStop(0.8, 'rgba(0, 212, 170, 0.02)');
    bgGrad.addColorStop(1,   'rgba(0, 212, 170, 0)');
    ctx.fillStyle = bgGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 212, 170, 0.7)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    // ── Cytoplasm dots ──
    ctx.save();
    for (let i = 0; i < 40; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * 160 + 20;
      const x = W/2 + Math.cos(angle) * r * (220/200);
      const y = H/2 + Math.sin(angle) * r * (185/200);
      const dist = Math.sqrt(Math.pow((x - W/2)/220, 2) + Math.pow((y - H/2)/185, 2));
      if (dist < 0.92) {
        ctx.beginPath();
        ctx.arc(x, y, Math.random() * 2 + 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148, 163, 184, ${Math.random() * 0.15 + 0.05})`;
        ctx.fill();
      }
    }
    ctx.restore();

    // ── Nucleus ──
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(W/2, H/2, 70, 58, -0.2, 0, Math.PI*2);
    const nucGrad = ctx.createRadialGradient(W/2-10, H/2-10, 10, W/2, H/2, 70);
    nucGrad.addColorStop(0,   'rgba(124, 58, 237, 0.35)');
    nucGrad.addColorStop(0.6, 'rgba(124, 58, 237, 0.2)');
    nucGrad.addColorStop(1,   'rgba(124, 58, 237, 0.08)');
    ctx.fillStyle = nucGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.9)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Nucleolus
    ctx.beginPath();
    ctx.arc(W/2 - 10, H/2 - 8, 14, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(167, 139, 250, 0.4)';
    ctx.fill();
    ctx.restore();

    // ── Mitochondria ──
    function drawMitochondria(cx, cy, w, h, angle) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.ellipse(0, 0, w, h, 0, 0, Math.PI*2);
      const mg = ctx.createLinearGradient(-w, 0, w, 0);
      mg.addColorStop(0,   'rgba(245, 158, 11, 0.1)');
      mg.addColorStop(0.5, 'rgba(245, 158, 11, 0.25)');
      mg.addColorStop(1,   'rgba(245, 158, 11, 0.1)');
      ctx.fillStyle = mg;
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.8)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      // cristae
      for (let i = -w*0.5; i < w*0.5; i += w*0.25) {
        ctx.beginPath();
        ctx.moveTo(i, -h*0.9);
        ctx.bezierCurveTo(i + w*0.1, 0, i - w*0.1, 0, i, h*0.9);
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    }
    drawMitochondria(W/2 + 140, H/2 + 60, 28, 14, 0.4);
    drawMitochondria(W/2 + 120, H/2 - 80, 24, 12, -0.3);
    drawMitochondria(W/2 + 155, H/2 - 10, 22, 11, 0.8);

    // ── Endoplasmic Reticulum (Rough ER) ──
    ctx.save();
    ctx.strokeStyle = 'rgba(34, 197, 94, 0.6)';
    ctx.lineWidth = 2;
    // Wavy lines left side
    for (let k = 0; k < 4; k++) {
      const startY = H/2 - 50 + k * 26;
      ctx.beginPath();
      ctx.moveTo(W/2 - 90, startY);
      ctx.bezierCurveTo(W/2 - 130, startY - 8, W/2 - 150, startY + 8, W/2 - 170, startY);
      ctx.stroke();

      // Ribosome dots on ER
      for (let r = 0; r < 5; r++) {
        const rx = W/2 - 90 - r * 18;
        ctx.beginPath();
        ctx.arc(rx, startY - 4, 2.5, 0, Math.PI*2);
        ctx.fillStyle = 'rgba(34, 197, 94, 0.7)';
        ctx.fill();
      }
    }
    ctx.restore();

    // ── Golgi Apparatus ──
    ctx.save();
    const golgiX = W/2 + 65, golgiY = H/2 - 90;
    for (let g = 0; g < 5; g++) {
      ctx.beginPath();
      const gy = golgiY + g * 11;
      const gw = 45 - g * 3;
      ctx.ellipse(golgiX, gy, gw, 5, -0.15, 0, Math.PI*2);
      const golgiGrad = ctx.createLinearGradient(golgiX - gw, gy, golgiX + gw, gy);
      golgiGrad.addColorStop(0,   'rgba(236, 72, 153, 0.1)');
      golgiGrad.addColorStop(0.5, 'rgba(236, 72, 153, 0.3)');
      golgiGrad.addColorStop(1,   'rgba(236, 72, 153, 0.1)');
      ctx.fillStyle = golgiGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(236, 72, 153, 0.75)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Golgi vesicles
    [[-12, -8], [14, 5], [20, -15]].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(golgiX + 50 + dx, golgiY + 28 + dy, 6, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(236, 72, 153, 0.2)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(236, 72, 153, 0.6)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    ctx.restore();

    // ── Lysosome ──
    ctx.save();
    [[W/2 - 140, H/2 + 60], [W/2 - 160, H/2 + 30]].forEach(([lx, ly]) => {
      ctx.beginPath();
      ctx.arc(lx, ly, 12, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(100, 116, 139, 0.25)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
    ctx.restore();

    // ── Ribosome dots (free) ──
    ctx.save();
    const riboPositions = [
      [W/2 + 40, H/2 + 110], [W/2 - 30, H/2 + 130],
      [W/2 + 80, H/2 + 120], [W/2 - 70, H/2 + 100],
      [W/2 + 110, H/2 + 90]
    ];
    riboPositions.forEach(([rx, ry]) => {
      ctx.beginPath();
      ctx.arc(rx, ry, 4, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(161, 98, 7, 0.8)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rx + 4, ry + 2, 2.5, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(161, 98, 7, 0.6)';
      ctx.fill();
    });
    ctx.restore();
  }

  draw();
})();

// ─── Cell Label Click Interactivity ───
const PART_DATA = {
  membrane: {
    icon: '🔵',
    title: 'เยื่อหุ้มเซลล์',
    eng: 'Cell Membrane / Plasma Membrane',
    desc: 'ประกอบด้วย Phospholipid bilayer มีโปรตีนฝังอยู่ เป็นเยื่อเลือกผ่าน (Selectively permeable) ควบคุมการผ่านเข้าออกของสาร',
    function: '🎯 หน้าที่: ควบคุมการเข้า-ออกของสาร | ปกป้องเซลล์ | รับรู้สัญญาณ',
  },
  nucleus: {
    icon: '🟣',
    title: 'นิวเคลียส',
    eng: 'Nucleus',
    desc: 'ศูนย์ควบคุมของเซลล์ มีเยื่อหุ้ม 2 ชั้น (Nuclear envelope) ภายในมี Nucleolus ซึ่งผลิต Ribosome และ Chromatin (DNA + Histone protein)',
    function: '🎯 หน้าที่: ควบคุมการแสดงออกของยีน | เก็บข้อมูลทางพันธุกรรม | สังเคราะห์ mRNA',
  },
  mitochondria: {
    icon: '🔋',
    title: 'ไมโทคอนเดรีย',
    eng: 'Mitochondria',
    desc: '"โรงไฟฟ้าของเซลล์" มีเยื่อหุ้ม 2 ชั้น เยื่อหุ้มชั้นในพับเป็น Cristae เพิ่มพื้นที่ทำปฏิกิริยา มี Matrix ด้านในและ DNA ของตัวเอง',
    function: '⚡ ผลิต ATP จาก Cellular Respiration: Glycolysis → Krebs Cycle → ETC',
  },
  er: {
    icon: '🟢',
    title: 'เอนโดพลาสมิก เรติคูลัม',
    eng: 'Endoplasmic Reticulum (ER)',
    desc: 'ระบบเยื่อต่อเนื่องจากนิวเคลียส แบ่งเป็น Rough ER (มี Ribosome) สังเคราะห์โปรตีนส่งออก และ Smooth ER (ไม่มี Ribosome) สังเคราะห์ไขมัน Detox',
    function: '🚚 ขนส่งโปรตีนและไขมัน | ปรับแต่งโมเลกุล | กำจัดสารพิษ (Smooth ER)',
  },
  golgi: {
    icon: '📦',
    title: 'กอลจิแอพพาราตัส',
    eng: 'Golgi Apparatus / Golgi Body',
    desc: '"ไปรษณีย์ของเซลล์" รับโปรตีนจาก ER มาปรับแต่ง (Glycosylation, Phosphorylation) บรรจุใน Vesicle แล้วส่งออกไปยังจุดหมายต่างๆ',
    function: '📬 ปรับแต่งโปรตีน | บรรจุและส่งสาร | สร้าง Lysosome',
  },
};

document.querySelectorAll('.cell-label').forEach(label => {
  label.addEventListener('click', () => {
    const part = label.getAttribute('data-part');
    const data = PART_DATA[part];
    if (!data) return;

    // Toggle active on labels
    document.querySelectorAll('.cell-label').forEach(l => l.classList.remove('active'));
    label.classList.add('active');

    // Update panel
    document.getElementById('info-default').style.display = 'none';
    const content = document.getElementById('info-content');
    content.classList.remove('hidden');

    document.getElementById('info-icon').textContent     = data.icon;
    document.getElementById('info-title').textContent    = data.title;
    document.getElementById('info-eng').textContent      = data.eng;
    document.getElementById('info-desc').textContent     = data.desc;
    document.getElementById('info-function').textContent = data.function;
  });
});

// ─── Scroll-reveal for this page ───
const revealEls = document.querySelectorAll('.animate-fade-up');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// ─── Active nav link on scroll ───
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
});
