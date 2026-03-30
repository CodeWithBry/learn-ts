/**
 * theme.js — Dark/Light mode toggle with localStorage persistence
 */

(function ThemeModule() {
  'use strict';

  const STORAGE_KEY = 'ts-mastery-theme';
  const DEFAULT_THEME = 'dark';

  /** Read saved theme or detect system preference */
  function getInitialTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  /** Apply theme to document root */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }

  /** Toggle between dark and light */
  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  }

  /** Initialize theme immediately (before paint) */
  function init() {
    const theme = getInitialTheme();
    applyTheme(theme);

    // Attach toggle button event
    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', toggleTheme);
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
