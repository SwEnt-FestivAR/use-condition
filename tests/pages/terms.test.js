/**
 * Tests of the Terms of Use content and tab (site/js/pages/terms-page.js).
 */
import { describe, expect, it, vi } from 'vitest';
import { TERMS } from '../../site/js/content/terms/index.js';
import { formatDate, renderTermsSection, termsPage } from '../../site/js/pages/terms-page.js';
import { wordCount } from '../helpers/content.js';

describe('Terms content', () => {
  it('is long and complete like the terms of a real app', () => {
    expect(TERMS.sections.length).toBeGreaterThanOrEqual(20);
    expect(wordCount(TERMS.sections)).toBeGreaterThan(3500);
  });

  it('covers the topics a real app must cover', () => {
    const ids = TERMS.sections.map((section) => section.id);
    for (const id of ['acceptance', 'eligibility', 'privacy', 'acceptable-use', 'liability', 'termination', 'governing-law', 'contact']) {
      expect(ids).toContain(id);
    }
  });

  it('uses unique, URL-safe section ids', () => {
    const ids = TERMS.sections.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('gives every section a title and at least one block', () => {
    for (const section of TERMS.sections) {
      expect(section.title.length).toBeGreaterThan(3);
      expect(section.blocks.length).toBeGreaterThan(0);
    }
  });

  it('has a valid last-updated date', () => {
    expect(TERMS.lastUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(Number.isNaN(Date.parse(TERMS.lastUpdated))).toBe(false);
  });
});

describe('formatDate()', () => {
  it('formats ISO dates in long English form', () => {
    expect(formatDate('2026-12-07')).toBe('7 December 2026');
    expect(formatDate('2027-01-01')).toBe('1 January 2027');
  });
});

describe('Terms tab', () => {
  it('numbers sections and links them from the table of contents', () => {
    const { element, cleanup } = termsPage.render({ win: window });
    const sections = element.querySelectorAll('.terms-section');
    expect(sections).toHaveLength(TERMS.sections.length);
    expect(sections[0].querySelector('h2').textContent).toBe(`1. ${TERMS.sections[0].title}`);

    const tocLinks = element.querySelectorAll('.toc__link');
    expect(tocLinks).toHaveLength(TERMS.sections.length);
    expect(tocLinks[0].getAttribute('href')).toBe(`#/terms/${TERMS.sections[0].id}`);
    expect(element.querySelectorAll('h1')).toHaveLength(1);
    expect(element.textContent).toContain(`Version ${TERMS.version}`);
    cleanup();
  });

  it('prints the page from the print button', () => {
    const win = { print: vi.fn() };
    const { element } = termsPage.render({ win });
    [...element.querySelectorAll('button')].find((b) => b.textContent.includes('Print')).click();
    expect(win.print).toHaveBeenCalledOnce();
  });

  it('labels each section with its heading for screen readers', () => {
    const section = renderTermsSection({ id: 'x', title: 'X', blocks: [{ type: 'p', text: 'y' }] }, 4);
    expect(section.getAttribute('aria-labelledby')).toBe('x-title');
    expect(section.querySelector('#x-title').textContent).toBe('4. X');
  });
});
