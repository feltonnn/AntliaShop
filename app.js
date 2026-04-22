/* ─── SMOOTH SCROLL (Lenis) ─────────────────────────── */
const lenis = new Lenis({
  duration: 1,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 1.0,
  touchMultiplier: 1.5,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

/* anchor links use Lenis scrollTo for the same feel */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -80, duration: 1 });
  });
});

/* ─── NAVIGATION: scroll state ────────────────────── */
const nav = document.getElementById('nav');
lenis.on('scroll', ({ scroll }) => {
  nav.classList.toggle('scrolled', scroll > 80);
});

/* ─── MOBILE MENU ──────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const menuClose  = document.getElementById('menuClose');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

menuClose.addEventListener('click', closeMobileMenu);

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

/* ─── CART DRAWER ──────────────────────────────────── */
const cartBtn     = document.querySelector('.cart-btn');
const cartDrawer  = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose   = document.getElementById('cartClose');

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

/* ─── QTY CONTROLS ─────────────────────────────────── */
document.querySelectorAll('.qty-control').forEach(ctrl => {
  const dec = ctrl.querySelector('button:first-child');
  const inc = ctrl.querySelector('button:last-child');
  const num = ctrl.querySelector('span');

  dec.addEventListener('click', () => {
    const val = parseInt(num.textContent, 10);
    if (val > 1) num.textContent = val - 1;
  });

  inc.addEventListener('click', () => {
    const val = parseInt(num.textContent, 10);
    num.textContent = val + 1;
  });
});

/* ─── FAQ ACCORDION ────────────────────────────────── */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    const answer = btn.nextElementSibling;

    // Close all
    document.querySelectorAll('.faq-q').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.classList.remove('open');
    });

    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      answer.classList.add('open');
    }
  });
});

/* ─── HERO VIDEO FALLBACK ───────────────────────────── */
const heroVideo = document.querySelector('.hero-video');
const heroStatic = document.querySelector('.hero-static-bg');

if (heroVideo) {
  heroVideo.addEventListener('error', () => {
    heroVideo.style.display = 'none';
    heroStatic.style.display = 'block';
  });

  // Lazy-load video only on non-mobile
  if (window.innerWidth <= 768) {
    heroVideo.style.display = 'none';
    heroStatic.style.display = 'block';
  } else {
    heroVideo.play().catch(() => {
      heroVideo.style.display = 'none';
      heroStatic.style.display = 'block';
    });
  }
}

/* ─── SCROLL REVEAL ─────────────────────────────────── */
const revealEls = document.querySelectorAll(
  '.product-card, .guide-card, .vision-card, .feature-split, .ugc-item, .club-split, .faq-item'
);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});

/* ─── ADD TO CART: feedback ─────────────────────────── */
document.querySelectorAll('.product-atc').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const original = btn.textContent;
    btn.textContent = 'Added ✓';
    btn.style.background = '#1a5c1a';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
    }, 1500);

    // Bump cart count
    const counts = document.querySelectorAll('.cart-count, .cart-badge');
    counts.forEach(c => {
      c.textContent = String(parseInt(c.textContent, 10) + 1);
    });
  });
});

/* ─── CLUB ANTLIA FORM ──────────────────────────────── */
const clubForm = document.querySelector('.club-form');
if (clubForm) {
  clubForm.addEventListener('submit', e => {
    e.preventDefault();
    const input = clubForm.querySelector('.club-input');
    const btn   = clubForm.querySelector('button[type="submit"]');
    if (!input.value) return;
    btn.textContent = 'Joined! ✓';
    btn.style.background = '#1a5c1a';
    input.value = '';
    input.placeholder = 'Welcome to Club Antlia';
    input.disabled = true;
  });
}
