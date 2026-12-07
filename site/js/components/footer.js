/**
 * Site footer: copyright line and links to each tab and to the app repository.
 */
import { h } from '../core/dom.js';
import { buildHash } from '../core/router.js';
import { SITE } from '../content/site.js';

/**
 * Builds the footer into its container.
 *
 * @param {Object} options
 * @param {HTMLElement} options.container The <footer> element to fill.
 * @param {Array<{id: string, label: string}>} options.routes The tabs to link.
 * @param {number} [options.year] The copyright year, current year by default.
 */
export function createFooter({ container, routes, year = new Date().getFullYear() }) {
  const links = routes.map((route) => h('li', {}, h('a', { href: buildHash(route.id) }, route.label)));
  links.push(
    h(
      'li',
      {},
      h('a', { href: SITE.repositoryUrl, target: '_blank', rel: 'noopener noreferrer' }, 'Source code'),
    ),
  );

  container.replaceChildren(
    h(
      'div',
      { class: 'footer__inner' },
      h('p', {}, `© ${year} ${SITE.publisher}. ${SITE.appName} help center.`),
      h('ul', { class: 'footer__links' }, links),
    ),
  );
}
