/**
 * Tiny DOM helpers used by every component.
 *
 * The site never builds HTML from strings: content is turned into nodes with
 * `h()`, so text is always escaped and no content can inject markup.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Appends children to a node. Strings and numbers become text nodes, arrays
 * are flattened, and null, undefined and false are skipped, which allows
 * `cond && h(...)` inside children lists.
 *
 * @param {Node} parent The node to append to.
 * @param {Array<*>} children The children to append.
 * @returns {Node} The parent, for chaining.
 */
export function appendChildren(parent, children) {
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      parent.appendChild(parent.ownerDocument.createTextNode(String(child)));
    } else {
      parent.appendChild(child);
    }
  }
  return parent;
}

/**
 * Sets attributes, properties and listeners on an element.
 *
 * - `class`: a string or an array of strings (falsy entries are dropped).
 * - `on`: an object of event listeners, e.g. `{ click: fn }`.
 * - `dataset`: an object copied to `data-*` attributes.
 * - `true` sets an empty attribute, `false`/null/undefined skip it.
 *
 * @param {Element} element The element to update.
 * @param {Object} attrs The attributes to apply.
 */
function applyAttributes(element, attrs) {
  for (const [name, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (name === 'class') {
      const classes = Array.isArray(value) ? value.filter(Boolean).join(' ') : value;
      if (classes) element.setAttribute('class', classes);
    } else if (name === 'on') {
      for (const [type, listener] of Object.entries(value)) {
        element.addEventListener(type, listener);
      }
    } else if (name === 'dataset') {
      Object.assign(element.dataset, value);
    } else {
      element.setAttribute(name, value === true ? '' : String(value));
    }
  }
}

/**
 * Creates an HTML element.
 *
 * @example h('a', { href: '#/roles', class: 'link' }, 'Roles')
 * @param {string} tag The tag name.
 * @param {Object} [attrs] Attributes, see `applyAttributes`.
 * @param {...*} children Child nodes or strings.
 * @returns {HTMLElement} The new element.
 */
export function h(tag, attrs = {}, ...children) {
  const element = document.createElement(tag);
  applyAttributes(element, attrs);
  return appendChildren(element, children);
}

/**
 * Creates an SVG element (svg, path, ...), in the SVG namespace.
 *
 * @param {string} tag The SVG tag name.
 * @param {Object} [attrs] Attributes, see `applyAttributes`.
 * @param {...*} children Child SVG nodes.
 * @returns {SVGElement} The new element.
 */
export function svg(tag, attrs = {}, ...children) {
  const element = document.createElementNS(SVG_NS, tag);
  applyAttributes(element, attrs);
  return appendChildren(element, children);
}

/**
 * Removes every child of a node.
 *
 * @param {Node} node The node to empty.
 * @returns {Node} The same node, now empty.
 */
export function clear(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
  return node;
}

/**
 * Turns a label into a URL-safe id: "Tasks & roles!" -> "tasks-roles".
 *
 * @param {string} text Any text.
 * @returns {string} Lower-case words joined by dashes.
 */
export function slugify(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
