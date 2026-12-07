/**
 * Terms of Use, part 4: User Content, voice notes and images, acceptable use.
 */
export default [
  {
    id: 'user-content',
    title: 'Your content',
    blocks: [
      { type: 'p', text: 'You keep all the rights you have in your User Content. We do not claim ownership of it.' },
      { type: 'p', text: 'To run the Service, you grant us a worldwide, non-exclusive, royalty-free licence to host, store, copy, process, transmit and display your User Content, only as needed to provide the Service to you and to the Members of the Events where you publish it, to keep it secure, and to comply with the law. This licence ends when your User Content is deleted from the Service, except for copies kept in backups for a limited time or that we must keep by law.' },
      { type: 'p', text: 'User Content published in an Event is visible to the Members whose Role allows them to see it. For example, Announcements are visible to every Member, while Tasks and chats are visible from the Staff Role upwards. You are responsible for choosing what you publish and where.' },
      { type: 'p', text: 'You confirm that you own, or have the right to share, all User Content you publish, and that it does not infringe the rights of anyone, including copyright, trademark, privacy and image rights.' },
    ],
  },
  {
    id: 'voice-notes-and-images',
    title: 'Voice notes, images and pictures of people',
    blocks: [
      { type: 'p', text: 'You can attach a voice note to a Task, add an image to an Event, set a profile picture, and share images in chats. These files are stored by our hosting provider and are shown to the Members who can see the item they belong to.' },
      {
        type: 'list',
        items: [
          'Only record your own voice. Do not record other people without their knowledge and consent.',
          'Do not share pictures in which people can be recognised unless they agreed to it, especially children.',
          'Do not upload documents that show personal data of others, such as identity cards, guest lists with contact details, or medical information.',
          'The author of a voice note can delete it at any time. Organizers with the right Role can delete content that breaks these Terms.',
        ],
      },
    ],
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    blocks: [
      { type: 'p', text: 'You agree to use the Service lawfully and respectfully. In particular, you must not:' },
      {
        type: 'list',
        items: [
          'publish content that is illegal, hateful, harassing, threatening, discriminatory, sexually explicit, violent or that promotes self-harm;',
          'harass, bully, intimidate or discriminate against other Members, inside or outside the app;',
          'publish false or misleading Announcements, in particular about safety, evacuation, opening hours or the location of people;',
          'send spam, advertising or chain messages, or use Events to collect contact details for other purposes;',
          'create Events for illegal gatherings or activities, or to organise anything that puts people in danger;',
          'try to access Events, Accounts or data you are not allowed to access, including by guessing Join codes;',
          'copy, scrape, reverse engineer, decompile or disassemble the Service, except as far as the law expressly allows it;',
          'interfere with the Service, overload it, bypass its security measures or its Role checks, or introduce malware;',
          'use automated means (bots, scripts) to create Accounts, join Events or publish content;',
          'use the Service in a way that breaks the laws of your country or the rules of the venue of an Event.',
        ],
      },
      { type: 'p', text: 'If you see content or behaviour that breaks these rules, tell the organizers of the Event and report it to us through [Contact](#/terms/contact).' },
    ],
  },
];
