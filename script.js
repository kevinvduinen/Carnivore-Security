/* ================================================
   CARNIVORE SECURITY — script.js
   ================================================ */

(function () {
  'use strict';

  /* ------------------------------------------------
     HAMBURGER MENU
  ------------------------------------------------ */
  const hamburger   = document.getElementById('hamburger');
  const mobielMenu  = document.getElementById('mobiel-menu');
  const menuLinks   = mobielMenu ? mobielMenu.querySelectorAll('.mobiel-menu__link, .mobiel-menu__cta') : [];

  function menuOpenen() {
    hamburger.classList.add('is-actief');
    mobielMenu.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobielMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function menuSluiten() {
    hamburger.classList.remove('is-actief');
    mobielMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobielMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (hamburger && mobielMenu) {
    hamburger.addEventListener('click', function () {
      const isOpen = mobielMenu.classList.contains('is-open');
      isOpen ? menuSluiten() : menuOpenen();
    });

    menuLinks.forEach(function (link) {
      link.addEventListener('click', menuSluiten);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') menuSluiten();
    });
  }

  /* ------------------------------------------------
     HEADER — SCROLL SCHADUW
  ------------------------------------------------ */
  const header = document.getElementById('header');

  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 20) {
        header.style.borderBottomColor = 'rgba(255,255,255,0.08)';
      } else {
        header.style.borderBottomColor = '';
      }
    }, { passive: true });
  }

  /* ------------------------------------------------
     SCROLL-ANIMATIES (Intersection Observer)
  ------------------------------------------------ */
  const fadeEls = document.querySelectorAll(
    '.dienst, .waarom__punt, .over-ons__tekst, .over-ons__kenmerk, .contact__blok, .hero__stat'
  );

  fadeEls.forEach(function (el) {
    el.classList.add('fade-in');
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-zichtbaar');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    /* Fallback voor oudere browsers */
    fadeEls.forEach(function (el) {
      el.classList.add('is-zichtbaar');
    });
  }

  /* ------------------------------------------------
     ACTIEVE NAVIGATIE-LINK BIJ SCROLLEN
  ------------------------------------------------ */
  const secties     = document.querySelectorAll('section[id]');
  const navLinks    = document.querySelectorAll('.nav__link');

  function actiefNavLink() {
    let huidig = '';

    secties.forEach(function (sectie) {
      const top = sectie.offsetTop - 100;
      if (window.scrollY >= top) {
        huidig = sectie.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.style.color = '';
      if (link.getAttribute('href') === '#' + huidig) {
        link.style.color = 'var(--wit)';
      }
    });
  }

  window.addEventListener('scroll', actiefNavLink, { passive: true });

})();
