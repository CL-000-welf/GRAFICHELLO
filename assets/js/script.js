/**
 * GRAFICHELLO — Vanilla JS ad alte prestazioni (< 1.5 KB)
 * 1. Rimuove /index.html dall'URL
 * 2. Gestisce apertura/chiusura overlay menu CORE • / HOME
 * 3. Attiva automaticamente l'effetto hover sulle card durante lo scroll su mobile
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Pulizia URL /index.html
  if (window.location.pathname.endsWith('/index.html')) {
    const cleanPath = window.location.pathname.replace(/index\.html$/, '');
    window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash);
  }

  // 2. Toggle Menu Overlay (CORE / HOME)
  const toggle = document.getElementById('menuToggle');
  const overlay = document.getElementById('menuOverlay');
  const text = document.getElementById('triggerText');

  if (toggle && overlay && text) {
    const setMenuState = (open) => {
      overlay.classList.toggle('active', open);
      document.body.classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      toggle.setAttribute('aria-expanded', String(open));
      text.textContent = open ? 'HOME' : 'CORE';
    };

    toggle.addEventListener('click', () => {
      const isOpen = overlay.classList.contains('active');
      setMenuState(!isOpen);
    });

    // Chiudi overlay cliccando su una voce o premendo ESC
    overlay.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('active')) {
        setMenuState(false);
      }
    });
  }

  // 3. Auto-Hover su Mobile / Touch durante lo scorrimento
  const isMobileOrTouch = window.matchMedia('(hover: none), (max-width: 992px)').matches;
  const cards = document.querySelectorAll('.cmyk-card, .brutal-card');

  if (isMobileOrTouch && cards.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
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
        threshold: 0.2
      }
    );

    cards.forEach((card) => observer.observe(card));
  }
});
