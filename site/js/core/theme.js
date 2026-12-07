/**
 * Light / dark theme handling.
 *
 * The theme is stored on <html data-theme="light|dark">; every color in the
 * CSS reads from variables keyed on that attribute (see css/tokens.css).
 * A choice made with the header switch is saved in localStorage. Without a
 * saved choice, the operating system preference is used.
 *
 * js/theme-boot.js applies the same rules before the first paint.
 */

export const THEME_STORAGE_KEY = 'festivar-help-theme';

export const THEMES = Object.freeze({ LIGHT: 'light', DARK: 'dark' });

/**
 * Tells whether a value is a known theme.
 *
 * @param {*} value Any value.
 * @returns {boolean} true for "light" or "dark".
 */
export function isTheme(value) {
  return value === THEMES.LIGHT || value === THEMES.DARK;
}

/**
 * Reads the theme saved by the user.
 *
 * @param {Storage} storage Usually `window.localStorage`.
 * @returns {string|null} The saved theme, or null if none or unreadable.
 */
export function readStoredTheme(storage) {
  try {
    const value = storage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

/**
 * Saves the theme chosen by the user. Fails silently if storage is blocked.
 *
 * @param {string} theme "light" or "dark".
 * @param {Storage} storage Usually `window.localStorage`.
 */
export function saveTheme(theme, storage) {
  try {
    storage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private browsing can block storage; the theme then lasts for the visit.
  }
}

/**
 * Reads the operating system preference.
 *
 * @param {Window} win The window, for `matchMedia`.
 * @returns {string} "dark" if the system asks for it, otherwise "light".
 */
export function getSystemTheme(win) {
  const query = win.matchMedia?.('(prefers-color-scheme: dark)');
  return query?.matches ? THEMES.DARK : THEMES.LIGHT;
}

/**
 * Picks the theme to show: the saved one, else the system one.
 *
 * @param {Window} win The window (localStorage and matchMedia).
 * @returns {string} "light" or "dark".
 */
export function resolveTheme(win) {
  return readStoredTheme(win.localStorage) ?? getSystemTheme(win);
}

/**
 * Applies a theme to the document.
 *
 * @param {string} theme "light" or "dark".
 * @param {Document} doc The document to update.
 */
export function applyTheme(theme, doc) {
  doc.documentElement.setAttribute('data-theme', theme);
}

/**
 * Returns the other theme.
 *
 * @param {string} theme The current theme.
 * @returns {string} "dark" for "light", "light" for anything else.
 */
export function nextTheme(theme) {
  return theme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
}
