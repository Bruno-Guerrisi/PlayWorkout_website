'use strict';

// ─── NAV SCROLL ────────────────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ─── REVEAL ON SCROLL ──────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate measure bars when they become visible
      if (entry.target.classList.contains('measure-item')) {
        const fill = entry.target.querySelector('.measure-item__fill');
        if (fill) {
          setTimeout(() => {
            fill.style.width = fill.style.getPropertyValue('--w') || getComputedStyle(fill).getPropertyValue('--w');
          }, 100);
        }
      }
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── HERO CANVAS PARTICLES ──────────────────────────────────────────
(function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); initParticles(); }, { passive: true });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.8 + 0.4;
      this.vx = (Math.random() - 0.5) * 0.25;
      this.vy = (Math.random() - 0.5) * 0.25;
      this.alpha = Math.random() * 0.4 + 0.1;
      this.color = Math.random() > 0.7 ? '247,117,46' : '255,255,255';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
      ctx.fill();
    }
  }

  function initParticles() {
    const count = Math.min(Math.floor(W * H / 8000), 120);
    particles = Array.from({ length: count }, () => new Particle());
  }
  initParticles();

  // Draw connecting lines between nearby particles
  function drawConnections() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(247,117,46,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

// ─── PLAYBACK TIMER ANIMATION ──────────────────────────────────────
(function initTimer() {
  const ring     = document.getElementById('timerRing');
  const textEl   = document.getElementById('timerText');
  if (!ring || !textEl) return;

  const circumference = 2 * Math.PI * 44; // r=44
  let total   = 60;
  let current = 60;
  let running = false;
  let raf;

  function setProgress(val) {
    const offset = circumference * (1 - val / total);
    ring.style.strokeDashoffset = offset;
    textEl.textContent = Math.ceil(val);

    // Color change: red when under 10s
    if (val <= 10) {
      ring.style.stroke = '#EF4444';
    } else {
      ring.style.stroke = '#F7752E';
    }
  }

  let lastTime = null;
  function tick(ts) {
    if (lastTime === null) { lastTime = ts; }
    const dt = (ts - lastTime) / 1000;
    lastTime = ts;
    current = Math.max(0, current - dt);
    setProgress(current);
    if (current > 0) {
      raf = requestAnimationFrame(tick);
    } else {
      // Reset and restart
      setTimeout(() => { current = total; lastTime = null; setProgress(current); start(); }, 1200);
    }
  }

  function start() {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(tick);
  }

  // Start timer when the playback section is visible
  const playbackSection = document.getElementById('playback');
  if (playbackSection) {
    const timerObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !running) start();
    }, { threshold: 0.3 });
    timerObserver.observe(playbackSection);
  }

  setProgress(60);
})();

// ─── COACH CODE ANIMATION ──────────────────────────────────────────
(function initCoachAnimation() {
  const codeChars  = Array.from({ length: 8 }, (_, i) => document.getElementById(`codeChar${i}`));
  const importTyped = document.getElementById('importTyped');
  const importPlaceholder = document.getElementById('importPlaceholder');
  const importInput = document.getElementById('importInput');
  const importStatus = document.getElementById('importStatus');
  if (!codeChars[0]) return;

  const CHARS  = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const TARGET = ['A', '3', 'x', 'K', '9', 'm', 'Z', '2'];

  // Scramble animation on hover or periodic
  function scramble(el, finalChar, duration = 600) {
    const start = performance.now();
    el.classList.add('animating');

    function frame(ts) {
      const progress = Math.min((ts - start) / duration, 1);
      if (progress < 1) {
        el.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
        requestAnimationFrame(frame);
      } else {
        el.textContent = finalChar;
        el.classList.remove('animating');
      }
    }
    requestAnimationFrame(frame);
  }

  // Cascade scramble for all chars
  function cascadeScramble() {
    codeChars.forEach((el, i) => {
      if (!el) return;
      setTimeout(() => scramble(el, TARGET[i], 500 + i * 60), i * 80);
    });
  }

  // Import typing animation
  function typeImport() {
    const code = TARGET.join('');
    let idx = 0;
    importTyped.textContent = '';
    importPlaceholder.style.display = 'none';
    importInput.classList.add('typing');
    importStatus.className = 'import-status';
    importStatus.textContent = '';

    const interval = setInterval(() => {
      if (idx < code.length) {
        importTyped.textContent += code[idx++];
      } else {
        clearInterval(interval);
        importInput.classList.remove('typing');
        importStatus.className = 'import-status loading';
        importStatus.textContent = '🔄 Verifica in corso...';
        setTimeout(() => {
          importStatus.className = 'import-status success';
          importStatus.textContent = '✅ Scheda importata con successo!';
          setTimeout(resetImport, 2500);
        }, 1200);
      }
    }, 130);
  }

  function resetImport() {
    importTyped.textContent = '';
    importPlaceholder.style.display = '';
    importStatus.className = 'import-status';
    importStatus.textContent = '';
  }

  // Kick off when coach section visible
  const coachSection = document.getElementById('coach');
  let coachStarted = false;
  if (coachSection) {
    const coachObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !coachStarted) {
        coachStarted = true;
        cascadeScramble();
        setTimeout(typeImport, 2800);

        // Repeat cycle
        setInterval(() => {
          cascadeScramble();
          setTimeout(typeImport, 2800);
        }, 9000);
      }
    }, { threshold: 0.2 });
    coachObserver.observe(coachSection);
  }
})();

// ─── SMOOTH ANCHOR SCROLL ──────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80; // nav height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ─── PHONE TILT ON MOUSE MOVE ──────────────────────────────────────
(function initTilt() {
  const phones = document.querySelectorAll('.phone');
  const heroSection = document.querySelector('.hero');
  if (!heroSection) return;

  heroSection.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const rx = ((clientY / innerHeight) - 0.5) * 12;
    const ry = ((clientX / innerWidth) - 0.5) * -16;

    phones.forEach(phone => {
      phone.style.animation = 'none';
      phone.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
  });

  heroSection.addEventListener('mouseleave', () => {
    phones.forEach(phone => {
      phone.style.animation = '';
      phone.style.transform = '';
    });
  });
})();

// ─── COMING SOON POPUP ─────────────────────────────────────────────
(function initComingSoonPopup() {
  const overlay  = document.getElementById('comingSoonPopup');
  const closeBtn = document.getElementById('popupClose');
  if (!overlay) return;

  function openPopup() {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closePopup() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Trigger on all store buttons (download section + hero actions)
  document.querySelectorAll('.store-btn, .hero__actions .btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      openPopup();
    });
  });

  closeBtn.addEventListener('click', closePopup);

  // Close on backdrop click
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) closePopup();
  });

  // Close on Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closePopup();
  });
})();

// ─── MEASURE BAR ANIMATION FALLBACK ───────────────────────────────
// Trigger bar width via CSS custom property when visible
const measureObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector('.measure-item__fill');
      if (fill) {
        const w = fill.style.cssText.match(/--w:\s*([^;]+)/)?.[1];
        if (w) fill.style.width = w;
      }
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.measure-item').forEach(el => measureObserver.observe(el));
