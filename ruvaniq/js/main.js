/* ============================================
   RUVANIQ — Main JavaScript
   All interactivity for the luxury eCommerce site
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initAnnouncementBar();
  initNavigation();
  initScrollAnimations();
  initSpotlightStage();
  initProductGallery();
  initQuantitySelector();
  initSizeSelector();
  initColorSelector();
  initAccordion();
  initNewsletterForm();
  initHeaderScroll();
  initMobileFilters();
  initImageZoom();
});

/* -------------------------------------------
   Announcement Bar
   ------------------------------------------- */
function initAnnouncementBar() {
  const bar = document.querySelector('.announcement-bar');
  const closeBtn = bar?.querySelector('.close-bar');
  const nav = document.querySelector('.luxury-nav');

  if (!bar || !closeBtn) return;

  nav?.classList.add('has-announcement');

  closeBtn.addEventListener('click', () => {
    bar.classList.add('hidden');
    nav?.classList.remove('has-announcement');
  });
}

/* -------------------------------------------
   Navigation
   ------------------------------------------- */
function initNavigation() {
  const toggle = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const body = document.body;

  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    mobileNav.classList.toggle('active');
    body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      mobileNav.classList.remove('active');
      body.style.overflow = '';
    });
  });
}

/* -------------------------------------------
   Header Scroll Behavior
   ------------------------------------------- */
function initHeaderScroll() {
  const nav = document.querySelector('.luxury-nav');
  if (!nav) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });
}

/* -------------------------------------------
   Scroll Animations (Intersection Observer)
   ------------------------------------------- */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if (!elements.length) return;

  // Respect reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* -------------------------------------------
   Couture Spotlight Stage Parallax
   ------------------------------------------- */
function initSpotlightStage() {
  const stage = document.querySelector('.spotlight-stage-composition');
  if (!stage) return;

  const mainPanel = stage.querySelector('.main-couture-panel');
  const card1 = stage.querySelector('.floating-card--1');
  const card2 = stage.querySelector('.floating-card--2');
  const card3 = stage.querySelector('.floating-card--3');

  const cards = [card1, card2, card3];
  cards.forEach(card => {
    if (!card) return;
    card.addEventListener('mouseenter', () => {
      card.classList.add('is-hovered');
    });
    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-hovered');
      card.style.transform = '';
    });
  });

  // Subtle interactive parallax hover effect on desktop
  stage.addEventListener('mousemove', (e) => {
    // Disable active calculations on touchscreen devices to save battery/performance
    if (window.innerWidth < 768) return;

    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5

    // Dynamic transforms that combine mouse position
    if (mainPanel) {
      mainPanel.style.transform = `rotateY(${-5 + x * 8}deg) rotateX(${y * -6}deg) translateZ(10px) translate(${x * 12}px, ${y * 12}px)`;
    }
    
    if (card1) {
      const isHovered = card1.classList.contains('is-hovered');
      const scale = isHovered ? 1.05 : 1;
      const lift = isHovered ? -12 : 0;
      card1.style.transform = `rotateY(${15 + x * 12}deg) rotateX(${y * -8}deg) translateZ(-30px) translate(${x * -18}px, ${y * -18}px) translateY(${lift}px) scale(${scale})`;
    }
    
    if (card2) {
      const isHovered = card2.classList.contains('is-hovered');
      const scale = isHovered ? 1.05 : 1;
      const lift = isHovered ? -12 : 0;
      card2.style.transform = `rotateY(${-12 + x * -12}deg) rotateX(${y * 8}deg) translateZ(40px) translate(${x * 24}px, ${y * 24}px) translateY(${lift}px) scale(${scale})`;
    }
    
    if (card3) {
      const isHovered = card3.classList.contains('is-hovered');
      const scale = isHovered ? 1.05 : 1;
      const lift = isHovered ? -12 : 0;
      card3.style.transform = `rotateY(${10 + x * 10}deg) rotateX(${y * -6}deg) translateZ(20px) translate(${x * -14}px, ${y * -14}px) translateY(${lift}px) scale(${scale})`;
    }
  });

  stage.addEventListener('mouseleave', () => {
    // Return smoothly to CSS keyframe floating baselines
    if (mainPanel) mainPanel.style.transform = '';
    if (card1) {
      card1.classList.remove('is-hovered');
      card1.style.transform = '';
    }
    if (card2) {
      card2.classList.remove('is-hovered');
      card2.style.transform = '';
    }
    if (card3) {
      card3.classList.remove('is-hovered');
      card3.style.transform = '';
    }
  });
}

/* -------------------------------------------
   Product Gallery (Product Page)
   ------------------------------------------- */
function initProductGallery() {
  const mainImage = document.querySelector('.gallery-main img');
  const thumbs = document.querySelectorAll('.gallery-thumb');

  if (!mainImage || !thumbs.length) return;

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      // Update main image
      const newSrc = thumb.querySelector('img')?.getAttribute('data-full') ||
                     thumb.querySelector('img')?.src;
      if (newSrc) {
        mainImage.src = newSrc;
      }

      // Update active state
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });
}

/* -------------------------------------------
   Image Zoom (Product Page)
   ------------------------------------------- */
function initImageZoom() {
  const galleryMain = document.querySelector('.gallery-main');

  if (!galleryMain) return;

  const img = galleryMain.querySelector('img');
  if (!img) return;

  galleryMain.addEventListener('mousemove', (e) => {
    const rect = galleryMain.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    img.style.transformOrigin = `${x}% ${y}%`;
  });

  galleryMain.addEventListener('mouseleave', () => {
    img.style.transformOrigin = 'center center';
  });
}

/* -------------------------------------------
   Quantity Selector
   ------------------------------------------- */
function initQuantitySelector() {
  const selectors = document.querySelectorAll('.quantity-selector');

  selectors.forEach(selector => {
    const minusBtn = selector.querySelector('.qty-minus');
    const plusBtn = selector.querySelector('.qty-plus');
    const valueEl = selector.querySelector('.qty-value');

    if (!minusBtn || !plusBtn || !valueEl) return;

    let qty = parseInt(valueEl.textContent) || 1;

    minusBtn.addEventListener('click', () => {
      if (qty > 1) {
        qty--;
        valueEl.textContent = qty;
      }
    });

    plusBtn.addEventListener('click', () => {
      if (qty < 10) {
        qty++;
        valueEl.textContent = qty;
      }
    });
  });
}

/* -------------------------------------------
   Size Selector
   ------------------------------------------- */
function initSizeSelector() {
  const pills = document.querySelectorAll('.size-pill');

  pills.forEach(pill => {
    if (pill.classList.contains('disabled')) return;

    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });
}

/* -------------------------------------------
   Color Selector
   ------------------------------------------- */
function initColorSelector() {
  const swatches = document.querySelectorAll('.color-swatch');

  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      swatches.forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
    });
  });
}

/* -------------------------------------------
   Accordion (Product Details)
   ------------------------------------------- */
function initAccordion() {
  const items = document.querySelectorAll('.accordion-item');

  items.forEach(item => {
    const header = item.querySelector('.accordion-header');
    if (!header) return;

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all
      items.forEach(i => i.classList.remove('active'));

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* -------------------------------------------
   Newsletter Form
   ------------------------------------------- */
function initNewsletterForm() {
  const forms = document.querySelectorAll('.newsletter-form');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const input = form.querySelector('input[type="email"]');
      const button = form.querySelector('button');

      if (!input || !input.value) return;

      // Simulate submission
      const originalText = button.textContent;
      button.textContent = 'SUBSCRIBED ✓';
      button.style.background = '#25d366';
      input.value = '';

      setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
      }, 3000);
    });
  });
}

/* -------------------------------------------
   Mobile Filters (Collection Page)
   ------------------------------------------- */
function initMobileFilters() {
  const toggleBtn = document.querySelector('.mobile-filter-toggle');
  const sidebar = document.querySelector('.filter-sidebar');

  if (!toggleBtn || !sidebar) return;

  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    toggleBtn.textContent = sidebar.classList.contains('active')
      ? 'Hide Filters'
      : 'Show Filters';
  });

  // Filter group toggles
  const filterGroups = document.querySelectorAll('.filter-group h4');
  filterGroups.forEach(header => {
    header.addEventListener('click', () => {
      header.parentElement.classList.toggle('open');
    });
  });
}

/* -------------------------------------------
   Contact Form
   ------------------------------------------- */
document.addEventListener('submit', (e) => {
  if (e.target.classList.contains('contact-form')) {
    e.preventDefault();

    const btn = e.target.querySelector('.btn');
    if (btn) {
      const originalText = btn.textContent;
      btn.textContent = 'MESSAGE SENT ✓';
      btn.style.background = '#25d366';
      btn.style.borderColor = '#25d366';

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.borderColor = '';
        e.target.reset();
      }, 3000);
    }
  }
});
