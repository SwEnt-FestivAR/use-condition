/**
 * Minimal inline formatting for content strings.
 *
 * Content files are plain JavaScript strings. Two inline marks are supported,
 * enough for legal text and tutorials without pulling in a Markdown parser:
 *
 * - `**bold**`              -> <strong>bold</strong>
 * - `[label](#/roles)`      -> <a href="#/roles">label</a>
 *
 * Links may only point to site routes (`#/...`) or to http(s) URLs; any other
 * target is rendered as plain text, so content can never inject a
 * `javascript:` link.
 */
import { h } from './dom.js';

const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/**
 * Tells whether a link target is allowed in content.
 *
 * @param {string} href The link target.
 * @returns {boolean} true for `#/...` routes and http(s) URLs.
 */
export function isSafeHref(href) {
  return /^#\//.test(href) || /^https?:\/\//.test(href);
}

/**
 * Parses a content string into a list of nodes and strings.
 *
 * @param {string} text Text that may contain `**bold**` and `[label](href)`.
 * @returns {Array<Node|string>} Pieces ready to pass to `h()` as children.
 */
export function richText(text) {
  const pieces = [];
  let last = 0;
  for (const match of String(text).matchAll(TOKEN)) {
    if (match.index > last) pieces.push(text.slice(last, match.index));
    const [whole, bold, label, href] = match;
    if (bold !== undefined) {
      pieces.push(h('strong', {}, bold));
    } else if (isSafeHref(href)) {
      const external = href.startsWith('http');
      pieces.push(
        h('a', { href, target: external && '_blank', rel: external && 'noopener noreferrer' }, label),
      );
    } else {
      pieces.push(label);
    }
    last = match.index + whole.length;
  }
  if (last < text.length) pieces.push(text.slice(last));
  return pieces;
}
