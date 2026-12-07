/**
 * Lightbox: shows one screenshot large, in a modal <dialog>.
 *
 * A single dialog is created on first use and reused. The native dialog
 * gives focus trapping and closing with Escape for free; a click on the
 * backdrop also closes it.
 */
import { h } from '../core/dom.js';

let dialog = null;

/**
 * Creates the shared dialog and adds it to the page.
 *
 * @returns {HTMLDialogElement} The dialog.
 */
function ensureDialog() {
  if (dialog && dialog.isConnected) return dialog;
  dialog = h(
    'dialog',
    {
      class: 'lightbox',
      'aria-label': 'Screenshot',
      on: {
        // The click target is the dialog itself only when the backdrop is clicked.
        click: (event) => {
          if (event.target === dialog) closeLightbox();
        },
      },
    },
    h('button', { class: 'lightbox__close', type: 'button', 'aria-label': 'Close', on: { click: closeLightbox } }, '×'),
    h('img', { class: 'lightbox__img', alt: '' }),
    h('p', { class: 'lightbox__caption' }),
  );
  document.body.appendChild(dialog);
  return dialog;
}

/**
 * Opens the lightbox on a screenshot.
 *
 * @param {Object} shot
 * @param {string} shot.src Image URL.
 * @param {string} shot.alt Image description.
 * @param {string} [shot.caption] Caption under the image.
 * @returns {HTMLDialogElement} The open dialog.
 */
export function openLightbox({ src, alt, caption = '' }) {
  const box = ensureDialog();
  const image = box.querySelector('.lightbox__img');
  image.setAttribute('src', src);
  image.setAttribute('alt', alt);
  box.querySelector('.lightbox__caption').textContent = caption;
  if (typeof box.showModal === 'function') box.showModal();
  else box.setAttribute('open', '');
  return box;
}

/** Closes the lightbox if it is open. */
export function closeLightbox() {
  if (!dialog) return;
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}
