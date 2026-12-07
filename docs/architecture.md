# Architecture

This document explains how the help site is built and why.

## Goals

1. **Static and dependency-free at runtime.** GitHub Pages serves files as they are. The site is plain HTML, CSS and native ES modules: no bundler, no framework, no build step. What you see in `site/` is exactly what is published.
2. **Content separate from code.** Texts live in `site/js/content/` as plain data. Changing a sentence never means touching rendering code.
3. **Small, testable modules.** Each file does one thing and stays under 200 lines (a test enforces it).

## Request flow

```
index.html
  └─ js/theme-boot.js     sets data-theme on <html> before the first paint
  └─ js/main.js           calls startApp()
       └─ js/app.js
            ├─ core/theme.js       resolves the theme (saved choice, else system)
            ├─ components/header   logo, 3 tabs, theme switch
            ├─ components/footer
            └─ core/router.js      listens to the URL hash
                 └─ on each change: pages/<tab>.render() → <main id="app">
```

## Routing

The site uses **hash routing**: `#/terms`, `#/roles`, `#/tutorial`. A second segment names a section to scroll to: `#/terms/privacy`, `#/tutorial/tasks`.

Hash routing was chosen because GitHub Pages cannot rewrite paths to `index.html`. With hashes, every address works on a reload and can be shared.

`core/router.js` is pure: `parseHash`, `buildHash` and `matchRoute` take strings and return objects. `startRouter` reports whether the *route* changed or only the *anchor*; when only the anchor changes, the page is not rebuilt, it just scrolls.

An unknown route shows `pages/not-found-page.js`.

## Pages

A page is an object:

```js
{
  id: 'roles',            // route id, used in the URL
  label: 'Roles',         // tab text
  icon: 'badge',          // key of components/icons.js
  title: '...',           // document title
  render({ win }) {       // returns the page
    return { element, cleanup? };
  },
}
```

`cleanup` is called when leaving the page (the Terms and Tutorial pages use it to stop their scroll spy).

The Terms and Tutorial tabs share `pages/doc-page.js`: intro, sticky table of contents, reading column. The Roles tab keeps its logic (who has which permission) in `pages/roles-model.js`, apart from the rendering in `pages/roles-page.js`.

## Building DOM

`core/dom.js` provides `h(tag, attrs, ...children)`. Nothing is built from HTML strings, so content can never inject markup.

Content strings support two inline marks, handled by `core/rich-text.js`:

- `**bold**`
- `[label](#/route/section)` or `[label](https://...)`. Other link targets are rendered as plain text.

Longer content is described as **blocks** (`p`, `h3`, `list`, `callout`), rendered by `components/blocks.js`.

## Theme

Colors are CSS variables in `css/tokens.css`, copied from the app's Material 3 theme (`ui/theme/Color.kt`). The light and dark values are keyed on `<html data-theme="...">`.

- `theme-boot.js` (a classic script in `<head>`) applies the theme before the page is painted, so dark mode does not flash white.
- `core/theme.js` holds the same rules, plus the switch logic, and is tested.
- The choice is saved in `localStorage` under `festivar-help-theme`. If storage is blocked, the choice lasts for the visit.

The header is the app's lime (`#D9FF3D`) in both themes.

## Accessibility

- One `<h1>` per page; sections are labelled by their headings.
- Skip link, visible focus rings, `aria-current` on the active tab and the active TOC entry.
- Every screenshot has a text alternative; the lightbox is a native `<dialog>` (focus trap and Escape for free).
- Animations are turned off for users who ask for reduced motion.

## Tests

Tests use [Vitest](https://vitest.dev) with jsdom and mirror the `site/js` folders:

- `tests/core`, `tests/components`, `tests/pages`: unit tests;
- `tests/app.test.js`: starts the whole site in jsdom and navigates like a visitor;
- `tests/project/structure.test.js`: project rules (file length, header comments, existing assets, valid internal links, no unused screenshot).

`main.js` and `theme-boot.js` are left out of coverage: they hold no logic of their own.
