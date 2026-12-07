/**
 * Terms of Use, part 1: acceptance, definitions and eligibility.
 *
 * Each section is `{ id, title, blocks }`; see components/blocks.js for the
 * block shapes. Section ids are used in URLs (#/terms/<id>): do not rename
 * them once published, or shared links will break.
 */
import { SITE } from '../site.js';

export default [
  {
    id: 'acceptance',
    title: 'Acceptance of these Terms',
    blocks: [
      { type: 'p', text: `These Terms of Use (the "**Terms**") govern your access to and use of the ${SITE.appName} mobile application, its related services, websites and documentation (together, the "**Service**"), provided by ${SITE.publisher} ("**${SITE.appName}**", "**we**", "**us**" or "**our**").` },
      { type: 'p', text: 'By downloading, installing, opening or otherwise using the Service, including when you continue without an account as a guest, you confirm that you have read, understood and agree to be bound by these Terms and by the documents they refer to. If you do not agree, you must not use the Service.' },
      { type: 'p', text: 'If you use the Service on behalf of an association, a company or another organisation (for example as the organizer of its event), you confirm that you are authorised to accept these Terms on its behalf, and "you" then refers to both you and that organisation.' },
      { type: 'callout', title: 'In short', text: 'Using FestivAR means you accept these rules. The roles guide and the tutorial explain how the app works; these Terms explain your rights and duties while using it.' },
    ],
  },
  {
    id: 'definitions',
    title: 'Definitions',
    blocks: [
      { type: 'p', text: 'In these Terms, the following words have the meaning given below, whether used in the singular or the plural:' },
      {
        type: 'list',
        items: [
          '**Account**: the personal access to the Service created with an email address and a password, or with a Google account.',
          '**Temporary account** (or guest access): an access created with "Use without account". It is tied to the installation of the app on one device and is lost when you sign out or delete the app.',
          '**Event**: a space created in the Service to prepare and run a real-world event, such as a festival, a party or a market, with its details, members, tasks, announcements and chats.',
          '**Join code**: the six-character code that identifies an Event and lets other users join it.',
          '**Member**: a user who belongs to an Event. Each Member holds exactly one Role in that Event.',
          '**Role**: the level of rights of a Member in an Event: Visitor, Staff, Team lead, Staff manager, Admin or Owner, as described in the [roles guide](#/roles).',
          '**Owner**: the Member who created an Event, or to whom its ownership was transferred. There is exactly one Owner per Event.',
          '**Organizers**: the Owner and the Members whose Role is Team lead or above, who prepare and run the Event.',
          '**Task**: a piece of work published in an Event, which one or more Members can take and mark as done.',
          '**Announcement**: a message published to all Members of an Event, with a priority (Info, Warning or Urgent).',
          '**User Content**: any content you create, upload or share through the Service, including texts, images, voice notes, Event details, Tasks, Announcements and chat messages.',
          '**AR features**: the augmented reality view of the Service, which uses the camera of your device to place anchors in your surroundings.',
        ],
      },
    ],
  },
  {
    id: 'eligibility',
    title: 'Eligibility',
    blocks: [
      { type: 'p', text: `You must be at least ${SITE.minimumAge} years old to use the Service. If you are under the age of legal majority in your country, you may only use the Service with the consent of a parent or legal guardian, who accepts these Terms on your behalf and is responsible for your use of the Service.` },
      { type: 'p', text: 'You may not use the Service if you have previously been banned from it, or if using it would breach the laws that apply to you.' },
      { type: 'p', text: 'Organizers who invite volunteers under the age of majority to an Event are responsible for obtaining any consent required by law, by their organisation or by the venue, and for making sure the Tasks given to those volunteers are suitable for their age.' },
    ],
  },
];
