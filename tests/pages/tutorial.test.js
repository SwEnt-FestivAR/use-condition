/**
 * Tests of the Tutorial content and tab (site/js/pages/tutorial-page.js).
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { TUTORIAL } from '../../site/js/content/tutorial/index.js';
import { renderChapter, renderStep, tutorialPage } from '../../site/js/pages/tutorial-page.js';
import { screenshotSrc } from '../../site/js/components/screenshot.js';
import { SITE_DIR } from '../helpers/content.js';

const allSteps = TUTORIAL.chapters.flatMap((chapter) => chapter.steps);

describe('Tutorial content', () => {
  it('uses unique, URL-safe chapter ids', () => {
    const ids = TUTORIAL.chapters.map((chapter) => chapter.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('gives every chapter a title, an audience, an intro and steps', () => {
    for (const chapter of TUTORIAL.chapters) {
      expect(chapter.title).toBeTruthy();
      expect(chapter.audience).toBeTruthy();
      expect(chapter.intro).toBeTruthy();
      expect(chapter.steps.length).toBeGreaterThan(0);
    }
  });

  it('illustrates every step with a screenshot that exists, described for screen readers', () => {
    for (const step of allSteps) {
      expect(step.title).toBeTruthy();
      expect(step.text).toBeTruthy();
      expect(step.screenshot.alt.length).toBeGreaterThan(10);
      expect(existsSync(join(SITE_DIR, screenshotSrc(step.screenshot.name))), step.screenshot.name).toBe(true);
    }
  });
});

describe('Tutorial tab', () => {
  it('renders every chapter with its steps and a table of contents', () => {
    const { element, cleanup } = tutorialPage.render({ win: window });
    expect(element.querySelectorAll('.chapter')).toHaveLength(TUTORIAL.chapters.length);
    expect(element.querySelectorAll('.step')).toHaveLength(allSteps.length);
    expect(element.querySelectorAll('.toc__link')).toHaveLength(TUTORIAL.chapters.length);
    expect(element.querySelectorAll('img')).toHaveLength(allSteps.length);
    cleanup();
  });

  it('renders a step with its number, actions and callout', () => {
    const step = renderStep(
      {
        title: 'Do it',
        text: 'Tap **Go**',
        actions: ['First', 'Second'],
        callout: { text: 'Careful', tone: 'warning' },
        screenshot: { name: 'sign-in', alt: 'Sign-in screen' },
      },
      3,
    );
    expect(step.querySelector('.step__number').textContent).toBe('3');
    expect(step.querySelector('h3').textContent).toBe('Step 3: Do it');
    expect(step.querySelectorAll('.step__actions li')).toHaveLength(2);
    expect(step.querySelector('.callout--warning')).not.toBeNull();
  });

  it('renders a minimal step without actions or callout', () => {
    const step = renderStep({ title: 'T', text: 'x', screenshot: { name: 'n', alt: 'a' } }, 1);
    expect(step.querySelector('.step__actions')).toBeNull();
    expect(step.querySelector('.callout')).toBeNull();
  });

  it('shows the audience and the number of steps of a chapter', () => {
    const chapter = renderChapter(TUTORIAL.chapters[0]);
    expect(chapter.id).toBe(TUTORIAL.chapters[0].id);
    expect(chapter.textContent).toContain(`For: ${TUTORIAL.chapters[0].audience}`);
    expect(chapter.textContent).toContain(`${TUTORIAL.chapters[0].steps.length} steps`);
  });
});
