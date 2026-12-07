/**
 * Project-wide checks: file size limits, documentation, assets and links.
 * They keep the code base modular and stop broken links from shipping.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { TERMS } from '../../site/js/content/terms/index.js';
import { ROLES, ROLE_NOTES } from '../../site/js/content/roles.js';
import { TUTORIAL } from '../../site/js/content/tutorial/index.js';
import { ROOT, SITE_DIR, internalLinks, listFiles, readText } from '../helpers/content.js';

/** Longest allowed source file, in lines. */
const MAX_LINES = 200;

const sourceFiles = [...listFiles(join(ROOT, 'site')), ...listFiles(join(ROOT, 'tests')), ...listFiles(join(ROOT, 'scripts'))]
  .filter((path) => /\.(js|css|html)$/.test(path));

describe('source files', () => {
  it.each(sourceFiles)('%s is at most 200 lines long', (path) => {
    expect(readText(path).split('\n').length).toBeLessThanOrEqual(MAX_LINES);
  });

  it.each(sourceFiles)('%s starts with a comment explaining it', (path) => {
    const head = readText(path).trimStart();
    const opener = path.endsWith('.html') ? /^<!doctype html>\s*<!--/i : /^\/\*/;
    expect(head).toMatch(opener);
  });
});

describe('index.html', () => {
  const html = readText('site/index.html');

  it('links only to files that exist', () => {
    const refs = [...html.matchAll(/(?:href|src)="([^"#:]+)"/g)].map((m) => m[1]);
    expect(refs.length).toBeGreaterThan(5);
    for (const ref of refs) expect(existsSync(join(SITE_DIR, ref)), ref).toBe(true);
  });

  it('loads every stylesheet of the css folder', () => {
    for (const file of listFiles(join(SITE_DIR, 'css'))) {
      expect(html).toContain(file.replace('site/', ''));
    }
  });

  it('holds the containers the app fills', () => {
    for (const id of ['app-header', 'app', 'app-footer']) expect(html).toContain(`id="${id}"`);
  });
});

describe('screenshots', () => {
  it('are all used by the tutorial (no forgotten files)', () => {
    const used = new Set(TUTORIAL.chapters.flatMap((c) => c.steps.map((s) => `${s.screenshot.name}.png`)));
    const files = listFiles(join(SITE_DIR, 'assets/img/screens')).map((path) => path.split('/').pop());
    expect(files.filter((file) => !used.has(file))).toEqual([]);
  });
});

describe('internal links in content', () => {
  /** Every section id each route can scroll to. */
  const anchors = {
    terms: new Set(TERMS.sections.map((s) => s.id)),
    roles: new Set([...ROLES.map((r) => r.id), 'permission-table', 'good-to-know']),
    tutorial: new Set(TUTORIAL.chapters.map((c) => c.id)),
  };
  const links = internalLinks([TERMS, ROLES, ROLE_NOTES, TUTORIAL]);

  it('exist', () => {
    expect(links.length).toBeGreaterThan(5);
  });

  it.each(links)('%s points to an existing tab and section', (link) => {
    const [, routeId, anchor] = link.split('/');
    expect(Object.keys(anchors)).toContain(routeId);
    if (anchor) expect(anchors[routeId].has(anchor), `${anchor} in ${routeId}`).toBe(true);
  });
});
