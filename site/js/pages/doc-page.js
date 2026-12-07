/**
 * Shared frame of the long pages (Terms and Tutorial): an intro, a table of
 * contents on the side and the sections in the reading column, with the
 * table of contents following the scroll.
 */
import { h } from '../core/dom.js';
import { createToc, setActiveTocItem } from '../components/toc.js';
import { watchSections } from '../components/scroll-spy.js';

/**
 * Builds a document page.
 *
 * @param {Object} options
 * @param {string} options.routeId Route of the page, for the TOC links.
 * @param {HTMLElement} options.intro The page intro block.
 * @param {string} options.tocTitle Title of the table of contents.
 * @param {Array<{id: string, label: string, element: HTMLElement}>} options.sections
 *   The sections, each with the id of its element and its TOC label.
 * @param {Node[]} [options.footer] Nodes added after the sections.
 * @param {Window} options.win The window, for the scroll spy.
 * @returns {{element: HTMLElement, cleanup: Function}} The page and a function
 *   that stops the scroll spy when the page is left.
 */
export function createDocPage({ routeId, intro, tocTitle, sections, footer = [], win }) {
  const toc = createToc({
    title: tocTitle,
    routeId,
    items: sections.map(({ id, label }) => ({ id, label })),
  });

  const element = h(
    'div',
    { class: 'doc-page' },
    intro,
    h(
      'div',
      { class: 'doc-layout' },
      toc,
      h('div', { class: 'doc-content' }, sections.map((section) => section.element), footer),
    ),
  );

  const cleanup = watchSections({
    sections: sections.map((section) => section.element),
    onChange: (id) => setActiveTocItem(toc, id),
    win,
  });

  return { element, cleanup };
}
