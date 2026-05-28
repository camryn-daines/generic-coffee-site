/* ============================================================
   GENERIC COFFEE CO. — SCRIPTS
   ============================================================ */

/* ---- Navbar: scroll behavior ---- */
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();


/* ---- Mobile nav toggle ---- */
(function () {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();


/* ---- Gallery Carousel ---- */
(function () {
  const carousel    = document.getElementById('galleryCarousel');
  const prevBtn     = document.getElementById('carouselPrev');
  const nextBtn     = document.getElementById('carouselNext');
  const dotsWrapper = document.getElementById('carouselDots');
  if (!carousel) return;

  const slides = carousel.querySelectorAll('.gallery-slide');
  const total  = slides.length;
  let current  = 0;
  let autoTimer;

  // Build dots
  const dots = [];
  slides.forEach(function (_, i) {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    dot.addEventListener('click', function () { goTo(i); });
    dotsWrapper.appendChild(dot);
    dots.push(dot);
  });

  function updateDots(index) {
    dots.forEach(function (d, i) {
      d.classList.toggle('active', i === index);
    });
  }

  function getSlideWidth() {
    if (!slides[0]) return 0;
    const style = getComputedStyle(carousel);
    const gap = parseFloat(style.gap) || 20;
    return slides[0].offsetWidth + gap;
  }

  function goTo(index) {
    current = (index + total) % total;
    const scrollLeft = current * getSlideWidth();
    carousel.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    updateDots(current);
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  nextBtn && nextBtn.addEventListener('click', function () {
    next();
    resetAuto();
  });
  prevBtn && prevBtn.addEventListener('click', function () {
    prev();
    resetAuto();
  });

  // Auto-advance every 4 seconds
  function startAuto() {
    autoTimer = setInterval(next, 4000);
  }
  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }
  startAuto();

  // Sync dot state when user manually scrolls
  let scrollDebounce;
  carousel.addEventListener('scroll', function () {
    clearTimeout(scrollDebounce);
    scrollDebounce = setTimeout(function () {
      const slideW = getSlideWidth();
      if (slideW === 0) return;
      const idx = Math.round(carousel.scrollLeft / slideW);
      current = Math.max(0, Math.min(idx, total - 1));
      updateDots(current);
    }, 80);
  }, { passive: true });

  // Pause auto-advance on hover
  carousel.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
  carousel.addEventListener('mouseleave', startAuto);
})();


/* ---- Scroll Reveal ---- */
(function () {
  // Add .reveal class to elements we want to animate in
  const selectors = [
    '.about-text',
    '.about-image',
    '.why-card',
    '.menu-card',
    '.location-info',
    '.location-map',
    '.cta-testimonial',
    '.cta-heading',
    '.cta-sub',
    '.cta-buttons',
  ];

  selectors.forEach(function (sel, si) {
    document.querySelectorAll(sel).forEach(function (el, i) {
      el.classList.add('reveal');
      // Stagger children within a grid
      const delay = (i % 4);
      if (delay > 0) el.classList.add('reveal-delay-' + delay);
    });
  });

  // Observer
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });
})();


/* ---- Smooth scroll for anchor links ---- */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const hash = link.getAttribute('href');
      if (hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('navbar')
        ? document.getElementById('navbar').offsetHeight
        : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();
