/**
 * Tests of the inline formatting of content strings (site/js/core/rich-text.js).
 */
import { describe, expect, it } from 'vitest';
import { h } from '../../site/js/core/dom.js';
import { isSafeHref, richText } from '../../site/js/core/rich-text.js';

/** Renders rich text into a paragraph, to inspect the result as DOM. */
const render = (text) => h('p', {}, richText(text));

describe('richText()', () => {
  it('returns plain text unchanged', () => {
    expect(richText('Hello world')).toEqual(['Hello world']);
  });

  it('turns **bold** into <strong>', () => {
    const p = render('Tap **Sign in** now');
    expect(p.querySelector('strong').textContent).toBe('Sign in');
    expect(p.textContent).toBe('Tap Sign in now');
  });

  it('turns internal links into same-tab links', () => {
    const link = render('See [roles](#/roles).').querySelector('a');
    expect(link.getAttribute('href')).toBe('#/roles');
    expect(link.hasAttribute('target')).toBe(false);
  });

  it('opens external links in a new tab, safely', () => {
    const link = render('[repo](https://github.com/x)').querySelector('a');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('renders links with an unsafe target as plain text', () => {
    const p = render('[click](javascript:alert(1))');
    expect(p.querySelector('a')).toBeNull();
    expect(p.textContent).toContain('click');
  });

  it('handles several marks in one string', () => {
    const p = render('**A** then [B](#/terms) then **C**');
    expect(p.querySelectorAll('strong')).toHaveLength(2);
    expect(p.querySelectorAll('a')).toHaveLength(1);
    expect(p.textContent).toBe('A then B then C');
  });
});

describe('isSafeHref()', () => {
  it.each([
    ['#/terms', true],
    ['https://example.org', true],
    ['http://example.org', true],
    ['javascript:alert(1)', false],
    ['data:text/html,x', false],
    ['#top', false],
  ])('%s -> %s', (href, expected) => {
    expect(isSafeHref(href)).toBe(expected);
  });
});
