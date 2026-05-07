'use strict';

// ── 1. NAVBAR ──────────────────────────────────────────────────
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
const allLinks  = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  updateActiveLink();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.addEventListener('click', e => {
  if (e.target.classList.contains('nav-link')) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (sec.getBoundingClientRect().top <= 100) current = sec.id;
  });
  allLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}

// ── 2. ROTATING WORDS ──────────────────────────────────────────
const words = ['coding', 'music', 'K-pop 💎', 'photography', 'cooking', 'SEVENTEEN ✦'];
let wordIndex = 0;
const rotWord = document.getElementById('rotating-word');

function rotateWord() {
  if (!rotWord) return;
  rotWord.style.opacity = '0';
  setTimeout(() => {
    wordIndex = (wordIndex + 1) % words.length;
    rotWord.textContent = words[wordIndex];
    rotWord.style.opacity = '1';
  }, 300);
}
setInterval(rotateWord, 2200);

// ── 3. INTERSECTION OBSERVER (scroll reveal) ───────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const delay = parseInt(entry.target.dataset.delay || 0);
    setTimeout(() => {
      entry.target.classList.add('visible');
      animateSkillBars(entry.target);
      animateCounters(entry.target);
    }, delay);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Hobby cards — staggered
document.querySelectorAll('.hobby-card').forEach((el, i) => {
  el.dataset.delay = i * 110;
  observer.observe(el);
});

// All reveal-item elements
document.querySelectorAll('.reveal-item').forEach((el, i) => {
  el.dataset.delay = i * 80;
  observer.observe(el);
});

// ── 4. SKILL BARS ──────────────────────────────────────────────
function animateSkillBars(parent) {
  parent.querySelectorAll('.skill-fill').forEach(fill => {
    fill.style.width = (fill.dataset.width || 0) + '%';
  });
}

// ── 5. COUNTERS ────────────────────────────────────────────────
function animateCounters(parent) {
  parent.querySelectorAll('.stat-num, .pill-num').forEach(counter => {
    const target = parseInt(counter.dataset.target, 10);
    if (isNaN(target)) return;
    let cur = 0;
    const steps = 60, inc = target / steps, iv = 1200 / steps;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= target) { counter.textContent = target; clearInterval(t); }
      else counter.textContent = Math.floor(cur);
    }, iv);
  });
}

// ── 6. CONTACT FORM ────────────────────────────────────────────
const form     = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');
const sendBtn  = document.getElementById('send-btn');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      showFeedback('Please fill in all fields! 💎', 'error'); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFeedback('Please enter a valid email! 📧', 'error'); return;
    }

    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending... ⏳';
    setTimeout(() => {
      showFeedback(`Thanks ${name}! Message sent! 💎 Are you a Carat too?`, 'success');
      form.reset();
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send Message 💌';
    }, 1500);
  });
}

function showFeedback(msg, type) {
  feedback.textContent = msg;
  feedback.className = 'form-feedback ' + type;
  setTimeout(() => { feedback.textContent = ''; feedback.className = 'form-feedback'; }, 5000);
}

// ── 7. CURSOR GLOW ─────────────────────────────────────────────
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed; pointer-events:none; z-index:9999;
    width:280px; height:280px; border-radius:50%;
    background:radial-gradient(circle, rgba(232,160,176,0.07) 0%, transparent 70%);
    transform:translate(-50%,-50%); transition:opacity .3s;
  `;
  document.body.appendChild(glow);
  window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

// ── 8. PARALLAX GLOWS on mouse move ───────────────────────────
const glows = document.querySelectorAll('.hero-glow');
window.addEventListener('mousemove', e => {
  const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx, dy = (e.clientY - cy) / cy;
  glows.forEach((g, i) => {
    const s = (i + 1) * 18;
    g.style.transform = `translate(${dx * s}px, ${dy * s}px)`;
  });
});

// Init
updateActiveLink();
