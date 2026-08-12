/**
 * STACKLY LOGISTICS - INTERACTIVE JS CONTROLLER
 * Advanced animations, scroll reveals, 3D tilt effects, shipment tracker, rate calculator & dashboard routing.
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initCounters();
  initTrackingSimulator();
  initRateCalculator();
  initWidgetTabs();
  initTestimonialCarousel();
  initMobileNav();
  initLoginTabs();
  initFormValidation();
  initQuoteForm();
  initScrollProgress();
  initParallaxMedia();
  initInteractiveTilt();
});

/* ==========================================================================
   1. SCROLL REVEAL ENGINE
   ========================================================================== */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');

  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   2. STATS ANIMATED COUNTER ENGINE
   ========================================================================== */
function initCounters() {
  const counterElements = document.querySelectorAll('.stat-number[data-target]');
  if (!counterElements.length) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counterElements.forEach(counter => {
          const target = parseFloat(counter.getAttribute('data-target'));
          const suffix = counter.getAttribute('data-suffix') || '';
          const prefix = counter.getAttribute('data-prefix') || '';
          const decimals = counter.getAttribute('data-decimals') || 0;
          const duration = 2000;
          const stepTime = 20;
          const steps = duration / stepTime;
          let current = 0;
          const increment = target / steps;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            counter.innerText = prefix + (decimals > 0 ? current.toFixed(decimals) : Math.floor(current)) + suffix;
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) observer.observe(statsSection);
}

/* ==========================================================================
   3. SHIPMENT TRACKER SIMULATOR
   ========================================================================== */
function initTrackingSimulator() {
  const trackForms = document.querySelectorAll('.track-form, .quick-track');
  const trackingOutput = document.getElementById('tracking-result-box');

  const mockDatabase = {
    'STK-9042-IN': {
      status: 'In Transit',
      origin: 'Salem Operations Hub (TN)',
      destination: 'Bengaluru Tech Logistics Hub (KA)',
      eta: 'Tomorrow, 10:30 AM',
      carrier: 'Stackly Fleet Truck #STK-408',
      step: 3
    },
    'STK-7711-TN': {
      status: 'Out for Delivery',
      origin: 'Salem Hub, Tamil Nadu',
      destination: 'Chennai Central Freight Port',
      eta: 'Today, 04:15 PM',
      carrier: 'Stackly Express Van #STK-112',
      step: 4
    }
  };

  trackForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      if (!input) return;

      const code = input.value.trim().toUpperCase() || 'STK-9042-IN';

      const details = mockDatabase[code] || {
        status: 'In Transit',
        origin: 'Salem Central Hub, Tamil Nadu',
        destination: 'Regional Delivery Hub',
        eta: '2 Business Days',
        carrier: 'Stackly Logistics Express Freight',
        step: 2
      };

      if (trackingOutput) {
        trackingOutput.style.display = 'block';
        trackingOutput.innerHTML = `
          <div style="background: var(--bg-surface); border: 1px solid var(--accent-amber); padding: 1.5rem; border-radius: var(--radius-md); margin-top: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 1rem;">
              <div>
                <span class="location-badge"><span class="badge-pulse"></span> ${details.status}</span>
                <h4 style="font-family: var(--font-heading); font-size: 1.3rem; margin-top: 0.4rem;">Consignment ID: ${code}</h4>
              </div>
              <div style="text-align: right;">
                <small style="color: var(--text-muted);">Est. Delivery</small>
                <div style="font-weight: 700; color: var(--accent-amber);">${details.eta}</div>
              </div>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0; font-size: 0.9rem;">
              <div><strong>Origin:</strong> ${details.origin}</div>
              <div><strong>Destination:</strong> ${details.destination}</div>
              <div><strong>Carrier:</strong> ${details.carrier}</div>
            </div>
          </div>
        `;
        trackingOutput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}

/* ==========================================================================
   4. FREIGHT RATE CALCULATOR LOGIC
   ========================================================================== */
function initRateCalculator() {
  const calcForm = document.getElementById('rate-calculator-form');
  const priceDisplay = document.getElementById('calculated-price');

  if (!calcForm || !priceDisplay) return;

  const calculateRate = () => {
    const weight = parseFloat(document.getElementById('calc-weight')?.value || 350);
    const mode = document.getElementById('calc-mode')?.value || 'road';
    const distance = parseFloat(document.getElementById('calc-distance')?.value || 280);

    let baseRatePerKm = 2.5; // INR per km
    if (mode === 'air') baseRatePerKm = 8.5;
    if (mode === 'sea') baseRatePerKm = 1.8;
    if (mode === 'express') baseRatePerKm = 5.0;

    let weightMultiplier = 1 + (weight / 500);

    let totalPrice = Math.round((distance * baseRatePerKm * weightMultiplier) + 150);

    priceDisplay.innerText = `₹${totalPrice.toLocaleString('en-IN')}`;
  };

  calcForm.querySelectorAll('input, select').forEach(elem => {
    elem.addEventListener('input', calculateRate);
    elem.addEventListener('change', calculateRate);
  });

  calculateRate();
}

/* ==========================================================================
   5. WIDGET TABS SWITCHER
   ========================================================================== */
function initWidgetTabs() {
  const tabs = document.querySelectorAll('.widget-tab, .search-tab');
  const contents = document.querySelectorAll('.tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const targetId = tab.getAttribute('data-tab');
      if (targetId) {
        contents.forEach(c => c.classList.remove('active'));
        const targetContent = document.getElementById(targetId);
        if (targetContent) targetContent.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   6. TESTIMONIAL CAROUSEL SLIDER
   ========================================================================== */
function initTestimonialCarousel() {
  const testimonials = [
    {
      quote: "Stackly Logistics transformed our supply chain efficiency. Shipments from Salem reach our pan-India distribution centers without a single hour of delay.",
      name: "Ramesh Sundaram",
      role: "Logistics Director, Apex Manufacturing India",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "The 3D tracking visibility and 24/7 Salem control tower give our e-commerce operations absolute peace of mind. Highly recommended team!",
      name: "Priya Venkatesh",
      role: "VP Supply Chain, Nexa Commerce",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
    }
  ];

  let currentIndex = 0;
  const quoteElem = document.getElementById('testi-quote');
  const nameElem = document.getElementById('testi-name');
  const roleElem = document.getElementById('testi-role');
  const avatarElem = document.getElementById('testi-avatar');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');

  if (!quoteElem || !nameElem || !avatarElem) return;

  const updateCard = (index) => {
    const item = testimonials[index];
    quoteElem.innerText = `"${item.quote}"`;
    nameElem.innerText = item.name;
    roleElem.innerText = item.role;
    avatarElem.src = item.avatar;
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
      updateCard(currentIndex);
    });

    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % testimonials.length;
      updateCard(currentIndex);
    });
  }
}

/* ==========================================================================
   7. MOBILE NAVIGATION TOGGLE
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.site-nav');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('expanded');
    });
  }
}

/* ==========================================================================
   8. LOGIN TABS & DASHBOARD ROUTING
   ========================================================================== */
function initLoginTabs() {
  const loginForm = document.getElementById('login-form-submit');

  document.querySelectorAll('.role-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.role-card').forEach((item) => item.classList.remove('active'));
      card.classList.add('active');
      const selectedRole = document.getElementById('selected-role');
      if (selectedRole) selectedRole.value = card.dataset.role;
    });
  });

  document.querySelectorAll('.show-password').forEach((button) => {
    button.addEventListener('click', () => {
      const field = document.getElementById('login-pass');
      if (!field) return;
      field.type = field.type === 'password' ? 'text' : 'password';
      button.classList.toggle('visible');
    });
  });

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email')?.value.toLowerCase() || '';
      const role = document.getElementById('selected-role')?.value;
      if (role === 'admin' || email.includes('admin') || email.includes('dispatch')) {
        window.location.href = 'admin-dashboard.html';
      } else {
        window.location.href = 'client-dashboard.html';
      }
    });
  }
}

/* ==========================================================================
   9. FORM VALIDATION & FEEDBACK
   ========================================================================== */
function initFormValidation() {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msgElem = contactForm.querySelector('.form-message');
      if (msgElem) {
        msgElem.style.color = 'var(--accent-amber)';
        msgElem.innerText = 'Thank you! Your inquiry has been sent to our Salem team. We will respond within 2 hours.';
        contactForm.reset();
      }
    });
  }
}

function initQuoteForm() {
  const form = document.getElementById('get-started-form');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = form.querySelector('.quote-message');
    if (message) message.textContent = 'Request received — our logistics team will contact you shortly.';
    form.reset();
  });
}

/* ==========================================================================
   10. SCROLL PROGRESS, PARALLAX & CARD TILT
   ========================================================================== */
function initScrollProgress() {
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  document.body.appendChild(progress);
  window.addEventListener('scroll', () => {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${height > 0 ? window.scrollY / height : 0})`;
  }, { passive: true });
}

function initParallaxMedia() {
  const media = document.querySelectorAll('.parallax-media');
  if (!media.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.addEventListener('scroll', () => {
    media.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight / 2) * -0.045;
      item.style.setProperty('--parallax-offset', `${offset}px`);
    });
  }, { passive: true });
}

function initInteractiveTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.flip-card, .blog-card, .explore-card, .industry-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const rotateY = ((event.clientX - bounds.left) / bounds.width - .5) * 5;
      const rotateX = ((event.clientY - bounds.top) / bounds.height - .5) * -5;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}
