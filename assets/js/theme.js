(function () {
  'use strict';

  var root = document.documentElement;

  /* Color theme toggle -------------------------------------------------- */
  var toggle = document.querySelector('[data-theme-toggle]');

  function updateToggleLabel() {
    if (!toggle) return;
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    toggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    toggle.setAttribute('title', 'Switch to ' + next + ' theme');
  }

  if (toggle) {
    updateToggleLabel();
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('restart-theme', next);
      } catch (e) {
        /* storage can be disabled - the toggle still works for this visit */
      }
      updateToggleLabel();
    });
  }

  /* Mobile navigation --------------------------------------------------- */
  var nav = document.querySelector('.nav');
  var navToggle = document.querySelector('.nav__toggle');

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a') && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  /* Footer year --------------------------------------------------------- */
  var year = new Date().getFullYear();
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = year;
  });
})();
