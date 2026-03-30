/**
 * home.js — Hero code animation (typewriter effect)
 */

(function HomeModule() {
  'use strict';

  // The demo code shown in the hero's code window
  const HERO_CODE = [
    { text: '// TypeScript adds types to JavaScript\n', cls: 'token-comment' },
    { text: 'interface ', cls: 'token-keyword' },
    { text: 'User ', cls: 'token-type' },
    { text: '{\n', cls: 'token-punctuation' },
    { text: '  name', cls: 'token-variable' },
    { text: ': ', cls: 'token-punctuation' },
    { text: 'string', cls: 'token-keyword' },
    { text: ';\n', cls: 'token-punctuation' },
    { text: '  age', cls: 'token-variable' },
    { text: ': ', cls: 'token-punctuation' },
    { text: 'number', cls: 'token-keyword' },
    { text: ';\n', cls: 'token-punctuation' },
    { text: '  role', cls: 'token-variable' },
    { text: ': ', cls: 'token-punctuation' },
    { text: "'admin' | 'user'", cls: 'token-string' },
    { text: ';\n', cls: 'token-punctuation' },
    { text: '}\n\n', cls: 'token-punctuation' },
    { text: 'function ', cls: 'token-keyword' },
    { text: 'greet', cls: 'token-function' },
    { text: '(', cls: 'token-punctuation' },
    { text: 'user', cls: 'token-variable' },
    { text: ': ', cls: 'token-punctuation' },
    { text: 'User', cls: 'token-type' },
    { text: '): ', cls: 'token-punctuation' },
    { text: 'string ', cls: 'token-keyword' },
    { text: '{\n', cls: 'token-punctuation' },
    { text: '  return ', cls: 'token-keyword' },
    { text: '`Hello, ${', cls: 'token-string' },
    { text: 'user', cls: 'token-variable' },
    { text: '.', cls: 'token-string' },
    { text: 'name', cls: 'token-variable' },
    { text: '}!`', cls: 'token-string' },
    { text: ';\n', cls: 'token-punctuation' },
    { text: '}\n\n', cls: 'token-punctuation' },
    { text: 'const ', cls: 'token-keyword' },
    { text: 'dev', cls: 'token-variable' },
    { text: ': ', cls: 'token-punctuation' },
    { text: 'User', cls: 'token-type' },
    { text: ' = ', cls: 'token-operator' },
    { text: '{\n', cls: 'token-punctuation' },
    { text: "  name", cls: 'token-variable' },
    { text: ': ', cls: 'token-punctuation' },
    { text: "'Alice'", cls: 'token-string' },
    { text: ',\n', cls: 'token-punctuation' },
    { text: '  age', cls: 'token-variable' },
    { text: ': ', cls: 'token-punctuation' },
    { text: '30', cls: 'token-number' },
    { text: ',\n', cls: 'token-punctuation' },
    { text: '  role', cls: 'token-variable' },
    { text: ': ', cls: 'token-punctuation' },
    { text: "'admin'", cls: 'token-string' },
    { text: '\n', cls: '' },
    { text: '};\n\n', cls: 'token-punctuation' },
    { text: 'console', cls: 'token-variable' },
    { text: '.', cls: 'token-punctuation' },
    { text: 'log', cls: 'token-function' },
    { text: '(', cls: 'token-punctuation' },
    { text: 'greet', cls: 'token-function' },
    { text: '(', cls: 'token-punctuation' },
    { text: 'dev', cls: 'token-variable' },
    { text: '));', cls: 'token-punctuation' },
    { text: ' // Hello, Alice!', cls: 'token-comment' },
  ];

  /** Build highlighted spans one token at a time with a typewriter delay */
  function animateCode(container, tokens) {
    let tokenIndex = 0;

    function renderNextToken() {
      if (tokenIndex >= tokens.length) return;

      const token = tokens[tokenIndex++];
      const span = document.createElement('span');
      span.className = token.cls;
      span.textContent = token.text;
      container.appendChild(span);

      // Vary speed by character count for a natural feel
      const delay = Math.max(15, token.text.length * 18);
      setTimeout(renderNextToken, delay);
    }

    // Start with slight delay so page has settled
    setTimeout(renderNextToken, 600);
  }

  function init() {
    const heroCode = document.getElementById('heroCode');
    if (heroCode) {
      animateCode(heroCode, HERO_CODE);
    }

    // Intersection Observer — animate cards on scroll
    const cards = document.querySelectorAll('.why__card, .roadmap__level');
    if ('IntersectionObserver' in window && cards.length) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'translateY(0)';
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      cards.forEach(function (card, i) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(24px)';
        card.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
        observer.observe(card);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
