/**
 * Tutorial: all chapters, in reading order.
 *
 * To add a chapter, create a file next to this one (copy an existing chapter
 * for its shape), put its screenshots in assets/img/screens/, and import it
 * here. The tests check ids, screenshots and links automatically.
 */
import gettingStarted from './getting-started.js';
import events from './events.js';
import tasks from './tasks.js';
import voiceNotes from './voice-notes.js';
import announcements from './announcements.js';
import myTasks from './my-tasks.js';
import profile from './profile.js';

export const TUTORIAL = Object.freeze({
  intro: {
    eyebrow: 'Tutorial',
    title: 'How to use FestivAR',
    lead: 'Step-by-step guides with screenshots of the app, from your first sign-in to running a full event. Tap any screenshot to enlarge it.',
  },
  chapters: [gettingStarted, events, tasks, voiceNotes, announcements, myTasks, profile],
});
