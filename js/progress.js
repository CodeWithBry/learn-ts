/**
 * progress.js — Lesson progress tracking with localStorage
 */

const Progress = (function () {
  'use strict';

  const STORAGE_KEY = 'ts-mastery-progress';

  /** Load all completed lesson IDs from localStorage */
  function load() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  }

  /** Save progress object back to localStorage */
  function save(progress) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // localStorage may be unavailable (private browsing, storage full)
    }
  }

  /** Mark a lesson as complete */
  function markComplete(lessonId) {
    const progress = load();
    progress[lessonId] = true;
    save(progress);
  }

  /** Mark a lesson as incomplete */
  function markIncomplete(lessonId) {
    const progress = load();
    delete progress[lessonId];
    save(progress);
  }

  /** Check if a lesson is complete */
  function isComplete(lessonId) {
    return !!load()[lessonId];
  }

  /** Get count of completed lessons */
  function countCompleted() {
    return Object.keys(load()).length;
  }

  /** Toggle completion for a lesson */
  function toggle(lessonId) {
    if (isComplete(lessonId)) {
      markIncomplete(lessonId);
      return false;
    } else {
      markComplete(lessonId);
      return true;
    }
  }

  /** Reset all progress */
  function reset() {
    localStorage.removeItem(STORAGE_KEY);
  }

  return { load, markComplete, markIncomplete, isComplete, countCompleted, toggle, reset };
})();
