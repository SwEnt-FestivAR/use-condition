/**
 * Tests of the light/dark theme logic (site/js/core/theme.js).
 */
import { describe, expect, it } from 'vitest';
import {
  THEME_STORAGE_KEY,
  applyTheme,
  getSystemTheme,
  isTheme,
  nextTheme,
  readStoredTheme,
  resolveTheme,
  saveTheme,
} from '../../site/js/core/theme.js';

/** A Map-backed fake of localStorage. */
function fakeStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
  };
}

/** A storage that throws, like Safari private mode used to. */
const blockedStorage = {
  getItem() {
    throw new Error('blocked');
  },
  setItem() {
    throw new Error('blocked');
  },
};

/** A fake window with a given system preference. */
const fakeWin = (prefersDark, storage = fakeStorage()) => ({
  localStorage: storage,
  matchMedia: () => ({ matches: prefersDark }),
});

describe('isTheme() and nextTheme()', () => {
  it('accepts only light and dark', () => {
    expect(isTheme('light')).toBe(true);
    expect(isTheme('dark')).toBe(true);
    expect(isTheme('blue')).toBe(false);
    expect(isTheme(null)).toBe(false);
  });

  it('flips between light and dark', () => {
    expect(nextTheme('light')).toBe('dark');
    expect(nextTheme('dark')).toBe('light');
  });
});

describe('stored theme', () => {
  it('reads a valid saved theme', () => {
    expect(readStoredTheme(fakeStorage({ [THEME_STORAGE_KEY]: 'dark' }))).toBe('dark');
  });

  it('ignores a missing or invalid value', () => {
    expect(readStoredTheme(fakeStorage())).toBeNull();
    expect(readStoredTheme(fakeStorage({ [THEME_STORAGE_KEY]: 'neon' }))).toBeNull();
  });

  it('survives blocked storage', () => {
    expect(readStoredTheme(blockedStorage)).toBeNull();
    expect(() => saveTheme('dark', blockedStorage)).not.toThrow();
  });

  it('saves the theme under the shared key', () => {
    const storage = fakeStorage();
    saveTheme('dark', storage);
    expect(storage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });
});

describe('resolveTheme()', () => {
  it('follows the system when nothing is saved', () => {
    expect(resolveTheme(fakeWin(true))).toBe('dark');
    expect(resolveTheme(fakeWin(false))).toBe('light');
  });

  it('prefers the saved choice over the system', () => {
    const storage = fakeStorage({ [THEME_STORAGE_KEY]: 'light' });
    expect(resolveTheme(fakeWin(true, storage))).toBe('light');
  });

  it('defaults to light without matchMedia', () => {
    expect(getSystemTheme({})).toBe('light');
  });
});

describe('applyTheme()', () => {
  it('sets data-theme on <html>', () => {
    applyTheme('dark', document);
    expect(document.documentElement.dataset.theme).toBe('dark');
    applyTheme('light', document);
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
