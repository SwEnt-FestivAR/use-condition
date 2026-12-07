/**
 * Scroll spy: tells which section is being read, to highlight it in the
 * table of contents.
 *
 * It relies on IntersectionObserver. Browsers without it (and the test
 * environment) simply get no highlight; the page still works.
 */

/**
 * Watches sections and reports the top-most one in view.
 *
 * @param {Object} options
 * @param {Element[]} options.sections The section elements, each with an id.
 * @param {Function} options.onChange Called with the id of the section in view.
 * @param {Window} options.win The window that provides IntersectionObserver.
 * @returns {Function} A function that stops watching.
 */
export function watchSections({ sections, onChange, win }) {
  if (typeof win.IntersectionObserver !== 'function' || sections.length === 0) {
    return () => {};
  }
  const visible = new Set();
  const observer = new win.IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      // Sections are watched in page order, so the first visible one is the top-most.
      const current = sections.find((section) => visible.has(section));
      if (current) onChange(current.id);
    },
    // Only the upper part of the screen counts as "being read".
    { rootMargin: '-80px 0px -55% 0px' },
  );
  sections.forEach((section) => observer.observe(section));
  return () => observer.disconnect();
}
