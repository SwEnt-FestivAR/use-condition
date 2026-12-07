/**
 * Tests of the site header and footer (site/js/components/header.js, footer.js).
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { h } from '../../site/js/core/dom.js';
import { createHeader, toggleContent } from '../../site/js/components/header.js';
import { createFooter } from '../../site/js/components/footer.js';
import { ICON_PATHS, icon } from '../../site/js/components/icons.js';
import { SITE } from '../../site/js/content/site.js';

const ROUTES = [
  { id: 'terms', label: 'Terms of Use', icon: 'gavel' },
  { id: 'roles', label: 'Roles', icon: 'badge' },
  { id: 'tutorial', label: 'Tutorial', icon: 'school' },
];

describe('createHeader()', () => {
  let container;
  let onToggleTheme;
  let header;

  beforeEach(() => {
    container = h('header');
    onToggleTheme = vi.fn();
    header = createHeader({ container, routes: ROUTES, theme: 'light', onToggleTheme });
  });

  it('shows one tab per route, in order, with the right links', () => {
    const tabs = [...container.querySelectorAll('.header__tab')];
    expect(tabs.map((tab) => tab.textContent)).toEqual(['Terms of Use', 'Roles', 'Tutorial']);
    expect(tabs.map((tab) => tab.getAttribute('href'))).toEqual(['#/terms', '#/roles', '#/tutorial']);
  });

  it('marks only the active tab', () => {
    header.setActive('roles');
    const current = container.querySelectorAll('[aria-current="page"]');
    expect(current).toHaveLength(1);
    expect(current[0].dataset.route).toBe('roles');

    header.setActive(null);
    expect(container.querySelectorAll('[aria-current="page"]')).toHaveLength(0);
  });

  it('labels the switch with the theme you get by clicking', () => {
    const toggle = container.querySelector('.theme-toggle');
    expect(toggle.textContent).toBe('Dark mode');
    expect(toggle.getAttribute('aria-pressed')).toBe('false');

    header.setTheme('dark');
    expect(toggle.textContent).toBe('Light mode');
    expect(toggle.getAttribute('aria-label')).toBe('Switch to light mode');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
  });

  it('calls onToggleTheme when the switch is clicked', () => {
    container.querySelector('.theme-toggle').click();
    expect(onToggleTheme).toHaveBeenCalledOnce();
  });

  it('links the logo to the first tab', () => {
    expect(container.querySelector('.header__brand').getAttribute('href')).toBe('#/terms');
  });
});

describe('toggleContent()', () => {
  it('offers the opposite theme', () => {
    expect(toggleContent('light')).toEqual({ label: 'Dark mode', iconName: 'moon' });
    expect(toggleContent('dark')).toEqual({ label: 'Light mode', iconName: 'sun' });
  });
});

describe('icon()', () => {
  it('builds a decorative SVG for every known icon', () => {
    for (const name of Object.keys(ICON_PATHS)) {
      const node = icon(name, 'x');
      expect(node.getAttribute('aria-hidden')).toBe('true');
      expect(node.getAttribute('class')).toBe('x');
    }
  });

  it('throws on an unknown icon name', () => {
    expect(() => icon('nope')).toThrow('Unknown icon: nope');
  });
});

describe('createFooter()', () => {
  it('links every tab and the repository, with the year', () => {
    const container = h('footer');
    createFooter({ container, routes: ROUTES, year: 2030 });
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['#/terms', '#/roles', '#/tutorial', SITE.repositoryUrl]);
    expect(container.textContent).toContain('© 2030');
  });

  it('uses the current year by default', () => {
    const container = h('footer');
    createFooter({ container, routes: ROUTES });
    expect(container.textContent).toContain(String(new Date().getFullYear()));
  });
});
