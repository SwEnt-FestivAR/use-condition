/**
 * Terms of Use, part 5: personal data, device permissions, third-party services.
 */
export default [
  {
    id: 'privacy',
    title: 'Personal data and privacy',
    blocks: [
      { type: 'p', text: 'We process personal data in line with the Swiss Federal Act on Data Protection (FADP) and, where it applies, the EU General Data Protection Regulation (GDPR). This section summarises how; it does not limit the rights the law gives you.' },
      { type: 'h3', text: 'What we process' },
      {
        type: 'list',
        items: [
          '**Account data**: email address, surname and name, profile picture, the sign-in method used and a technical user identifier.',
          '**Event data**: the Events you create or join, your Role in each, the Tasks you create, take or finish, your Announcements and chat messages.',
          '**Media**: voice notes, Event images, profile pictures and chat images you choose to upload.',
          '**Technical data**: data needed to keep the Service working and secure, such as device type, app version, error reports and timestamps.',
        ],
      },
      { type: 'h3', text: 'Why we process it' },
      { type: 'p', text: 'We process this data to provide the Service you ask for (performance of a contract), to keep it secure and fix problems (legitimate interest), and to meet legal obligations. We do **not** sell your personal data and do not use it for advertising.' },
      { type: 'h3', text: 'Who can see it' },
      { type: 'p', text: 'Other Members of an Event see your name, your Role, your profile picture and the content you publish in that Event, as far as their Role allows. A phone number, if you add one later, is only shown to organizers. Our service providers (see [Third-party services](#/terms/third-party-services)) process data on our behalf only.' },
      { type: 'h3', text: 'How long we keep it' },
      { type: 'p', text: 'We keep your Account data for as long as your Account exists. Content of an Event is kept until it is deleted by its author or by an organizer, or until the Event is deleted. When you delete your Account, your personal data is erased or anonymised within 30 days, except where the law requires us to keep it longer. Messages you sent in Events may remain visible to other Members, shown without your name.' },
      { type: 'h3', text: 'Your rights' },
      { type: 'p', text: 'You can ask to access, correct, delete or receive a copy of your personal data, and object to or restrict some processing. You can edit your profile directly in the app. For any other request, use [Contact](#/terms/contact). You also have the right to complain to a data protection authority, such as the Swiss Federal Data Protection and Information Commissioner (FDPIC).' },
    ],
  },
  {
    id: 'device-permissions',
    title: 'Device permissions',
    blocks: [
      { type: 'p', text: 'The Service only asks for a device permission when you use the feature that needs it, and you can refuse or revoke it at any time in the settings of your phone. The rest of the app keeps working without it.' },
      {
        type: 'list',
        items: [
          '**Camera**: used only while the AR view is open. Camera images are processed on your device to detect surfaces and are not recorded or sent to us.',
          '**Microphone**: used only while you hold the record button to make a voice note for a Task.',
          '**Photos and files**: used only when you pick an image to upload.',
        ],
      },
      { type: 'p', text: 'The Service does not currently read your GPS location. Locations shown on maps are the places typed in by organizers, not the position of Members.' },
    ],
  },
  {
    id: 'third-party-services',
    title: 'Third-party services',
    blocks: [
      { type: 'p', text: 'The Service relies on services run by other companies. When you use the related feature, data is sent to them under their own terms and privacy policies:' },
      {
        type: 'list',
        items: [
          '**Google Firebase** (Authentication, Cloud Firestore, Storage): accounts, Event data and uploaded files.',
          '**Google Sign-In**: when you choose "Continue with Google".',
          '**Google Maps SDK**: map tiles shown on the maps of Events and Tasks.',
          '**OpenStreetMap Nominatim**: the place names you type in the location field are sent to it to suggest addresses.',
          '**Google Play Services for AR (ARCore)**: the AR view, on supported devices.',
        ],
      },
      { type: 'p', text: 'Some of these providers may process data outside Switzerland and the European Economic Area. Where they do, we rely on the safeguards the law requires, such as standard contractual clauses. We are not responsible for the content, availability or practices of third-party services, and links to them do not mean we endorse them.' },
    ],
  },
];
