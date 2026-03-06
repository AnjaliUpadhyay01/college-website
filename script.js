/* ============================================================
   AKGEC Website — Main JavaScript
   Features:
   - Auto-rotating hero slider with dot navigation
   - Scroll-reveal animations via IntersectionObserver
   - Active nav highlight on scroll
   - Smooth scroll for anchor links
   ============================================================ */

/* ── 1. HERO SLIDER ── */
(function initSlider() {
  let current = 0;
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.dot');

  if (!slides.length) return;

  /**
   * Transition to a specific slide index.
   * @param {number} idx - Target slide index
   */
  window.goSlide = function (idx) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  };

  // Auto-advance every 4.5 seconds
  setInterval(() => {
    window.goSlide(current + 1);
  }, 4500);
})();


/* ── 2. SCROLL REVEAL ANIMATIONS ── */
(function initScrollReveal() {
  const revealSelectors = [
    '.course-card',
    '.dept-card',
    '.testi-card',
    '.event-item',
    '.highlight-card',
    '.pl-stat',
    '.recruiter-pill',
    '.industry-logo',
  ].join(', ');

  const elements = document.querySelectorAll(revealSelectors);

  // Set initial hidden state
  elements.forEach((el, i) => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${(i % 6) * 60}ms, transform 0.5s ease ${(i % 6) * 60}ms`;
  });

  // Reveal on intersection
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target); // reveal only once
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach((el) => observer.observe(el));
})();


/* ── 3. ACTIVE NAV HIGHLIGHT ON SCROLL ── */
(function initActiveNav() {
  const sections  = document.querySelectorAll('section[id]');
  const navItems  = document.querySelectorAll('.nav-item');

  if (!sections.length || !navItems.length) return;

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((item) => item.classList.remove('nav-active'));
          const active = document.querySelector(`.nav-item[data-section="${entry.target.id}"]`);
          if (active) active.classList.add('nav-active');
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));
})();


/* ── 4. SMOOTH SCROLL FOR ANCHOR LINKS ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


/* ── 5. STICKY HEADER SHADOW ON SCROLL ── */
(function initHeaderShadow() {
  const header = document.querySelector('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 4px 30px rgba(0,0,0,0.15)';
    } else {
      header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    }
  }, { passive: true });
})();


/* ── 6. NOTICE TICKER — pause on hover ── */
(function initTickerPause() {
  const tickerSpan = document.querySelector('.notice-scroll span');
  if (!tickerSpan) return;

  tickerSpan.addEventListener('mouseenter', () => {
    tickerSpan.style.animationPlayState = 'paused';
  });
  tickerSpan.addEventListener('mouseleave', () => {
    tickerSpan.style.animationPlayState = 'running';
  });
})();

