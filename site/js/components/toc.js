/**
 * Table of contents shown beside long pages (Terms, Tutorial).
 *
 * It is a <details> element: always open on wide screens (the CSS hides the
 * toggle behaviour there) and collapsible on phones.
 */
import { h } from '../core/dom.js';
import { buildHash } from '../core/router.js';

/**
 * Builds a table of contents.
 *
 * @param {Object} options
 * @param {string} options.title Heading of the box, e.g. "On this page".
 * @param {string} options.routeId Route the sections belong to, for the links.
 * @param {Array<{id: string, label: string}>} options.items One entry per section.
 * @returns {HTMLDetailsElement} The table of contents.
 */
export function createToc({ title, routeId, items }) {
  const links = items.map((item) =>
    h(
      'li',
      {},
      h('a', { class: 'toc__link', href: buildHash(routeId, item.id), dataset: { target: item.id } }, item.label),
    ),
  );
  return h(
    'details',
    { class: 'toc', open: true },
    h('summary', { class: 'toc__summary' }, title),
    h('nav', { 'aria-label': title }, h('ol', { class: 'toc__list' }, links)),
  );
}

/**
 * Highlights the link of one section in a table of contents.
 *
 * @param {HTMLElement} toc The table of contents.
 * @param {string|null} sectionId The section to highlight, or null for none.
 */
export function setActiveTocItem(toc, sectionId) {
  for (const link of toc.querySelectorAll('.toc__link')) {
    const active = link.dataset.target === sectionId;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
