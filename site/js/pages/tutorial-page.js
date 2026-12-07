/**
 * Tutorial tab: chapters of numbered steps, each with an app screenshot.
 */
import { h } from '../core/dom.js';
import { richText } from '../core/rich-text.js';
import { createCallout, createPageIntro } from '../components/blocks.js';
import { createScreenshot } from '../components/screenshot.js';
import { TUTORIAL } from '../content/tutorial/index.js';
import { createDocPage } from './doc-page.js';

/**
 * Builds one step: number, title, text, optional actions and callout, and
 * its screenshot.
 *
 * @param {Object} step A step from a tutorial chapter.
 * @param {number} number Its position in the chapter, starting at 1.
 * @returns {HTMLElement}
 */
export function renderStep(step, number) {
  return h(
    'div',
    { class: 'step' },
    h(
      'div',
      { class: 'step__text' },
      h('span', { class: 'step__number', 'aria-hidden': 'true' }, String(number)),
      h('h3', { class: 'step__title' }, h('span', { class: 'visually-hidden' }, `Step ${number}: `), step.title),
      h('p', {}, richText(step.text)),
      step.actions && h('ul', { class: 'step__actions' }, step.actions.map((item) => h('li', {}, richText(item)))),
      step.callout && createCallout(step.callout),
    ),
    createScreenshot(step.screenshot),
  );
}

/**
 * Builds a chapter with its heading, audience badge and steps.
 *
 * @param {Object} chapter A chapter from content/tutorial.
 * @returns {HTMLElement} The <section>, with the chapter id.
 */
export function renderChapter(chapter) {
  return h(
    'section',
    { class: 'chapter', id: chapter.id, 'aria-labelledby': `${chapter.id}-title` },
    h(
      'div',
      { class: 'chapter__head' },
      h(
        'div',
        { class: 'chapter__meta' },
        h('span', { class: 'pill' }, `For: ${chapter.audience}`),
        h('span', { class: 'pill pill--outline' }, `${chapter.steps.length} steps`),
      ),
      h('h2', { id: `${chapter.id}-title` }, chapter.title),
      h('p', { class: 'chapter__intro' }, richText(chapter.intro)),
    ),
    chapter.steps.map((step, index) => renderStep(step, index + 1)),
  );
}

export const tutorialPage = {
  id: 'tutorial',
  label: 'Tutorial',
  icon: 'school',
  title: 'How to use FestivAR',

  /**
   * @param {{win: Window}} context
   * @returns {{element: HTMLElement, cleanup: Function}}
   */
  render({ win }) {
    return createDocPage({
      routeId: 'tutorial',
      intro: createPageIntro(TUTORIAL.intro),
      tocTitle: 'Chapters',
      sections: TUTORIAL.chapters.map((chapter) => ({
        id: chapter.id,
        label: chapter.title,
        element: renderChapter(chapter),
      })),
      win,
    });
  },
};
