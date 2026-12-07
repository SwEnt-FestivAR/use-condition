/**
 * Application bootstrap: wires the theme, the header, the footer and the
 * router together, and renders the page of the current route.
 *
 * Everything the app needs from the browser (window, document) is passed in,
 * so tests can start the app in jsdom and drive it like a user would.
 */
import { clear } from './core/dom.js';
import { startRouter } from './core/router.js';
import { applyTheme, nextTheme, resolveTheme, saveTheme } from './core/theme.js';
import { createHeader } from './components/header.js';
import { createFooter } from './components/footer.js';
import { termsPage } from './pages/terms-page.js';
import { rolesPage } from './pages/roles-page.js';
import { tutorialPage } from './pages/tutorial-page.js';
import { notFoundPage } from './pages/not-found-page.js';

/** The three main tabs, in header order. The first one is the home page. */
export const ROUTES = Object.freeze([termsPage, rolesPage, tutorialPage]);

/**
 * Scrolls to a section of the current page, or to the top if there is none.
 *
 * The scroll waits one frame, so the new page is laid out first. After a
 * page change it is instant: a smooth scroll started while the page is still
 * loading (fonts, images) can be interrupted and leave the reader at the top.
 * Inside a page already shown (a table of contents click) it is smooth.
 *
 * @param {Document} doc The document.
 * @param {string|null} anchor The id of the section.
 * @param {Window} win The window.
 * @param {boolean} smooth Smooth scroll, for moves inside an already shown page.
 */
function scrollToAnchor(doc, anchor, win, smooth) {
  const behavior = smooth ? 'smooth' : 'instant';
  const run = () => {
    const target = anchor ? doc.getElementById(anchor) : null;
    if (target) target.scrollIntoView?.({ block: 'start', behavior });
    else win.scrollTo?.({ top: 0, behavior });
  };
  if (typeof win.requestAnimationFrame === 'function') win.requestAnimationFrame(run);
  else run();
}

/**
 * Starts the help site.
 *
 * @param {Object} [options]
 * @param {Window} [options.win] The window, `window` by default.
 * @returns {{stop: Function, toggleTheme: Function}} Controls for tests.
 */
export function startApp({ win = window } = {}) {
  const doc = win.document;
  const main = doc.getElementById('app');
  let theme = resolveTheme(win);
  let cleanupPage = () => {};

  applyTheme(theme, doc);

  const toggleTheme = () => {
    theme = nextTheme(theme);
    applyTheme(theme, doc);
    saveTheme(theme, win.localStorage);
    header.setTheme(theme);
  };

  const header = createHeader({
    container: doc.getElementById('app-header'),
    routes: ROUTES,
    theme,
    onToggleTheme: toggleTheme,
  });
  createFooter({ container: doc.getElementById('app-footer'), routes: ROUTES });

  const stopRouter = startRouter({
    routes: ROUTES,
    win,
    onNavigate: ({ route, anchor, routeChanged }) => {
      if (routeChanged) {
        const page = route ?? notFoundPage;
        cleanupPage();
        const { element, cleanup } = page.render({ win });
        cleanupPage = cleanup ?? (() => {});
        clear(main).appendChild(element);
        doc.title = `${page.title} · FestivAR Help Center`;
        header.setActive(route ? route.id : null);
        // Move focus to the new content for keyboard and screen reader users.
        if (!anchor) main.focus({ preventScroll: true });
      }
      scrollToAnchor(doc, anchor, win, !routeChanged);
    },
  });

  return {
    toggleTheme,
    stop() {
      stopRouter();
      cleanupPage();
    },
  };
}
