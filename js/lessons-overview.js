/**
 * lessons-overview.js
 * Renders the lessons overview grid with cards, progress, and level sections.
 */

(function LessonsOverviewModule() {
  'use strict';

  /* ============================================================
     LESSON MANIFEST  (mirrors the ids in lessons.js)
  ============================================================ */
  const LESSONS = [
    // BEGINNER
    {
      id: 'what-is-typescript',
      title: 'What is TypeScript?',
      desc: 'Understand what TypeScript is, how it differs from JavaScript, and why the industry adopted it.',
      level: 'beginner',
      readTime: '5 min',
      number: 1
    },
    {
      id: 'installation-setup',
      title: 'Installation & Setup',
      desc: 'Install TypeScript, create your first tsconfig.json, and set up a productive development workflow.',
      level: 'beginner',
      readTime: '8 min',
      number: 2
    },
    {
      id: 'basic-types',
      title: 'Basic Types',
      desc: 'Master primitives, arrays, tuples, any, unknown, never, and void — the building blocks of the type system.',
      level: 'beginner',
      readTime: '10 min',
      number: 3
    },
    {
      id: 'functions',
      title: 'Functions & Typing',
      desc: 'Type function parameters, return values, optional/default args, rest params, and overloads.',
      level: 'beginner',
      readTime: '10 min',
      number: 4
    },
    {
      id: 'interfaces-vs-types',
      title: 'Interfaces vs Type Aliases',
      desc: 'Learn the differences between interface and type, when to use each, and how they compose.',
      level: 'beginner',
      readTime: '12 min',
      number: 5
    },
    // INTERMEDIATE
    {
      id: 'union-intersection',
      title: 'Union & Intersection Types',
      desc: 'Combine types with | and & to model "one of many" and "all of" scenarios precisely.',
      level: 'intermediate',
      readTime: '10 min',
      number: 6
    },
    {
      id: 'type-narrowing',
      title: 'Type Narrowing',
      desc: 'Use typeof, instanceof, truthiness checks, and custom type guards to refine union types safely.',
      level: 'intermediate',
      readTime: '12 min',
      number: 7
    },
    {
      id: 'generics',
      title: 'Generics',
      desc: 'Write reusable, type-safe code with generic functions, classes, interfaces, and constraints.',
      level: 'intermediate',
      readTime: '15 min',
      number: 8
    },
    {
      id: 'enums',
      title: 'Enums',
      desc: 'Define named constant sets with numeric and string enums, and learn modern alternatives.',
      level: 'intermediate',
      readTime: '8 min',
      number: 9
    },
    {
      id: 'type-assertions',
      title: 'Type Assertions',
      desc: 'Use the as keyword and non-null assertion operator safely to tell TypeScript what you know.',
      level: 'intermediate',
      readTime: '8 min',
      number: 10
    },
    {
      id: 'modules',
      title: 'Modules & Imports',
      desc: 'Master ES modules in TypeScript: named exports, default exports, type-only imports, and barrel files.',
      level: 'intermediate',
      readTime: '10 min',
      number: 11
    },
    // ADVANCED
    {
      id: 'advanced-generics',
      title: 'Advanced Generics',
      desc: 'Unlock keyof constraints, conditional generics, the builder pattern, and complex type-safe APIs.',
      level: 'advanced',
      readTime: '18 min',
      number: 12
    },
    {
      id: 'utility-types',
      title: 'Utility Types',
      desc: 'Master Partial, Required, Pick, Omit, Record, Exclude, Extract, ReturnType, and more.',
      level: 'advanced',
      readTime: '15 min',
      number: 13
    },
    {
      id: 'type-inference',
      title: 'Type Inference',
      desc: 'Understand how TypeScript infers types, when to use as const, and controlling type widening.',
      level: 'advanced',
      readTime: '10 min',
      number: 14
    },
    {
      id: 'conditional-types',
      title: 'Conditional Types',
      desc: 'Write type-level if/else logic with T extends Condition ? A : B and the infer keyword.',
      level: 'advanced',
      readTime: '15 min',
      number: 15
    },
    {
      id: 'mapped-types',
      title: 'Mapped Types',
      desc: 'Transform types by mapping over keys — build Readonly, Partial, Getters, and custom transformations.',
      level: 'advanced',
      readTime: '15 min',
      number: 16
    },
    {
      id: 'declaration-files',
      title: 'Declaration Files',
      desc: 'Write .d.ts files, augment existing modules, and declare global types for JavaScript libraries.',
      level: 'advanced',
      readTime: '12 min',
      number: 17
    },
    {
      id: 'typescript-apis',
      title: 'TypeScript with APIs',
      desc: 'Model API responses, build a generic HTTP client, and handle errors with full type safety.',
      level: 'advanced',
      readTime: '15 min',
      number: 18
    },
  ];

  const LEVEL_META = {
    beginner: {
      label: 'Beginner',
      number: '01',
      desc: 'Foundations — types, functions, and interfaces.',
      anchor: 'beginner'
    },
    intermediate: {
      label: 'Intermediate',
      number: '02',
      desc: 'Power features — generics, narrowing, and modules.',
      anchor: 'intermediate'
    },
    advanced: {
      label: 'Advanced',
      number: '03',
      desc: 'Expert patterns — mapped types, utility types, and APIs.',
      anchor: 'advanced'
    }
  };

  /* ============================================================
     RENDER
  ============================================================ */

  function render() {
    const completed  = Progress.load();
    const totalDone  = Object.keys(completed).length;
    const total      = LESSONS.length;
    const pct        = Math.round((totalDone / total) * 100);

    // Progress strip
    const progressText = document.getElementById('progressText');
    const progressFill = document.getElementById('progressFill');
    if (progressText) progressText.textContent = `${totalDone} / ${total} completed`;
    if (progressFill) progressFill.style.width = `${pct}%`;

    // Hero stats
    const heroStats = document.getElementById('heroStats');
    if (heroStats) {
      heroStats.innerHTML = `
        <div class="lessons-hero__stat">
          <span class="lessons-hero__stat-number">${total}</span>
          <span class="lessons-hero__stat-label">Lessons</span>
        </div>
        <div class="lessons-hero__stat-divider"></div>
        <div class="lessons-hero__stat">
          <span class="lessons-hero__stat-number">3</span>
          <span class="lessons-hero__stat-label">Levels</span>
        </div>
        <div class="lessons-hero__stat-divider"></div>
        <div class="lessons-hero__stat">
          <span class="lessons-hero__stat-number">${totalDone}</span>
          <span class="lessons-hero__stat-label">Completed</span>
        </div>
        <div class="lessons-hero__stat-divider"></div>
        <div class="lessons-hero__stat">
          <span class="lessons-hero__stat-number">${pct}%</span>
          <span class="lessons-hero__stat-label">Progress</span>
        </div>
      `;
    }

    // Lessons container
    const container = document.getElementById('lessonsContainer');
    if (!container) return;

    const levels = ['beginner', 'intermediate', 'advanced'];

    container.innerHTML = levels.map(function (level) {
      const meta        = LEVEL_META[level];
      const levelLessons = LESSONS.filter(function (l) { return l.level === level; });
      const levelDone   = levelLessons.filter(function (l) { return !!completed[l.id]; }).length;

      return `
        <section class="level-section level-section--${level}" id="${meta.anchor}">
          <div class="level-section__header">
            <span class="level-section__number">${meta.number}</span>
            <div class="level-section__info">
              <h2 class="level-section__title">${meta.label}</h2>
              <p class="level-section__desc">${meta.desc}</p>
            </div>
            <span class="level-section__badge">${levelDone}/${levelLessons.length} done</span>
          </div>

          <div class="lessons-grid">
            ${levelLessons.map(function (lesson) {
              const isDone = !!completed[lesson.id];
              return `
                <a href="lessons.html#${lesson.id}"
                   class="lesson-card ${isDone ? 'lesson-card--done' : ''}"
                   data-lesson-id="${lesson.id}">
                  <div class="lesson-card__top">
                    <span class="lesson-card__number">${String(lesson.number).padStart(2, '0')}</span>
                    <span class="lesson-card__check">${isDone ? '✓' : ''}</span>
                  </div>
                  <h3 class="lesson-card__title">${lesson.title}</h3>
                  <p class="lesson-card__desc">${lesson.desc}</p>
                  <div class="lesson-card__footer">
                    <span class="lesson-card__time">⏱ ${lesson.readTime}</span>
                    <span class="lesson-card__arrow">→</span>
                  </div>
                </a>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('');

    // Animate cards in view
    animateCards();
  }

  /* ── Scroll animation ─ */
  function animateCards() {
    if (!('IntersectionObserver' in window)) return;

    const cards = document.querySelectorAll('.lesson-card');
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
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    );

    cards.forEach(function (card, i) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = `opacity 0.45s ease ${(i % 5) * 0.07}s, transform 0.45s ease ${(i % 5) * 0.07}s`;
      observer.observe(card);
    });
  }

  /* ── Reset progress ─ */
  function setupResetButton() {
    const btn = document.getElementById('resetProgressBtn');
    if (!btn) return;

    btn.addEventListener('click', function () {
      if (confirm('Reset all lesson progress? This cannot be undone.')) {
        Progress.reset();
        render();
      }
    });
  }

  /* ── Scroll to anchor from index page (e.g. lessons.html#beginner) ─ */
  function handleAnchor() {
    const hash = window.location.hash.slice(1);
    if (!hash) return;

    // If the hash matches a lesson id, redirect to the lesson reader
    const isLessonId = ['what-is-typescript','installation-setup','basic-types','functions',
      'interfaces-vs-types','union-intersection','type-narrowing','generics','enums',
      'type-assertions','modules','advanced-generics','utility-types','type-inference',
      'conditional-types','mapped-types','declaration-files','typescript-apis'].includes(hash);

    if (isLessonId) {
      window.location.href = 'lessons.html#' + hash;
      return;
    }

    // Otherwise scroll to level anchor
    const target = document.getElementById(hash);
    if (target) {
      setTimeout(function () {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    }
  }

  function init() {
    render();
    setupResetButton();
    handleAnchor();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
