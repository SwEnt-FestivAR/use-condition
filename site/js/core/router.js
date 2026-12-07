/**
 * Hash router.
 *
 * URLs look like `#/terms`, `#/roles` or `#/tutorial/tasks`. The first part
 * names the tab (the route), the optional second part names a section of that
 * tab to scroll to (the anchor). Hash URLs need no server rewrite, so every
 * link works on GitHub Pages and can be bookmarked or shared.
 */

/**
 * Splits a location hash into a route id and an optional anchor.
 *
 * @example parseHash('#/tutorial/tasks') // { routeId: 'tutorial', anchor: 'tasks' }
 * @param {string} hash `window.location.hash`, with or without the leading "#".
 * @returns {{routeId: string|null, anchor: string|null}} null parts when absent.
 */
export function parseHash(hash) {
  const path = String(hash || '')
    .replace(/^#/, '')
    .replace(/^\/+|\/+$/g, '');
  if (!path) return { routeId: null, anchor: null };
  const [routeId, ...rest] = path.split('/');
  const anchor = rest.join('/') || null;
  return { routeId: decodeURIComponent(routeId), anchor: anchor && decodeURIComponent(anchor) };
}

/**
 * Builds the hash of a route, optionally pointing at a section.
 *
 * @param {string} routeId The route id, e.g. "roles".
 * @param {string} [anchor] The section id inside that route.
 * @returns {string} e.g. "#/roles" or "#/tutorial/tasks".
 */
export function buildHash(routeId, anchor) {
  return anchor ? `#/${routeId}/${anchor}` : `#/${routeId}`;
}

/**
 * Finds the route matching a hash.
 *
 * @param {Array<{id: string}>} routes The known routes; the first is the default.
 * @param {string} hash The location hash.
 * @returns {{route: Object|null, anchor: string|null, isDefault: boolean}}
 *   `route` is null for an unknown route id; `isDefault` is true when the hash
 *   was empty and the first route was picked.
 */
export function matchRoute(routes, hash) {
  const { routeId, anchor } = parseHash(hash);
  if (routeId === null) return { route: routes[0], anchor: null, isDefault: true };
  const route = routes.find((candidate) => candidate.id === routeId) ?? null;
  return { route, anchor, isDefault: false };
}

/**
 * Starts listening to hash changes.
 *
 * `onNavigate` is called once right away, then on every hash change, with
 * the result of `matchRoute` plus `routeChanged` (false when only the anchor
 * moved inside the same tab, so the page does not need to be rebuilt).
 *
 * @param {Object} options
 * @param {Array<{id: string}>} options.routes The known routes.
 * @param {Window} options.win The window to listen on.
 * @param {Function} options.onNavigate Called with each navigation.
 * @returns {Function} A function that stops the router.
 */
export function startRouter({ routes, win, onNavigate }) {
  let currentId;
  const handle = () => {
    const match = matchRoute(routes, win.location.hash);
    const id = match.route ? match.route.id : null;
    const routeChanged = id !== currentId;
    currentId = id;
    onNavigate({ ...match, routeChanged });
  };
  win.addEventListener('hashchange', handle);
  handle();
  return () => win.removeEventListener('hashchange', handle);
}
