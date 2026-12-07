/**
 * Tutorial chapter: tasks (board, create, take, mark done, give back, edit).
 * See getting-started.js for the chapter and step shapes.
 */
export default {
  id: 'tasks',
  title: 'Tasks',
  audience: 'Staff and above',
  intro: 'Tasks are the work to do for the event. Team leads create them; volunteers take them and mark them done.',
  steps: [
    {
      title: 'Open the task board',
      text: 'From an event, tap **See tasks**. Tasks are grouped by moment of the day, with their time and how many people have taken them (for example "1 of 2"). Filter with the chips: **Open**, **Mine**, **Done** or **All**, or tap the magnifier to search.',
      screenshot: { name: 'task-overview', alt: 'Task overview grouped by evening, morning and afternoon, with filter chips', caption: 'Task overview' },
    },
    {
      title: 'Create a task',
      text: 'Team leads and above tap **Add task**. Give it a clear title, an optional description, a location, a start and end time, a **priority** (None, Low, Medium, High or Urgent), the number of people needed and an estimated time. Tap **Create task**.',
      callout: { text: 'Write the description as if the volunteer had never been on site: where the material is, who to ask.' },
      screenshot: { name: 'create-task', alt: 'Create task form with title, description, location, dates, priority, people needed and estimated time', caption: 'Create task' },
    },
    {
      title: 'Take a task',
      text: 'Open a task marked **Open** to read its details, then tap **Take this task**. It now shows **Yours** and appears in your [My tasks](#/tutorial/my-tasks) tab.',
      screenshot: { name: 'task-details-open', alt: 'Open task details with a Take this task button', caption: 'An open task' },
    },
    {
      title: 'Mark it done, or give it back',
      text: 'When the work is finished, tap **Mark done**. If you cannot do it anymore, tap **Give it back** so someone else can take it.',
      screenshot: { name: 'task-details-yours', alt: 'Task details marked Yours with Give it back and Mark done buttons', caption: 'Your task' },
    },
    {
      title: 'Confirm before giving back',
      text: 'The app asks for confirmation: others will be able to take the task, and you can take it again later if it is still free. Tap **Give it back** to confirm, or **Keep it**.',
      screenshot: { name: 'task-details-give-back', alt: 'Dialog asking Give this task back? with Keep it and Give it back buttons', caption: 'Give it back' },
    },
    {
      title: 'A finished task',
      text: 'Done tasks show a **Done** badge and stay in the list, so the team can see what has been completed.',
      screenshot: { name: 'task-details-done', alt: 'Task details with a Done badge', caption: 'Done' },
    },
    {
      title: 'Edit or delete a task',
      text: 'Team leads and above can tap the **⋮** menu at the top right of a task, then **Edit task** or **Delete task**. Deleting asks for confirmation and cannot be undone.',
      screenshot: { name: 'task-details-owner-menu', alt: 'Task details with the menu open, showing Edit task and Delete task', caption: 'Task menu' },
    },
    {
      title: 'Save your changes',
      text: 'The edit form is the same as the creation form. Change what you need and tap **Save changes**.',
      screenshot: { name: 'edit-task', alt: 'Edit task form with a Save changes button', caption: 'Edit task' },
    },
  ],
};
