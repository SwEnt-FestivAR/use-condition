/**
 * App screenshot in a phone frame. Clicking it opens the lightbox.
 *
 * Screenshots are exported from the FestivAR Figma file (412 x 915 px) and
 * live in assets/img/screens/. Width and height are set so the page does not
 * jump while images load lazily.
 */
import { h } from '../core/dom.js';
import { openLightbox } from './lightbox.js';

/** Folder of the screenshots, relative to index.html. */
export const SCREENS_PATH = 'assets/img/screens/';

/** Natural size of the exported screens. */
export const SCREEN_SIZE = Object.freeze({ width: 412, height: 915 });

/**
 * Builds the URL of a screenshot.
 *
 * @param {string} name File name without extension, e.g. "sign-in".
 * @returns {string} e.g. "assets/img/screens/sign-in.png".
 */
export function screenshotSrc(name) {
  return `${SCREENS_PATH}${name}.png`;
}

/**
 * Builds a framed, zoomable screenshot.
 *
 * @param {Object} shot
 * @param {string} shot.name File name without extension.
 * @param {string} shot.alt Description of the screen for screen readers.
 * @param {string} [shot.caption] Short caption under the frame.
 * @returns {HTMLElement} A <figure>.
 */
export function createScreenshot({ name, alt, caption }) {
  const src = screenshotSrc(name);
  const image = h('img', {
    src,
    alt,
    loading: 'lazy',
    decoding: 'async',
    width: SCREEN_SIZE.width,
    height: SCREEN_SIZE.height,
  });
  const button = h(
    'button',
    {
      class: 'screenshot__button',
      type: 'button',
      'aria-label': `Enlarge screenshot: ${alt}`,
      on: { click: () => openLightbox({ src, alt, caption }) },
    },
    image,
  );
  return h(
    'figure',
    { class: 'screenshot' },
    button,
    caption && h('figcaption', { class: 'screenshot__caption' }, caption),
  );
}
