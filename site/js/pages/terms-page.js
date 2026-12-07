/**
 * Terms of Use tab.
 *
 * Shows the numbered sections of the Terms with a table of contents, the
 * version and the date of the last update, and a print button.
 */
import { h } from '../core/dom.js';
import { createPageIntro, renderBlocks } from '../components/blocks.js';
import { TERMS } from '../content/terms/index.js';
import { createDocPage } from './doc-page.js';

/**
 * Formats an ISO date for display, e.g. "2026-12-07" -> "7 December 2026".
 *
 * @param {string} isoDate A date in YYYY-MM-DD form.
 * @returns {string} The date in long English form.
 */
export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  // UTC avoids the date moving by one day in time zones behind UTC.
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Builds one numbered section of the Terms.
 *
 * @param {Object} section `{ id, title, blocks }` from the content files.
 * @param {number} number Its position, starting at 1.
 * @returns {HTMLElement} The <section>.
 */
export function renderTermsSection(section, number) {
  return h(
    'section',
    { class: 'terms-section', id: section.id, 'aria-labelledby': `${section.id}-title` },
    h('h2', { id: `${section.id}-title` }, h('span', { class: 'terms-section__number' }, `${number}.`), ' ', section.title),
    renderBlocks(section.blocks),
  );
}

export const termsPage = {
  id: 'terms',
  label: 'Terms of Use',
  icon: 'gavel',
  title: 'Terms of Use',

  /**
   * @param {{win: Window}} context
   * @returns {{element: HTMLElement, cleanup: Function}}
   */
  render({ win }) {
    const meta = h(
      'div',
      { class: 'terms-meta' },
      h('span', { class: 'pill' }, `Version ${TERMS.version}`),
      h('span', { class: 'pill pill--outline' }, `Last updated: ${formatDate(TERMS.lastUpdated)}`),
    );

    const sections = TERMS.sections.map((section, index) => ({
      id: section.id,
      label: `${index + 1}. ${section.title}`,
      element: renderTermsSection(section, index + 1),
    }));

    const actions = h(
      'div',
      { class: 'terms-actions' },
      h('button', { class: 'button button--ghost', type: 'button', on: { click: () => win.print() } }, 'Print these Terms'),
      h('a', { class: 'button', href: '#/roles' }, 'See what each role can do'),
    );

    return createDocPage({
      routeId: 'terms',
      intro: createPageIntro(TERMS.intro, [meta]),
      tocTitle: 'Contents',
      sections,
      footer: [actions],
      win,
    });
  },
};
