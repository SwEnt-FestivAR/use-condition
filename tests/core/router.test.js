/**
 * Tests of the hash router (site/js/core/router.js).
 */
import { describe, expect, it, vi } from 'vitest';
import { buildHash, matchRoute, parseHash, startRouter } from '../../site/js/core/router.js';

const ROUTES = [{ id: 'terms' }, { id: 'roles' }, { id: 'tutorial' }];

describe('parseHash()', () => {
  it.each([
    ['', { routeId: null, anchor: null }],
    ['#', { routeId: null, anchor: null }],
    ['#/', { routeId: null, anchor: null }],
    ['#/roles', { routeId: 'roles', anchor: null }],
    ['#/roles/', { routeId: 'roles', anchor: null }],
    ['#/tutorial/tasks', { routeId: 'tutorial', anchor: 'tasks' }],
    ['/tutorial/my-tasks', { routeId: 'tutorial', anchor: 'my-tasks' }],
    ['#/terms/a/b', { routeId: 'terms', anchor: 'a/b' }],
    ['#/terms/caf%C3%A9', { routeId: 'terms', anchor: 'café' }],
  ])('parses %j', (hash, expected) => {
    expect(parseHash(hash)).toEqual(expected);
  });

  it('accepts undefined', () => {
    expect(parseHash(undefined)).toEqual({ routeId: null, anchor: null });
  });
});

describe('buildHash()', () => {
  it('builds route and anchor hashes that parse back', () => {
    expect(buildHash('roles')).toBe('#/roles');
    expect(buildHash('tutorial', 'tasks')).toBe('#/tutorial/tasks');
    expect(parseHash(buildHash('tutorial', 'tasks'))).toEqual({ routeId: 'tutorial', anchor: 'tasks' });
  });
});

describe('matchRoute()', () => {
  it('picks the first route for an empty hash', () => {
    expect(matchRoute(ROUTES, '')).toEqual({ route: ROUTES[0], anchor: null, isDefault: true });
  });

  it('finds a known route with its anchor', () => {
    expect(matchRoute(ROUTES, '#/tutorial/tasks')).toEqual({ route: ROUTES[2], anchor: 'tasks', isDefault: false });
  });

  it('returns a null route for an unknown id', () => {
    expect(matchRoute(ROUTES, '#/nope').route).toBeNull();
  });
});

describe('startRouter()', () => {
  /** A fake window whose hash can be changed by the test. */
  function fakeWin(hash) {
    const listeners = new Set();
    return {
      location: { hash },
      addEventListener: (type, fn) => listeners.add(fn),
      removeEventListener: (type, fn) => listeners.delete(fn),
      go(newHash) {
        this.location.hash = newHash;
        listeners.forEach((fn) => fn());
      },
      listenerCount: () => listeners.size,
    };
  }

  it('reports the current route at once, then each change', () => {
    const win = fakeWin('#/roles');
    const onNavigate = vi.fn();
    startRouter({ routes: ROUTES, win, onNavigate });
    expect(onNavigate).toHaveBeenLastCalledWith(expect.objectContaining({ route: ROUTES[1], routeChanged: true }));

    win.go('#/tutorial');
    expect(onNavigate).toHaveBeenLastCalledWith(expect.objectContaining({ route: ROUTES[2], routeChanged: true }));
  });

  it('flags anchor-only moves as not changing the route', () => {
    const win = fakeWin('#/tutorial');
    const onNavigate = vi.fn();
    startRouter({ routes: ROUTES, win, onNavigate });
    win.go('#/tutorial/tasks');
    expect(onNavigate).toHaveBeenLastCalledWith(
      expect.objectContaining({ route: ROUTES[2], anchor: 'tasks', routeChanged: false }),
    );
  });

  it('stops listening when stopped', () => {
    const win = fakeWin('');
    const stop = startRouter({ routes: ROUTES, win, onNavigate: () => {} });
    expect(win.listenerCount()).toBe(1);
    stop();
    expect(win.listenerCount()).toBe(0);
  });
});
