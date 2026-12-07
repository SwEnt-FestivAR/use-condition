/**
 * Tests of the screenshot frame and the lightbox
 * (site/js/components/screenshot.js, lightbox.js).
 */
import { afterEach, describe, expect, it } from 'vitest';
import { createScreenshot, screenshotSrc, SCREEN_SIZE } from '../../site/js/components/screenshot.js';
import { closeLightbox, openLightbox } from '../../site/js/components/lightbox.js';

afterEach(() => {
  closeLightbox();
  document.body.replaceChildren();
});

describe('createScreenshot()', () => {
  const shot = { name: 'sign-in', alt: 'Sign-in screen', caption: 'Sign in' };

  it('shows a lazy image with its size, alt text and caption', () => {
    const figure = createScreenshot(shot);
    const img = figure.querySelector('img');
    expect(img.getAttribute('src')).toBe('assets/img/screens/sign-in.png');
    expect(img.getAttribute('alt')).toBe('Sign-in screen');
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(Number(img.getAttribute('width'))).toBe(SCREEN_SIZE.width);
    expect(Number(img.getAttribute('height'))).toBe(SCREEN_SIZE.height);
    expect(figure.querySelector('figcaption').textContent).toBe('Sign in');
  });

  it('omits the caption when there is none', () => {
    expect(createScreenshot({ name: 'x', alt: 'x' }).querySelector('figcaption')).toBeNull();
  });

  it('opens the lightbox on click', () => {
    const figure = createScreenshot(shot);
    document.body.appendChild(figure);
    figure.querySelector('button').click();
    const dialog = document.querySelector('dialog.lightbox');
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(dialog.querySelector('img').getAttribute('src')).toBe(screenshotSrc('sign-in'));
    expect(dialog.querySelector('.lightbox__caption').textContent).toBe('Sign in');
  });
});

describe('lightbox', () => {
  it('reuses one dialog for every screenshot', () => {
    openLightbox({ src: 'a.png', alt: 'A' });
    closeLightbox();
    openLightbox({ src: 'b.png', alt: 'B' });
    expect(document.querySelectorAll('dialog.lightbox')).toHaveLength(1);
    expect(document.querySelector('.lightbox__img').getAttribute('alt')).toBe('B');
    expect(document.querySelector('.lightbox__caption').textContent).toBe('');
  });

  it('closes with the close button', () => {
    const dialog = openLightbox({ src: 'a.png', alt: 'A' });
    dialog.querySelector('.lightbox__close').click();
    expect(dialog.hasAttribute('open')).toBe(false);
  });

  it('closes when the backdrop is clicked, not the image', () => {
    const dialog = openLightbox({ src: 'a.png', alt: 'A' });
    dialog.querySelector('img').click();
    expect(dialog.hasAttribute('open')).toBe(true);
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(dialog.hasAttribute('open')).toBe(false);
  });

  it('works where <dialog> methods are missing', () => {
    const dialog = openLightbox({ src: 'a.png', alt: 'A' });
    dialog.showModal = undefined;
    dialog.close = undefined;
    closeLightbox();
    expect(dialog.hasAttribute('open')).toBe(false);
    openLightbox({ src: 'a.png', alt: 'A' });
    expect(dialog.hasAttribute('open')).toBe(true);
  });

  it('recreates the dialog if it was removed from the page', () => {
    openLightbox({ src: 'a.png', alt: 'A' });
    document.body.replaceChildren();
    openLightbox({ src: 'b.png', alt: 'B' });
    expect(document.querySelectorAll('dialog.lightbox')).toHaveLength(1);
  });
});
