<!-- Co-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com> -->
# FestivAR Help Center

The public help site of [FestivAR](https://github.com/SwEnt-FestivAR/FestivAR), the Android app to prepare and run an event with a team of volunteers.

<p align="center">
  <a href="https://swent-festivar.github.io/use-condition/" title="Open the FestivAR Help Center">
    <img src=".github/assets/readme-banner.svg" alt="FestivAR Help Center: click to open the site" width="100%"/>
  </a>
</p>

<p align="center"><a href="https://swent-festivar.github.io/use-condition/"><b>swent-festivar.github.io/use-condition</b></a></p>

It has three tabs, reachable from the lime header:

| Tab | Address | What it holds |
| --- | --- | --- |
| **Terms of Use** | `#/terms` | The full terms of use of the app, 25 numbered sections with a table of contents. |
| **Roles** | `#/roles` | What each role (Visitor, Staff, Team lead, Staff manager, Admin, Owner) can do, in plain words and as a permission table. |
| **Tutorial** | `#/tutorial` | Step-by-step guides with screenshots of the app, from signing in to voice notes. |

The site has a light and a dark mode. It follows the system setting until the visitor picks one with the switch in the header; the choice is remembered. Colors and fonts are the ones of the app.

The site is deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Quick start

Requirements: Node.js 20 or newer.

```bash
npm install      # install the test tools (the site itself has no dependency)
npm start        # preview at http://localhost:4173
npm test         # run all the tests
npm run test:coverage   # tests + coverage report (fails under the thresholds)
```

You can also open `site/` with any static file server. Opening `index.html` straight from the disk does not work, because browsers block ES modules on `file://`.

## Project layout

```
site/                     Everything that is published
  index.html              Page shell: header, main area, footer
  css/                    One stylesheet per concern (tokens, header, terms, roles...)
  js/
    main.js               Entry point, calls startApp()
    app.js                Wires theme, header, footer and router together
    theme-boot.js         Sets the theme before the first paint (no flash)
    core/                 Framework-free helpers: DOM, router, theme, rich text
    components/           Reusable UI pieces: header, footer, TOC, screenshot, lightbox
    pages/                One module per tab (+ shared doc layout and roles model)
    content/              All the texts, as plain data
      terms/              Terms of Use, split in 8 files
      tutorial/           One file per tutorial chapter
      roles.js            The six roles explained
      permissions.js      The permissions, mirroring the app's Role.kt
      site.js             Names, links, dates shared by several pages
  assets/img/             Logo and the app screenshots (exported from Figma)
tests/                    Vitest + jsdom tests, mirroring site/js
scripts/serve.js          Local preview server (Node built-ins only)
docs/                     Architecture and content-editing guides
.github/workflows/        Test and deploy workflow
```

## Documentation

- [docs/architecture.md](docs/architecture.md): how the site works, and the design choices.
- [docs/content-guide.md](docs/content-guide.md): how to change the terms, the roles or the tutorial, and how to add screenshots.

## Deployment

The workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) runs the tests on every push and pull request. On `main`, when the tests pass, it uploads `site/` to GitHub Pages.

One-time setup: in the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.

## Quality rules

The tests enforce a few rules on the whole project:

- no source file longer than 200 lines;
- every source file starts with a comment explaining it;
- every link inside the content points to an existing tab and section;
- every tutorial screenshot exists, and every screenshot file is used;
- coverage stays above 90 % of lines (80 % of branches).

## Before going public

The Terms of Use were written for this site and have not been reviewed by a lawyer. The publisher name, the contact channel, the governing law and the minimum age live in [site/js/content/site.js](site/js/content/site.js). Have them checked before the app is distributed to the public.

---

<p align="center">
  <a href="https://github.com/SwEnt-FestivAR" title="All the repositories of FestivAR">
    <img src=".github/assets/organization-banner.svg" alt="All the repositories of FestivAR: open the organization page" width="100%"/>
  </a>
</p>
