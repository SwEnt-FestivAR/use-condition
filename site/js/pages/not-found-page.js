/**
 * Page shown for an unknown address, e.g. an old or mistyped link.
 */
import { h } from '../core/dom.js';
import { createPageIntro } from '../components/blocks.js';

export const notFoundPage = {
  id: 'not-found',
  title: 'Page not found',

  /** @returns {{element: HTMLElement}} */
  render() {
    const element = h(
      'div',
      { class: 'not-found' },
      createPageIntro({
        eyebrow: 'Error 404',
        title: 'Page not found',
        lead: 'This page does not exist. It may have moved, or the link may be mistyped.',
      }),
      h('a', { class: 'button', href: '#/tutorial' }, 'Go to the tutorial'),
    );
    return { element };
  },
};
