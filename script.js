/* ============================================
   SOUNDHARIYA S — PORTFOLIO SCRIPTS
   All Animations: Typing, Particles, Scroll Reveal,
   Mouse Glow, Floating Elements, Interactive Cards
   ============================================ */

// ── TYPING EFFECT ──────────────────────────────
const typingTexts = [
  'Computer Science Student',
  'Web Developer',
  'AI/ML Enthusiast',
  'Problem Solver',
  'Cloud Explorer',
  'Future Engineer'
];
let typeIndex = 0, charIndex = 0, isDeleting = false;

function typeEffect() {
  const el = document.getElementById('typingText');
  if (!el) return;
  const current = typingTexts[typeIndex];
  if (isDeleting) {
    el.textContent = current.substring(0, charIndex--);
    if (charIndex < 0) { isDeleting = false; typeIndex = (typeIndex + 1) % typingTexts.length; setTimeout(typeEffect, 500); return; }
  } else {
    el.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) { isDeleting = true; setTimeout(typeEffect, 1800); return; }
  }
  setTimeout(typeEffect, isDeleting ? 60 : 100);
}
typeEffect();

// ── NAVBAR SCROLL ──────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── HAMBURGER MENU ─────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px, 6px)' : '';
  spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '1';
  spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px, -6px)' : '';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { navLinks.classList.remove('open'); }));

// ── MOUSE GLOW EFFECT ──────────────────────────
const glow = document.getElementById('mouseGlow');
let mx = 0, my = 0, gx = 0, gy = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animateGlow() {
  gx += (mx - gx) * 0.08;
  gy += (my - gy) * 0.08;
  glow.style.left = gx + 'px';
  glow.style.top = gy + 'px';
  requestAnimationFrame(animateGlow);
}
animateGlow();

// ── PARTICLE CANVAS ────────────────────────────
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.7 ? '#d4a017' : '#2563eb';
  }
  update() {
    this.x += this.speedX; this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.save();
        ctx.globalAlpha = (1 - dist / 100) * 0.08;
        ctx.strokeStyle = '#d4a017';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ── SCROLL REVEAL ──────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, i * 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// ── SKILL BARS ANIMATION ───────────────────────
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        const w = bar.getAttribute('data-width');
        setTimeout(() => { bar.style.width = w + '%'; }, 200);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));

// ── THEME TOGGLE ───────────────────────────────
const themeToggle = document.getElementById('themeToggle');
const toggleIcon = themeToggle.querySelector('.toggle-icon');
let isDark = true;

themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? '' : 'light');
  toggleIcon.textContent = isDark ? '☀️' : '🌙';
});

// ── CONTACT FORM ───────────────────────────────
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const note = document.getElementById('formNote');
  note.textContent = '✅ Message sent! I\'ll get back to you soon.';
  note.style.color = '#10b981';
  this.reset();
  setTimeout(() => note.textContent = '', 4000);
});

// ── SMOOTH ACTIVE NAV ──────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navAs.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--gold)' : '';
  });
});

// ── COUNTER ANIMATION ──────────────────────────
function animateCounter(el, target, suffix = '') {
  let count = 0;
  const step = target / 50;
  const timer = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = Number.isInteger(target) ? Math.round(count) + suffix : count.toFixed(2) + suffix;
    if (count >= target) clearInterval(timer);
  }, 30);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(n => {
        const text = n.textContent;
        if (text.includes('%')) animateCounter(n, parseFloat(text), '%');
        else if (text.includes('+')) animateCounter(n, parseInt(text), '+');
        else animateCounter(n, parseInt(text));
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ── CURSOR TRAIL ───────────────────────────────
const trail = [];
for (let i = 0; i < 8; i++) {
  const dot = document.createElement('div');
  dot.style.cssText = `position:fixed;width:${6 - i * 0.5}px;height:${6 - i * 0.5}px;border-radius:50%;background:rgba(212,160,23,${0.6 - i * 0.07});pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:opacity 0.3s;`;
  document.body.appendChild(dot);
  trail.push({ el: dot, x: 0, y: 0 });
}
let trailMx = 0, trailMy = 0;
document.addEventListener('mousemove', e => { trailMx = e.clientX; trailMy = e.clientY; });
function animateTrail() {
  trail.forEach((t, i) => {
    const prev = i === 0 ? { x: trailMx, y: trailMy } : trail[i - 1];
    t.x += (prev.x - t.x) * 0.35;
    t.y += (prev.y - t.y) * 0.35;
    t.el.style.left = t.x + 'px';
    t.el.style.top = t.y + 'px';
  });
  requestAnimationFrame(animateTrail);
}
animateTrail();

// ── CARD TILT EFFECT ───────────────────────────
document.querySelectorAll('.project-card, .cert-card, .skill-category').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const cx = rect.width / 2, cy = rect.height / 2;
    const rx = (y - cy) / cy * 4, ry = (cx - x) / cx * 4;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// ── PAGE LOAD ANIMATION ────────────────────────
document.body.style.opacity = '0';
window.addEventListener('load', () => {
  document.body.style.transition = 'opacity 0.6s ease';
  document.body.style.opacity = '1';
});