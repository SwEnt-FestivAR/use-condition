/**
 * Tests of the content blocks (site/js/components/blocks.js).
 */
import { describe, expect, it } from 'vitest';
import { h } from '../../site/js/core/dom.js';
import { createCallout, createPageIntro, renderBlock, renderBlocks } from '../../site/js/components/blocks.js';

describe('renderBlock()', () => {
  it('renders paragraphs and sub-headings with inline formatting', () => {
    expect(renderBlock({ type: 'p', text: 'A **b**' }).outerHTML).toBe('<p>A <strong>b</strong></p>');
    expect(renderBlock({ type: 'h3', text: 'Title' }).outerHTML).toBe('<h3>Title</h3>');
  });

  it('renders bulleted and numbered lists', () => {
    const ul = renderBlock({ type: 'list', items: ['a', 'b'] });
    expect(ul.tagName).toBe('UL');
    expect(ul.querySelectorAll('li')).toHaveLength(2);
    expect(renderBlock({ type: 'list', ordered: true, items: ['a'] }).tagName).toBe('OL');
  });

  it('renders callouts', () => {
    const node = renderBlock({ type: 'callout', title: 'Tip', text: 'Hello' });
    expect(node.getAttribute('role')).toBe('note');
    expect(node.querySelector('.callout__title').textContent).toBe('Tip');
  });

  it('throws on an unknown block type', () => {
    expect(() => renderBlock({ type: 'video' })).toThrow('Unknown content block type: video');
  });

  it('renders a list of blocks in order', () => {
    const nodes = renderBlocks([
      { type: 'h3', text: 'a' },
      { type: 'p', text: 'b' },
    ]);
    expect(nodes.map((node) => node.tagName)).toEqual(['H3', 'P']);
  });
});

describe('createCallout()', () => {
  it('uses the tip style by default and the warning style on demand', () => {
    expect(createCallout({ text: 'x' }).className).toBe('callout');
    expect(createCallout({ text: 'x', tone: 'warning' }).className).toBe('callout callout--warning');
  });

  it('omits the title when there is none', () => {
    expect(createCallout({ text: 'x' }).querySelector('.callout__title')).toBeNull();
  });
});

describe('createPageIntro()', () => {
  it('renders eyebrow, the only h1, lead and extra nodes', () => {
    const intro = createPageIntro({ eyebrow: 'Legal', title: 'Terms', lead: 'Read **this**' }, [h('span', { id: 'x' })]);
    expect(intro.querySelector('.page-intro__eyebrow').textContent).toBe('Legal');
    expect(intro.querySelectorAll('h1')).toHaveLength(1);
    expect(intro.querySelector('.page-intro__lead strong').textContent).toBe('this');
    expect(intro.querySelector('#x')).not.toBeNull();
  });
});
