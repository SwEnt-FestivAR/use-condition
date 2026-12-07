/**
 * Content blocks shared by the pages: page intro, paragraphs, lists and
 * callouts. Content files describe blocks as plain objects; this module turns
 * them into DOM nodes.
 *
 * Supported block shapes:
 *   { type: 'p', text }                  a paragraph
 *   { type: 'h3', text }                 a sub-heading
 *   { type: 'list', items, ordered? }    a list; items are strings
 *   { type: 'callout', title?, text, tone? }  tone: 'tip' (default) or 'warning'
 */
import { h } from '../core/dom.js';
import { richText } from '../core/rich-text.js';

/**
 * Builds the intro shown at the top of every tab.
 *
 * @param {Object} intro
 * @param {string} intro.eyebrow Small label above the title.
 * @param {string} intro.title Page title (the only <h1> of the page).
 * @param {string} intro.lead One or two sentences under the title.
 * @param {Node[]} [extra] Extra nodes under the lead (badges, meta...).
 * @returns {HTMLElement} The intro block.
 */
export function createPageIntro({ eyebrow, title, lead }, extra = []) {
  return h(
    'div',
    { class: 'page-intro' },
    h('span', { class: 'page-intro__eyebrow' }, eyebrow),
    h('h1', {}, title),
    h('p', { class: 'page-intro__lead' }, richText(lead)),
    extra,
  );
}

/**
 * Builds a callout box.
 *
 * @param {Object} callout
 * @param {string} [callout.title] Bold first line.
 * @param {string} callout.text Body text.
 * @param {string} [callout.tone] "tip" or "warning".
 * @returns {HTMLElement} The callout, with role "note".
 */
export function createCallout({ title, text, tone = 'tip' }) {
  return h(
    'div',
    { class: ['callout', tone === 'warning' && 'callout--warning'], role: 'note' },
    title && h('strong', { class: 'callout__title' }, title),
    h('p', {}, richText(text)),
  );
}

/**
 * Builds one content block.
 *
 * @param {Object} block A block object, see the module comment.
 * @returns {HTMLElement} The block node.
 * @throws {Error} For an unknown block type, so content mistakes fail tests.
 */
export function renderBlock(block) {
  switch (block.type) {
    case 'p':
      return h('p', {}, richText(block.text));
    case 'h3':
      return h('h3', {}, richText(block.text));
    case 'list':
      return h(
        block.ordered ? 'ol' : 'ul',
        {},
        block.items.map((item) => h('li', {}, richText(item))),
      );
    case 'callout':
      return createCallout(block);
    default:
      throw new Error(`Unknown content block type: ${block.type}`);
  }
}

/**
 * Builds a list of content blocks.
 *
 * @param {Object[]} blocks The blocks.
 * @returns {HTMLElement[]} The block nodes, in order.
 */
export function renderBlocks(blocks) {
  return blocks.map(renderBlock);
}
