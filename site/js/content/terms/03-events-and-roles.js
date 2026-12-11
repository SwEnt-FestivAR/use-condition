/**
 * Terms of Use, part 3: Events, Roles, Tasks and the nature of volunteering.
 */
export default [
  {
    id: 'events',
    title: 'Events and Join codes',
    blocks: [
      { type: 'p', text: 'Users with a full Account can create Events. The creator of an Event becomes its Owner and is responsible for the information published in it, for who is let in, and for the Roles given to Members.' },
      { type: 'p', text: 'Each Event has a six-character Join code. Anyone who has the code can find the Event and join it as a Visitor. Treat the Join code like a key: share it only with the people you want in your Event, and remove Members who should not be there.' },
      { type: 'p', text: 'The Owner, Admins and Staff managers can edit the details of the Event (name, dates, venue, notes for the team and image) and can close it. Only the Owner can delete the Event or transfer its ownership. Deleting an Event permanently removes its Tasks, Announcements, chats and voice notes for every Member.' },
      { type: 'p', text: 'We do not organise, host, sponsor or control any Event created in the Service, and we are not a party to any arrangement between organizers, volunteers, visitors, venues or suppliers. The Owner of an Event, and the organisation behind it, remain solely responsible for the real-world event, including permits, insurance, safety, ticketing and compliance with local laws.' },
    ],
  },
  {
    id: 'roles-and-permissions',
    title: 'Roles and permissions',
    blocks: [
      { type: 'p', text: 'Every Member of an Event holds one Role. Roles are ordered: Visitor, Staff, Team lead, Staff manager, Admin and Owner. Each Role has all the rights of the Roles below it, plus its own. The [roles guide](#/roles) describes what each Role can do and is part of these Terms.' },
      { type: 'p', text: 'A Member can only change the Role of, or remove, another Member whose Role is strictly below their own. Nobody can give a Role equal to or higher than their own, nor change their own Role.' },
      {
        type: 'list',
        items: [
          '**Give Roles with care.** A Role gives access to information about the Event and its Members. Only give higher Roles to people you trust with that information.',
          '**Use your rights for the Event only.** Rights given by a Role may only be used to prepare and run the Event, never to harass, exclude unfairly or collect data about other Members.',
          '**Your Role can change.** The Owner and the Members above you may change your Role or remove you from the Event at any time. If your new Role is Visitor, or if you are removed, you are taken off the Tasks you took.',
        ],
      },
      { type: 'callout', tone: 'warning', title: 'Note on enforcement', text: 'Roles are currently checked by the app. We are adding the same checks on our servers. Until then, never place in an Event information that would be harmful if read by any of its Members.' },
    ],
  },
  {
    id: 'tasks-and-volunteering',
    title: 'Tasks and volunteering',
    blocks: [
      { type: 'p', text: 'Tasks describe work to be done for an Event, with a time, a place, a priority, the number of people needed and an estimated duration. By taking a Task, you tell the organizers that you intend to do it. If you can no longer do a Task, use "Give it back" as early as possible so another Member can take it.' },
      { type: 'p', text: 'The Service is a coordination tool. **It does not create any employment, agency, partnership or contractor relationship** between you and us, nor between Members. Any agreement about pay, expenses, insurance, working hours, breaks, training or protective equipment is made directly between the volunteers and the organisation running the Event, outside the Service.' },
      { type: 'p', text: 'Organizers must not publish Tasks that are illegal, dangerous without proper training and equipment, or unsuitable for the volunteers who may take them. Volunteers must not take on a Task they are not able to do safely, and may refuse any Task at any time.' },
      { type: 'p', text: 'Marking a Task as done, the times shown, and the number of tasks displayed next to each Member are for coordination only. They are not a record of working time and must not be used as one.' },
    ],
  },
];
