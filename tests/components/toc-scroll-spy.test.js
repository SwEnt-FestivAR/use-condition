/**
 * Tests of the table of contents and the scroll spy
 * (site/js/components/toc.js, scroll-spy.js).
 */
import { describe, expect, it, vi } from 'vitest';
import { h } from '../../site/js/core/dom.js';
import { createToc, setActiveTocItem } from '../../site/js/components/toc.js';
import { watchSections } from '../../site/js/components/scroll-spy.js';

const ITEMS = [
  { id: 'one', label: 'One' },
  { id: 'two', label: 'Two' },
];

describe('createToc()', () => {
  it('lists every item with a link to its section', () => {
    const toc = createToc({ title: 'Contents', routeId: 'terms', items: ITEMS });
    expect(toc.tagName).toBe('DETAILS');
    expect(toc.open).toBe(true);
    expect(toc.querySelector('summary').textContent).toBe('Contents');
    const links = [...toc.querySelectorAll('a')];
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['#/terms/one', '#/terms/two']);
  });

  it('highlights exactly one item', () => {
    const toc = createToc({ title: 'Contents', routeId: 'terms', items: ITEMS });
    setActiveTocItem(toc, 'two');
    const active = toc.querySelectorAll('.is-active');
    expect(active).toHaveLength(1);
    expect(active[0].getAttribute('aria-current')).toBe('location');
    setActiveTocItem(toc, null);
    expect(toc.querySelectorAll('.is-active')).toHaveLength(0);
    expect(toc.querySelectorAll('[aria-current]')).toHaveLength(0);
  });
});

describe('watchSections()', () => {
  /** A controllable IntersectionObserver double. */
  function fakeObserverWindow() {
    const instances = [];
    class FakeObserver {
      constructor(callback) {
        this.callback = callback;
        this.observed = [];
        this.disconnect = vi.fn();
        instances.push(this);
      }
      observe(target) {
        this.observed.push(target);
      }
    }
    return { win: { IntersectionObserver: FakeObserver }, instances };
  }

  it('does nothing without IntersectionObserver', () => {
    const stop = watchSections({ sections: [h('section')], onChange: vi.fn(), win: {} });
    expect(() => stop()).not.toThrow();
  });

  it('does nothing without sections', () => {
    const { win, instances } = fakeObserverWindow();
    watchSections({ sections: [], onChange: vi.fn(), win });
    expect(instances).toHaveLength(0);
  });

  it('reports the top-most visible section', () => {
    const { win, instances } = fakeObserverWindow();
    const sections = [h('section', { id: 'a' }), h('section', { id: 'b' }), h('section', { id: 'c' })];
    const onChange = vi.fn();
    const stop = watchSections({ sections, onChange, win });
    const observer = instances[0];
    expect(observer.observed).toEqual(sections);

    observer.callback([
      { target: sections[2], isIntersecting: true },
      { target: sections[1], isIntersecting: true },
    ]);
    expect(onChange).toHaveBeenLastCalledWith('b');

    observer.callback([{ target: sections[1], isIntersecting: false }]);
    expect(onChange).toHaveBeenLastCalledWith('c');

    stop();
    expect(observer.disconnect).toHaveBeenCalled();
  });

  it('does not report when nothing is visible', () => {
    const { win, instances } = fakeObserverWindow();
    const onChange = vi.fn();
    const section = h('section', { id: 'a' });
    watchSections({ sections: [section], onChange, win });
    instances[0].callback([{ target: section, isIntersecting: false }]);
    expect(onChange).not.toHaveBeenCalled();
  });
});
