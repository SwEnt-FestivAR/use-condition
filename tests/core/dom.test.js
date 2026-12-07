/**
 * Tests of the DOM helpers (site/js/core/dom.js).
 */
import { describe, expect, it, vi } from 'vitest';
import { appendChildren, clear, h, slugify, svg } from '../../site/js/core/dom.js';

describe('h()', () => {
  it('creates an element with attributes and text children', () => {
    const link = h('a', { href: '#/roles', title: 'Roles' }, 'Go to ', 'roles');
    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('#/roles');
    expect(link.getAttribute('title')).toBe('Roles');
    expect(link.textContent).toBe('Go to roles');
  });

  it('escapes text instead of parsing it as HTML', () => {
    const node = h('p', {}, '<img src=x onerror=alert(1)>');
    expect(node.querySelector('img')).toBeNull();
    expect(node.textContent).toBe('<img src=x onerror=alert(1)>');
  });

  it('joins class arrays and drops falsy classes', () => {
    expect(h('div', { class: ['a', false, 'b', null] }).className).toBe('a b');
    expect(h('div', { class: [false] }).hasAttribute('class')).toBe(false);
  });

  it('handles boolean attributes, dataset and skipped values', () => {
    const node = h('details', { open: true, hidden: false, title: null, dataset: { route: 'terms' } });
    expect(node.getAttribute('open')).toBe('');
    expect(node.hasAttribute('hidden')).toBe(false);
    expect(node.hasAttribute('title')).toBe(false);
    expect(node.dataset.route).toBe('terms');
  });

  it('attaches event listeners from the "on" attribute', () => {
    const onClick = vi.fn();
    const button = h('button', { on: { click: onClick } }, 'Click');
    button.click();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('flattens nested children and skips null, undefined and false', () => {
    const list = h('ul', {}, [h('li', {}, 'a'), [h('li', {}, 'b')]], null, undefined, false, 3);
    expect(list.querySelectorAll('li')).toHaveLength(2);
    expect(list.textContent).toBe('ab3');
  });
});

describe('svg()', () => {
  it('creates elements in the SVG namespace', () => {
    const icon = svg('svg', { viewBox: '0 0 24 24' }, svg('path', { d: 'M0 0' }));
    expect(icon.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(icon.firstChild.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(icon.getAttribute('viewBox')).toBe('0 0 24 24');
  });
});

describe('appendChildren() and clear()', () => {
  it('appends then removes every child', () => {
    const parent = h('div');
    appendChildren(parent, ['a', h('span'), 'b']);
    expect(parent.childNodes).toHaveLength(3);
    expect(clear(parent)).toBe(parent);
    expect(parent.childNodes).toHaveLength(0);
  });
});

describe('slugify()', () => {
  it.each([
    ['Tasks & roles!', 'tasks-roles'],
    ["Fête de l'Asso", 'fete-de-l-asso'],
    ['  Many   spaces  ', 'many-spaces'],
    ['Already-a-slug', 'already-a-slug'],
  ])('turns %j into %j', (input, expected) => {
    expect(slugify(input)).toBe(expected);
  });
});
