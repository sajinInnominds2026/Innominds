/* ============================================
   INNOMINDS GEN AI LANDING PAGE - JAVASCRIPT
   ============================================ */

'use strict';

// ─── Navbar scroll effect ────────────────────────────────────────────────────
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
})();

// ─── Smooth scroll for anchor links ──────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── Intersection Observer for scroll animations ──────────────────────────────
(function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-aos], .offering-card, .benefit-item, .process-step').forEach(el => {
    observer.observe(el);
  });
})();

// ─── Animated counter for hero stats ─────────────────────────────────────────
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const step = 16;
    const steps = duration / step;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, step);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
})();

// ─── Metric bars animation ────────────────────────────────────────────────────
(function initMetricBars() {
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.metric-fill').forEach(fill => {
          fill.classList.add('animated');
        });
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const metricsCard = document.querySelector('.metrics-card');
  if (metricsCard) barObserver.observe(metricsCard);
})();

// ─── Use Cases Tabs ───────────────────────────────────────────────────────────
(function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const panel = document.getElementById(`tab-${targetTab}`);
      if (panel) {
        panel.classList.add('active');
        // Animate panel in
        panel.style.opacity = '0';
        panel.style.transform = 'translateY(10px)';
        requestAnimationFrame(() => {
          panel.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          panel.style.opacity = '1';
          panel.style.transform = 'translateY(0)';
        });
      }
    });
  });
})();

// ─── Contact Form ─────────────────────────────────────────────────────────────
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Submitting...';

    // Simulate async submission
    setTimeout(() => {
      form.style.display = 'none';
      successMsg.style.display = 'block';
      successMsg.style.animation = 'fadeInUp 0.5s ease forwards';
    }, 1000);
  });
})();

// ─── Active nav link on scroll ────────────────────────────────────────────────
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const markActive = () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = 'var(--primary-light)';
      }
    });
  };

  window.addEventListener('scroll', markActive, { passive: true });
  markActive();
})();

// ─── Particle mouse parallax ──────────────────────────────────────────────────
(function initParallax() {
  const particles = document.querySelectorAll('.particle');
  if (!particles.length) return;

  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    particles.forEach((p, i) => {
      const factor = (i % 3 + 1) * 0.3;
      p.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  }, { passive: true });
})();

// ─── CSS animation for form success ──────────────────────────────────────────
(function addAnimationStyles() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
})();
