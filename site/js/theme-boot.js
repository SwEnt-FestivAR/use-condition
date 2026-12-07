/**
 * Theme boot script (classic script, loaded in <head>).
 *
 * Runs before the first paint so the page opens directly in the right theme.
 * It mirrors the rules of js/core/theme.js: a theme saved by the user wins,
 * otherwise the system preference is used. It is kept tiny and dependency
 * free on purpose, since it blocks rendering.
 */
(function bootTheme() {
  var KEY = 'festivar-help-theme';
  var theme = 'light';
  try {
    var saved = window.localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') {
      theme = saved;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme = 'dark';
    }
  } catch (error) {
    // Storage can be blocked (private mode): keep the light theme.
  }
  document.documentElement.setAttribute('data-theme', theme);
})();
