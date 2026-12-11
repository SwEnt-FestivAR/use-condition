# Content guide

Every text of the site lives in `site/js/content/`. You can edit it without touching the rendering code. Run `npm test` after any change: the tests catch broken links, missing screenshots and malformed content.

## Writing rules

- Write in plain English, in short sentences.
- Name buttons exactly as they appear in the app, in bold: `Tap **Mark done**.`
- Link to other parts of the site with `[label](#/tab/section)`, e.g. `[What each role can do](#/roles)` or `[Tasks](#/tutorial/tasks)`.
- Never rename an existing `id`: it is part of published URLs.

## Terms of Use

Files: `site/js/content/terms/01-introduction.js` to `08-final.js`, assembled by `terms/index.js`.

Each file exports an array of sections:

```js
{
  id: 'privacy',                 // URL: #/terms/privacy
  title: 'Personal data and privacy',
  blocks: [
    { type: 'p', text: 'A paragraph with **bold**.' },
    { type: 'h3', text: 'A sub-heading' },
    { type: 'list', items: ['First', 'Second'] },        // add ordered: true for 1, 2, 3
    { type: 'callout', title: 'In short', text: '...' }, // add tone: 'warning' for amber
  ],
}
```

Sections are numbered automatically from their order.

When the Terms change materially:

1. edit the text;
2. in `site/js/content/site.js`, update `termsLastUpdated` and increase `termsVersion`.

## Roles

- `site/js/content/roles.js`: the six roles, lowest first, with what they can and cannot do, explained for users.
- `site/js/content/permissions.js`: one entry per permission of the app, with the lowest role that has it (`minRole`). The permission table is built from it.

Both mirror `model/event/role/Role.kt` and `Permission.kt` in the app repository. When the app changes a role, update these files; `tests/pages/roles.test.js` checks the role order, the key rules, and that the permission list matches the `Permission` enum of the app exactly (update its `APP_PERMISSIONS` list too).

## Tutorial

One file per chapter in `site/js/content/tutorial/`, listed in order in `tutorial/index.js`.

```js
export default {
  id: 'tasks',                    // URL: #/tutorial/tasks
  title: 'Tasks',
  audience: 'Staff and above',    // shown as a badge
  intro: 'One or two sentences.',
  steps: [
    {
      title: 'Take a task',
      text: 'Open a task and tap **Take this task**.',
      actions: ['Optional bullet', 'Another one'],          // optional
      callout: { text: 'Optional tip', tone: 'warning' },   // optional
      screenshot: {
        name: 'task-details-open',                          // assets/img/screens/task-details-open.png
        alt: 'What the screenshot shows, for screen readers',
        caption: 'Short caption',
      },
    },
  ],
};
```

### Adding or updating screenshots

Screenshots come from the FestivAR Figma file, section **Userflow** of the **Screens** page. Each screen is a 412 × 915 frame.

1. In Figma, select the frame and export it as PNG at 1x (or 2x for sharper images; the site scales them).
2. Save it in `site/assets/img/screens/` with a short kebab-case name, e.g. `create-task.png`.
3. Reference it from a step with `screenshot.name: 'create-task'`.

A test fails if a step points to a missing file, or if a file in the folder is not used by any step, so remove old screenshots when you stop using them.

Only use screens with example data. Do not export screens that show real personal data.

## Site-wide values

`site/js/content/site.js` holds the app name, the publisher, the contact link, the repository link, the minimum age, the governing law and the Terms date and version. They are used by several pages; change them there only.
