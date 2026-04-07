// =========================================
// CHETHUSHNAVI PORTFOLIO — SCRIPT.JS
// =========================================

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. Custom Cursor ──────────────────────
  const dot     = document.getElementById('cursor-dot');
  const outline = document.getElementById('cursor-outline');

  let mouseX = 0, mouseY = 0;
  let outX   = 0, outY   = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  (function animateOutline() {
    outX += (mouseX - outX) * 0.12;
    outY += (mouseY - outY) * 0.12;
    outline.style.left = outX + 'px';
    outline.style.top  = outY + 'px';
    requestAnimationFrame(animateOutline);
  })();

  // Hover effect on interactive elements
  const hoverEls = document.querySelectorAll(
    'a, button, .skill-tag, .project-card, .cert-card, .edu-card, .detail-item'
  );
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // Hide cursor on mobile
  if ('ontouchstart' in window) {
    dot.style.display = 'none';
    outline.style.display = 'none';
  }


  // ── 2. Bubble Canvas ──────────────────────
  const canvas = document.getElementById('bubble-canvas');
  const ctx    = canvas.getContext('2d');
  let bubbles  = [];

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Bubble {
    constructor() { this.reset(true); }
    reset(initial) {
      this.x  = Math.random() * canvas.width;
      this.y  = initial ? Math.random() * canvas.height : canvas.height + 20;
      this.r  = 6 + Math.random() * 18;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = -(0.3 + Math.random() * 0.5);
      this.alpha = 0.12 + Math.random() * 0.1;
      this.color = Math.random() > 0.5 ? '107,140,107' : '193,127,90';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.y < -this.r * 2) this.reset(false);
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${this.color},${this.alpha + 0.08})`;
      ctx.lineWidth   = 1.5;
      ctx.stroke();
      ctx.fillStyle   = `rgba(${this.color},${this.alpha * 0.3})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 45; i++) bubbles.push(new Bubble());

  // Mouse-repel bubbles
  let mx = -999, my = -999;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function animateBubbles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    bubbles.forEach(b => {
      const dx = b.x - mx, dy = b.y - my;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 80) {
        b.x += (dx / dist) * 1.8;
        b.y += (dy / dist) * 1.8;
      }
      b.update();
      b.draw();
    });
    requestAnimationFrame(animateBubbles);
  }
  animateBubbles();


  // ── 3. Sticky Navbar ──────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });


  // ── 4. Hamburger Menu ─────────────────────
  const hamburger   = document.getElementById('hamburger');
  const navMobile   = document.getElementById('nav-mobile');

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navMobile.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu on link click
  navMobile.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navMobile.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target) && !navMobile.contains(e.target)) {
      hamburger.classList.remove('open');
      navMobile.classList.remove('open');
    }
  });


  // ── 5. Active Nav Link on Scroll ──────────
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a, .nav-mobile a');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-30% 0px -65% 0px' });

  sections.forEach(s => sectionObserver.observe(s));


  // ── 6. Scroll Reveal ──────────────────────
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));


  // ── 7. Back-to-top Button ─────────────────
  const backBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    backBtn.classList.toggle('visible', window.scrollY > 400);
  });

  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // ── 8. Contact Form ───────────────────────
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      setTimeout(() => {
        form.style.display = 'none';
        success.classList.add('show');
      }, 1200);
    });
  }


  // ── 9. Smooth scroll for hero CTA ─────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  // ── 10. Typed Effect on Hero Tagline ──────
  const taglineEl = document.getElementById('hero-tagline');
  if (taglineEl) {
    const text  = taglineEl.dataset.text || taglineEl.textContent;
    taglineEl.textContent = '';
    let i = 0;
    const type = () => {
      if (i < text.length) {
        taglineEl.textContent += text[i++];
        setTimeout(type, 55);
      } else {
        taglineEl.style.borderRight = 'none';
      }
    };
    taglineEl.dataset.text = text;
    taglineEl.style.borderRight = '2px solid #c17f5a';
    setTimeout(type, 700);
  }

});
