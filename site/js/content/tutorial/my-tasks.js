/**
 * Tutorial chapter: the My tasks tab.
 * See getting-started.js for the chapter and step shapes.
 */
export default {
  id: 'my-tasks',
  title: 'My tasks',
  audience: 'Staff and above',
  intro: 'The My tasks tab gathers the tasks you took, in every event, in one timeline.',
  steps: [
    {
      title: 'Your timeline',
      text: 'Tap **My tasks** in the bottom bar. Your tasks are grouped by day, with their time, location and event. A countdown such as "in 28 min" tells you what is coming next, and finished tasks show **Done**.',
      screenshot: { name: 'my-tasks', alt: 'My tasks timeline grouped by yesterday, today and tomorrow', caption: 'My tasks' },
    },
    {
      title: 'Filter the list',
      text: 'Tap **Filters** to narrow the list by status (**To do** or **Done**) and by priority. The numbers on the chips show how many tasks match.',
      screenshot: { name: 'my-tasks-filters', alt: 'My tasks with the filters open: status and priority chips', caption: 'Filters' },
    },
    {
      title: 'Focus on one event',
      text: 'If you help at several events, use the **Events** selector to show the tasks of a single event. Tap the magnifier to search by name.',
      screenshot: { name: 'my-tasks-events-filter', alt: 'My tasks filtered on the event Fête de l\'Asso 2026', caption: 'One event' },
    },
  ],
};
