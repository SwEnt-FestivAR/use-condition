/**
 * Site header: logo, the three main tabs and the light/dark switch.
 *
 * The header is built once. Navigation only moves the `aria-current` marker
 * between tabs (`setActive`), and the switch only swaps its icon and label
 * (`setTheme`), so focus is never lost while using the site.
 */
import { h } from '../core/dom.js';
import { buildHash } from '../core/router.js';
import { THEMES } from '../core/theme.js';
import { icon } from './icons.js';

/**
 * Text and icon of the switch: it shows the theme you will get by clicking.
 *
 * @param {string} theme The theme currently shown.
 * @returns {{label: string, iconName: string}}
 */
export function toggleContent(theme) {
  return theme === THEMES.DARK
    ? { label: 'Light mode', iconName: 'sun' }
    : { label: 'Dark mode', iconName: 'moon' };
}

/**
 * Builds the header into its container.
 *
 * @param {Object} options
 * @param {HTMLElement} options.container The <header> element to fill.
 * @param {Array<{id: string, label: string, icon: string}>} options.routes The tabs.
 * @param {string} options.theme The theme at start.
 * @param {Function} options.onToggleTheme Called when the switch is clicked.
 * @returns {{setActive: Function, setTheme: Function}} Update functions.
 */
export function createHeader({ container, routes, theme, onToggleTheme }) {
  const tabLinks = new Map();
  const tabs = routes.map((route) => {
    const link = h(
      'a',
      { class: 'header__tab', href: buildHash(route.id), dataset: { route: route.id } },
      icon(route.icon, 'header__tab-icon'),
      route.label,
    );
    tabLinks.set(route.id, link);
    return h('li', {}, link);
  });

  const toggle = h('button', {
    class: 'theme-toggle',
    type: 'button',
    on: { click: () => onToggleTheme() },
  });

  container.replaceChildren(
    h(
      'div',
      { class: 'header__inner' },
      h(
        'a',
        { class: 'header__brand', href: buildHash(routes[0].id), 'aria-label': 'FestivAR help home' },
        h('img', { src: 'assets/img/logo.svg', alt: '', width: 38, height: 38 }),
        h('span', {}, 'Festiv', h('span', { class: 'header__brand-accent' }, 'AR')),
      ),
      h('nav', { class: 'header__nav', 'aria-label': 'Main' }, h('ul', { class: 'header__tabs' }, tabs)),
      h('div', { class: 'header__toggle-wrap' }, toggle),
    ),
  );

  /** Marks the tab of the current route; no tab is marked for unknown routes. */
  function setActive(routeId) {
    for (const [id, link] of tabLinks) {
      if (id === routeId) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  /** Updates the switch to match the theme now shown. */
  function setTheme(current) {
    const { label, iconName } = toggleContent(current);
    toggle.replaceChildren(icon(iconName), h('span', { class: 'theme-toggle__label' }, label));
    toggle.setAttribute('aria-label', `Switch to ${label.toLowerCase()}`);
    toggle.setAttribute('aria-pressed', String(current === THEMES.DARK));
  }

  setTheme(theme);
  return { setActive, setTheme };
}
