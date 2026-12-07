/**
 * Tutorial chapter: voice notes on tasks.
 * See getting-started.js for the chapter and step shapes.
 */
export default {
  id: 'voice-notes',
  title: 'Voice notes',
  audience: 'Team lead and above to record, Staff to listen',
  intro: 'Sometimes it is quicker to say it than to write it. Attach a short voice note to a task so volunteers can listen before they start.',
  steps: [
    {
      title: 'Find the voice note section',
      text: 'Open a task. Under its description, the **Voice note** section says "No voice note yet" until someone records one.',
      screenshot: { name: 'voice-note-none', alt: 'Task details with an empty voice note section and a Hold to record bar', caption: 'No voice note yet' },
    },
    {
      title: 'Hold to record',
      text: 'Press and **hold** the microphone button, then speak. A timer shows how long you have been recording. **Release** to stop.',
      callout: { text: 'The first time, Android asks for the microphone permission. It is used only while you hold the button.' },
      screenshot: { name: 'voice-note-recording', alt: 'Recording in progress, showing Recording 0:03, Release to stop', caption: 'Recording' },
    },
    {
      title: 'Your note is saved',
      text: 'After you send it, the note appears with its length and the time it was recorded. Tap the bin icon to delete it and record a new one.',
      screenshot: { name: 'voice-note-saved', alt: 'Saved voice note of 14 seconds with play and delete buttons', caption: 'Saved' },
    },
    {
      title: 'Listen to a note',
      text: 'Anyone who can see the task can tap **play** to listen. The waveform shows the progress; tap pause to stop.',
      screenshot: { name: 'voice-note-playing', alt: 'Voice note playing with a pause button and a waveform', caption: 'Playing' },
    },
  ],
};
