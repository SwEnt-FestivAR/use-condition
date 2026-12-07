/**
 * Integration tests: start the whole site in jsdom and use it like a visitor
 * (site/js/app.js).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ROUTES, startApp } from '../site/js/app.js';
import { THEME_STORAGE_KEY } from '../site/js/core/theme.js';
import { readText } from './helpers/content.js';

let app;

/** Loads the <body> of the real index.html, without its scripts. */
function loadShell() {
  const html = readText('site/index.html');
  const body = html.slice(html.indexOf('<body>') + 6, html.indexOf('</body>'));
  document.body.innerHTML = body.replace(/<script[\s\S]*?<\/script>/g, '');
}

/** Changes the hash and waits for the router to react. */
function navigate(hash) {
  return new Promise((resolve) => {
    window.addEventListener('hashchange', () => resolve(), { once: true });
    window.location.hash = hash;
  });
}

/** Waits for the next animation frame (scrolls are deferred to it). */
const nextFrame = () => new Promise((resolve) => setTimeout(resolve, 50));

const activeTab = () => document.querySelector('.header__tab[aria-current="page"]')?.dataset.route ?? null;

beforeEach(async () => {
  window.localStorage.clear();
  window.scrollTo = vi.fn();
  if (window.location.hash) await navigate('');
  loadShell();
});

afterEach(() => {
  app?.stop();
  app = null;
});

describe('startApp()', () => {
  it('opens on the Terms of Use by default', () => {
    app = startApp({ win: window });
    expect(activeTab()).toBe('terms');
    expect(document.querySelector('#app h1').textContent).toBe('Terms of Use');
    expect(document.title).toBe('Terms of Use · FestivAR Help Center');
  });

  it('has exactly three main tabs', () => {
    app = startApp({ win: window });
    expect(ROUTES.map((route) => route.id)).toEqual(['terms', 'roles', 'tutorial']);
    expect(document.querySelectorAll('.header__tab')).toHaveLength(3);
  });

  it('switches page when a tab is chosen', async () => {
    app = startApp({ win: window });
    await navigate('#/roles');
    expect(activeTab()).toBe('roles');
    expect(document.querySelector('#app h1').textContent).toBe('What each role can do');

    await navigate('#/tutorial');
    expect(activeTab()).toBe('tutorial');
    expect(document.querySelectorAll('#app .chapter').length).toBeGreaterThan(0);
  });

  it('scrolls to the section named in the address, instantly on a new page', async () => {
    const scrollIntoView = vi.fn();
    window.HTMLElement.prototype.scrollIntoView = scrollIntoView;
    app = startApp({ win: window });
    await navigate('#/tutorial/tasks');
    await nextFrame();
    expect(scrollIntoView.mock.contexts.at(-1).id).toBe('tasks');
    expect(scrollIntoView).toHaveBeenLastCalledWith({ block: 'start', behavior: 'instant' });

    // Inside the same page, the move is smooth.
    await navigate('#/tutorial/events');
    await nextFrame();
    expect(scrollIntoView.mock.contexts.at(-1).id).toBe('events');
    expect(scrollIntoView).toHaveBeenLastCalledWith({ block: 'start', behavior: 'smooth' });
    delete window.HTMLElement.prototype.scrollIntoView;
  });

  it('scrolls to the top when opening a page without a section', async () => {
    app = startApp({ win: window });
    await navigate('#/roles');
    await nextFrame();
    expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'instant' });
  });

  it('scrolls at once where requestAnimationFrame is missing', async () => {
    const raf = window.requestAnimationFrame;
    window.requestAnimationFrame = undefined;
    app = startApp({ win: window });
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
    window.requestAnimationFrame = raf;
  });

  it('keeps the page when only the section changes', async () => {
    app = startApp({ win: window });
    await navigate('#/tutorial');
    const page = document.querySelector('#app').firstElementChild;
    await navigate('#/tutorial/events');
    expect(document.querySelector('#app').firstElementChild).toBe(page);
  });

  it('shows a not-found page for an unknown address', async () => {
    app = startApp({ win: window });
    await navigate('#/does-not-exist');
    expect(document.querySelector('#app h1').textContent).toBe('Page not found');
    expect(activeTab()).toBeNull();
  });

  it('toggles and remembers the theme', () => {
    app = startApp({ win: window });
    const start = document.documentElement.dataset.theme;
    document.querySelector('.theme-toggle').click();
    const after = document.documentElement.dataset.theme;
    expect(after).not.toBe(start);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe(after);
  });

  it('starts in the saved theme', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    app = startApp({ win: window });
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.querySelector('.theme-toggle').textContent).toBe('Light mode');
  });

  it('fills the footer', () => {
    app = startApp({ win: window });
    expect(document.querySelectorAll('#app-footer a').length).toBe(ROUTES.length + 1);
  });

  it('uses the default window when none is given', () => {
    app = startApp();
    expect(activeTab()).toBe('terms');
  });
});
