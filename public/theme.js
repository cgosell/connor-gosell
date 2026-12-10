// Theme: honors saved choice, otherwise the OS setting. Loaded in <head> so there is no flash.
(function () {
  var root = document.documentElement;
  var saved;
  try {
    saved = localStorage.getItem('theme');
  } catch (e) {}
  if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;

  function current() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.hidden = false;
    var sync = function () {
      btn.setAttribute('aria-pressed', current() === 'dark' ? 'true' : 'false');
    };
    sync();
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
      sync();
    });
  });
})();
