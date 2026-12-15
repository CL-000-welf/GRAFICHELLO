/**
 * GRAFICHELLO — Script leggero ad alte prestazioni (< 2 KB)
 * 1. Pulizia URL /index.html
 * 2. Gestione accessibile del menu di navigazione mobile
 * 3. Auto-Hover su scroll mobile tramite IntersectionObserver per card e progetti
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Rimuove /index.html dall'URL nella barra degli indirizzi
  if (window.location.pathname.endsWith('/index.html')) {
    const cleanPath = window.location.pathname.replace(/index\.html$/, '');
    window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash);
  }

  // 2. Toggle Menu Mobile
  const menuBtn = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('nav-mobile');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.classList.toggle('is-open', !isExpanded);
    });
  }

  // 3. Auto-Hover su Mobile / Dispositivi Touch durante lo scroll
  const isTouchOrMobile = window.matchMedia('(hover: none), (max-width: 859px)').matches;
  const interactiveCards = document.querySelectorAll('.pillar-card, .project-card, .detail-box');

  if (isTouchOrMobile && interactiveCards.length > 0 && 'IntersectionObserver' in window) {
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Attiva l'effetto hover quando la card attraversa la fascia centrale dello schermo
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
          } else {
            entry.target.classList.remove('is-inview');
          }
        });
      },
      {
        root: null,
        rootMargin: '-22% 0px -22% 0px',
        threshold: 0.15
      }
    );

    interactiveCards.forEach((card) => cardObserver.observe(card));
  }
});
