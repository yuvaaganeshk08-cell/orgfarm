/*
  ═══════════════════════════════════════════════════════
  OrgFarm — Script.js
  Shared JavaScript for all non-FarmQuest pages.

  Contents:
  0. Auth guard  (redirects to Login if no token)
  1. Scroll-reveal animation (Intersection Observer)
  2. Navbar shrink/scroll effect
  3. Session greeting (shows user name if logged in)
  4. Smooth anchor scrolling
  5. Active nav link highlighting
  6. Logout helper
  ═══════════════════════════════════════════════════════
*/


/* ═══════════════════════════════════════════════════════
   0. AUTH GUARD
   Every page that loads Script.js is protected.
   If no token exists → redirect immediately.
   If token exists → verify with backend silently;
   on 401 → clear storage and redirect to login.
   Login.html is excluded so it never redirects itself.
   ═══════════════════════════════════════════════════════ */
(function authGuard() {
  // Don't protect the login page itself
  const currentPage = window.location.pathname.split('/').pop().toLowerCase();
  if (currentPage === 'login.html') return;

  const token = localStorage.getItem('token');

  // No token at all — kick to login immediately
  if (!token) {
    window.location.href = 'Login.html';
    return;
  }

  // Token exists — verify with backend (silent background check)
  fetch('https://orgfarm-backend.onrender.com/api/auth/profile', {
    headers: { 'Authorization': token },
  })
    .then((res) => {
      if (!res.ok) {
        // Token invalid or expired
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('orgfarm_session');
        sessionStorage.removeItem('orgfarm_session');
        window.location.href = 'Login.html';
      }
    })
    .catch(() => {
      // Network error — fail open (don't kick user if server is temporarily down)
      console.warn('[OrgFarm] Auth profile check failed — server may be offline.');
    });
})();


/* ═══════════════════════════════════════════════════════
   1. SCROLL-REVEAL ANIMATION
   Elements with class .reveal-on-scroll, .history-card,
   or .benefit-card animate in when they enter the viewport.
   ═══════════════════════════════════════════════════════ */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.reveal-on-scroll, .history-card, .benefit-card, .flip-card'
  );

  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  targets.forEach((el) => observer.observe(el));
}


/* ═══════════════════════════════════════════════════════
   2. NAVBAR SCROLL EFFECT
   Adds .scrolled class to <header> when page scrolls down.
   CSS can use this to intensify the glass effect.
   ═══════════════════════════════════════════════════════ */
function initNavbarScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  let lastScrollY = 0;

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;

    if (currentY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScrollY = currentY;
  }, { passive: true });
}


/* ═══════════════════════════════════════════════════════
   3. SESSION GREETING
   If a user is logged in (session in storage), show a small
   greeting in the navbar (replaces Sign In link with name).
   ═══════════════════════════════════════════════════════ */
function initSessionGreeting() {
  const session =
    JSON.parse(localStorage.getItem('orgfarm_session') || 'null') ||
    JSON.parse(sessionStorage.getItem('orgfarm_session') || 'null');

  if (!session || !session.loggedIn) return;

  // Find the login link and replace with a greeting + logout
  const loginLink = document.querySelector('a.nav-login');
  if (loginLink) {
    const firstName = session.name.split(' ')[0];
    loginLink.textContent = `👋 ${firstName}`;
    loginLink.href = '#';
    loginLink.title = 'Click to sign out';
    loginLink.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm('Sign out of OrgFarm?')) logout();
    });
  }
}


/* ═══════════════════════════════════════════════════════
   6. LOGOUT HELPER
   Clears all auth data and redirects to the login page.
   Call logout() from any button or link on any page.
   ═══════════════════════════════════════════════════════ */
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('orgfarm_session');
  sessionStorage.removeItem('orgfarm_session');
  window.location.href = 'Login.html';
}


/* ═══════════════════════════════════════════════════════
   4. SMOOTH ANCHOR SCROLLING
   Enhances default browser anchor behaviour with a smooth
   offset scroll that accounts for the fixed navbar.
   ═══════════════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navbarHeight = document.querySelector('header')?.offsetHeight || 68;
      const targetY     = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;

      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });
}


/* ═══════════════════════════════════════════════════════
   5. ACTIVE NAV LINK HIGHLIGHTING
   If the current page filename matches a nav link, add
   the .active class (useful for pages that don't self-mark).
   ═══════════════════════════════════════════════════════ */
function initActiveNavLink() {
  const normalizePageName = (value) => {
    const cleaned = (value || '').split('?')[0].split('#')[0];
    const page = cleaned.split('/').pop();
    return (page && page.trim() ? page : 'index.html').toLowerCase();
  };

  const currentPage = normalizePageName(window.location.pathname);
  const navLinks = Array.from(document.querySelectorAll('.navbar ul li a:not(.nav-login)'))
    .filter((link) => /\.html(?:[?#].*)?$/i.test(link.getAttribute('href') || ''));

  if (!navLinks.length) return;

  navLinks.forEach((link) => {
    const linkPage = normalizePageName(link.getAttribute('href') || '');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }

    link.addEventListener('click', () => {
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    });
  });
}


/* ═══════════════════════════════════════════════════════
   INIT — Run everything when the DOM is ready
   ═══════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initNavbarScroll();
  initSessionGreeting();
  initSmoothScroll();
  initActiveNavLink();
});