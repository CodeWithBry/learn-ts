/**
 * nav.js — Navigation behaviors: mobile hamburger, scroll effects
 */

(function NavModule() {
  'use strict';

  function init() {
    const nav = document.getElementById('nav');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    // --- Scroll effect ---
    if (nav) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 20) {
          nav.classList.add('nav--scrolled');
        } else {
          nav.classList.remove('nav--scrolled');
        }
      }, { passive: true });
    }

    // --- Mobile hamburger ---
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', function () {
        const isOpen = navLinks.classList.toggle('is-open');
        hamburger.classList.toggle('is-open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
      });

      // Close menu when a link is clicked
      navLinks.querySelectorAll('.nav__link').forEach(function (link) {
        link.addEventListener('click', function () {
          navLinks.classList.remove('is-open');
          hamburger.classList.remove('is-open');
          hamburger.setAttribute('aria-expanded', 'false');
        });
      });

      // Close menu on outside click
      document.addEventListener('click', function (e) {
        if (!nav.contains(e.target)) {
          navLinks.classList.remove('is-open');
          hamburger.classList.remove('is-open');
          hamburger.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
