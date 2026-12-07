/**
 * Tutorial chapter: events (overview, join by code, create, details, edit).
 * See getting-started.js for the chapter and step shapes.
 */
export default {
  id: 'events',
  title: 'Events',
  audience: 'Everyone',
  intro: 'An event is where everything happens: its members, tasks and announcements. You can join events with a code, or create your own.',
  steps: [
    {
      title: 'Find your events',
      text: 'The **Events** tab of the bottom bar lists every event you belong to. Use the chips at the top to switch between **Ongoing**, **Upcoming** and **Past** events, then tap an event to open it.',
      screenshot: { name: 'events-overview', alt: 'Events overview listing three upcoming events', caption: 'Events overview' },
    },
    {
      title: 'Join or create',
      text: 'Tap the round **+** button at the bottom right. Two choices appear: **Join** an existing event with its code, or **Create** a new one.',
      screenshot: { name: 'events-overview-actions', alt: 'Events overview with the Join and Create buttons open', caption: 'Join or create' },
    },
    {
      title: 'Join with a code',
      text: 'Type the six-character code the organizer shared with you. FestivAR shows the event that matches: check its name and date, then tap **Join as a volunteer**.',
      actions: ['You join as a **Visitor**: you can read announcements.', 'An organizer can then give you a higher role, for example Staff, so you can take tasks.'],
      callout: { text: 'Not sure what your role lets you do? Read [What each role can do](#/roles).' },
      screenshot: { name: 'join-by-code-found', alt: 'Join by code screen with the code VIDY26 typed and the matching event shown', caption: 'Join by code' },
    },
    {
      title: 'Create an event',
      text: 'Choose **Create**, then fill in the event name, the start and end dates and times, and the venue. Add optional notes for the team, such as access instructions. Tap **Create event**: you become its **Owner**.',
      callout: { tone: 'warning', text: 'Creating an event needs a full account. Temporary accounts can only join.' },
      screenshot: { name: 'create-event', alt: 'Create event form with name, dates, times, venue and notes fields', caption: 'Create event' },
    },
    {
      title: 'Explore the event page',
      text: 'The event page shows its dates, venue and description, how many tasks are still open, and the latest announcement. Organizers also see the **join code** to share with volunteers. Tap **See tasks** to open the task board.',
      screenshot: { name: 'event-details', alt: 'Event details page with description, open tasks counter, announcements, join code and members', caption: 'Event details' },
    },
    {
      title: 'See who is on the team',
      text: 'Tap **Members** to open the list of everyone in the event, grouped by role, with the number of tasks each person has taken. This list is visible from the **Staff** role upwards.',
      screenshot: { name: 'event-details-members', alt: 'Members sheet listing the organizer and eleven volunteers with their task counts', caption: 'Members' },
    },
    {
      title: 'Edit the event',
      text: 'Staff managers, Admins and the Owner can change the details of the event at any time. Open the event, choose **Edit**, update the fields and tap **Save changes**. If you leave without saving, the app asks before discarding your changes.',
      screenshot: { name: 'edit-event', alt: 'Edit event form with a Save changes button', caption: 'Edit event' },
    },
  ],
};
