/**
 * Tutorial chapter: announcements (feed, filters, details, publish).
 * See getting-started.js for the chapter and step shapes.
 */
export default {
  id: 'announcements',
  title: 'Announcements',
  audience: 'Everyone reads, Team lead and above publish',
  intro: 'Announcements tell every member of the event what is going on: opening hours, last-minute changes, safety messages.',
  steps: [
    {
      title: 'Read the feed',
      text: 'From the event page, tap **Announcements**. Pinned announcements stay at the top; the others are sorted by day, newest first. Each one has a priority: **Info**, **Warning** or **Urgent**.',
      screenshot: { name: 'announcement-feed', alt: 'Announcement feed with a pinned announcement and messages grouped by day', caption: 'Announcement feed' },
    },
    {
      title: 'Filter by priority',
      text: 'Tap a chip at the top to show only one priority. The number on each chip tells how many announcements it holds. Tap **All** to see everything again.',
      screenshot: { name: 'announcement-feed-filtered', alt: 'Announcement feed filtered on Info', caption: 'Filtered on Info' },
    },
    {
      title: 'Open an announcement',
      text: 'Tap an announcement to read it in full, with who posted it, when, until when it is valid, and its links. Organizers can **Pin to top** to keep it visible.',
      screenshot: { name: 'announcement-details', alt: 'Urgent announcement Stage B is closed, with description, links and a Pin to top button', caption: 'Announcement details' },
    },
    {
      title: 'Publish an announcement',
      text: 'Team leads and above tap **Add announcement**. Write a short title and a description, choose the priority, and tap **Publish**. Every member of the event will see it.',
      callout: { tone: 'warning', text: 'Keep **Urgent** for what really is: safety, closures, big changes. Announcements never replace on-site safety instructions.' },
      screenshot: { name: 'create-announcement', alt: 'Create announcement form with title, description, priority and a Publish button', caption: 'Create announcement' },
    },
  ],
};
