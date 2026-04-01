/**
 * ELÉVATION INTERIORS - Main JavaScript
 * Handles navigation, animations, form validation, and interactions
 */

(function() {
  'use strict';

  // ============================================
  // Mobile Menu Toggle
  // ============================================
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  const mobileMenuClose = document.getElementById('mobileMenuClose');

  function openMobileMenu() {
    if (mobileMenu) {
      mobileMenu.classList.add('open');
      mobileMenuOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMobileMenu() {
    if (mobileMenu) {
      mobileMenu.classList.remove('open');
      mobileMenuOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', openMobileMenu);
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMobileMenu);
  }

  if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener('click', closeMobileMenu);
  }

  // Close menu on link click
  const mobileMenuLinks = document.querySelectorAll('#mobileMenu a');
  mobileMenuLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // ============================================
  // Scroll Animations
  // ============================================
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-slide-up');
        animationObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements with data-animate attribute
  document.querySelectorAll('[data-animate]').forEach(el => {
    el.style.opacity = '0';
    animationObserver.observe(el);
  });

  // ============================================
  // Scroll-triggered Navigation Style Change
  // ============================================
  const nav = document.querySelector('nav');
  let lastScrollY = window.scrollY;

  function updateNavStyle() {
    const currentScrollY = window.scrollY;

    if (nav) {
      if (currentScrollY > 100) {
        nav.classList.add('shadow-md');
        nav.classList.remove('shadow-sm');
      } else {
        nav.classList.remove('shadow-md');
        nav.classList.add('shadow-sm');
      }
    }

    lastScrollY = currentScrollY;
  }

  window.addEventListener('scroll', updateNavStyle, { passive: true });

  // ============================================
  // Smooth Scroll for Anchor Links
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ============================================
  // Form Validation & Handling
  // ============================================
  const contactForm = document.getElementById('contactForm');

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function showFieldError(field, message) {
    field.classList.add('error');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #ba1a1a; font-size: 12px; margin-top: 4px;';
    field.parentNode.appendChild(errorDiv);
  }

  function clearFieldError(field) {
    field.classList.remove('error');
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
      errorDiv.remove();
    }
  }

  if (contactForm) {
    const formInputs = contactForm.querySelectorAll('input, select, textarea');

    formInputs.forEach(input => {
      input.addEventListener('blur', function() {
        validateField(this);
      });

      input.addEventListener('input', function() {
        if (this.classList.contains('error')) {
          validateField(this);
        }
      });
    });

    function validateField(field) {
      clearFieldError(field);

      if (field.hasAttribute('required') && !field.value.trim()) {
        showFieldError(field, 'This field is required');
        return false;
      }

      if (field.type === 'email' && field.value && !validateEmail(field.value)) {
        showFieldError(field, 'Please enter a valid email address');
        return false;
      }

      return true;
    }

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      let isValid = true;
      const requiredFields = contactForm.querySelectorAll('[required]');

      requiredFields.forEach(field => {
        if (!validateField(field)) {
          isValid = false;
        }
      });

      if (isValid) {
        // Show success message
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<span>Sent Successfully</span><span class="material-symbols-outlined">check</span>';
        submitBtn.disabled = true;

        // Reset form after delay
        setTimeout(() => {
          contactForm.reset();
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }, 3000);
      }
    });
  }

  // ============================================
  // Image Lazy Loading
  // ============================================
  const lazyImages = document.querySelectorAll('img[data-src]');

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        img.classList.add('loaded');
        imageObserver.unobserve(img);
      }
    });
  });

  lazyImages.forEach(img => {
    img.classList.add('loading');
    imageObserver.observe(img);
  });

  // ============================================
  // Parallax Effect (subtle)
  // ============================================
  const parallaxElements = document.querySelectorAll('[data-parallax]');

  function updateParallax() {
    parallaxElements.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.5;
      const rect = el.getBoundingClientRect();
      const scrolled = window.pageYOffset;

      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const yPos = -(scrolled * speed);
        el.style.transform = `translateY(${yPos}px)`;
      }
    });
  }

  window.addEventListener('scroll', updateParallax, { passive: true });

  // ============================================
  // Testimonial Carousel (if exists)
  // ============================================
  const testimonialCarousel = document.getElementById('testimonialCarousel');

  if (testimonialCarousel) {
    const slides = testimonialCarousel.querySelectorAll('.testimonial-slide');
    const dotsContainer = testimonialCarousel.querySelector('.carousel-dots');
    let currentSlide = 0;
    let autoplayInterval;

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.style.display = i === index ? 'block' : 'none';
        slide.style.opacity = i === index ? '1' : '0';
      });

      if (dotsContainer) {
        const dots = dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === index);
        });
      }
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }

    // Initialize dots
    if (dotsContainer) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = `dot w-2 h-2 rounded-full transition-all ${i === 0 ? 'bg-primary active' : 'bg-outline'}`;
        dot.addEventListener('click', () => {
          currentSlide = i;
          showSlide(currentSlide);
          resetAutoplay();
        });
        dotsContainer.appendChild(dot);
      });
    }

    function startAutoplay() {
      autoplayInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoplay() {
      clearInterval(autoplayInterval);
      startAutoplay();
    }

    showSlide(0);
    startAutoplay();
  }

  // ============================================
  // Portfolio Filter (if exists)
  // ============================================
  const portfolioFilter = document.getElementById('portfolioFilter');

  if (portfolioFilter) {
    const filterBtns = portfolioFilter.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const filter = this.dataset.filter;

        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        portfolioItems.forEach(item => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = 'block';
            item.classList.add('animate-scale-in');
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // ============================================
  // Process Cards Expand (Services Page)
  // ============================================
  const processCards = document.querySelectorAll('.process-card');

  processCards.forEach(card => {
    const details = card.querySelector('.card-details');
    if (details) {
      card.addEventListener('click', function() {
        details.classList.toggle('expanded');
      });
    }
  });

  // ============================================
  // Counter Animation (Stats)
  // ============================================
  const counters = document.querySelectorAll('[data-counter]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.counter);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
          current += step;
          if (current < target) {
            counter.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target;
          }
        };

        updateCounter();
        counterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // ============================================
  // Image Gallery Lightbox (if exists)
  // ============================================
  const lightboxTrigger = document.querySelectorAll('[data-lightbox]');
  let lightbox = null;

  function createLightbox() {
    const lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.className = 'lightbox';
    lb.innerHTML = `
      <div class="lightbox-content">
        <button class="lightbox-close material-symbols-outlined">close</button>
        <img src="" alt="" class="lightbox-img">
      </div>
    `;
    lb.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s, visibility 0.3s;
    `;
    document.body.appendChild(lb);

    lb.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lb.addEventListener('click', function(e) {
      if (e.target === lb) closeLightbox();
    });

    return lb;
  }

  function openLightbox(src, alt) {
    if (!lightbox) lightbox = createLightbox();

    const img = lightbox.querySelector('.lightbox-img');
    img.src = src;
    img.alt = alt || '';

    lightbox.style.opacity = '1';
    lightbox.style.visibility = 'visible';
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.style.opacity = '0';
      lightbox.style.visibility = 'hidden';
      document.body.style.overflow = '';
    }
  }

  lightboxTrigger.forEach(trigger => {
    trigger.addEventListener('click', function() {
      const src = this.dataset.lightbox;
      const alt = this.alt || '';
      openLightbox(src, alt);
    });
  });

  // ============================================
  // Keyboard Navigation
  // ============================================
  document.addEventListener('keydown', function(e) {
    // Close lightbox with Escape
    if (e.key === 'Escape' && lightbox) {
      closeLightbox();
    }

    // Close mobile menu with Escape
    if (e.key === 'Escape') {
      closeMobileMenu();
    }
  });

  // ============================================
  // Page Load Animation
  // ============================================
  window.addEventListener('load', function() {
    document.body.classList.add('loaded');

    // Trigger initial animations
    const heroElements = document.querySelectorAll('.hero-animate');
    heroElements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('animate-slide-up');
      }, i * 100);
    });
  });

  // ============================================
  // Service Worker Registration (PWA Support)
  // ============================================
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      // Service worker registration would go here
      // navigator.serviceWorker.register('/sw.js');
    });
  }

  // ============================================
  // Export for external use
  // ============================================
  window.ElevationInteriors = {
    openMobileMenu,
    closeMobileMenu,
    openLightbox,
    closeLightbox
  };

})();
