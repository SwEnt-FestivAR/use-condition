/**
 * The six Roles of an Event, from lowest to highest, explained in plain words
 * for users. The order of the array is the order of the Roles: each Role has
 * every right of the Roles before it.
 *
 * Source of truth: model/event/role/Role.kt in the app repository. Default
 * Role when joining with a code: Visitor (DEFAULT_ROLE in Event.kt).
 */
export const ROLES = Object.freeze([
  {
    id: 'visitor',
    name: 'Visitor',
    summary: 'Follows the event from the outside: reads the news, nothing more.',
    who: 'Everyone who joins with the six-character code starts here. Good for guests, artists or partners who only need the news.',
    canDo: ['See the event details: dates, venue and description', 'Read every announcement, including urgent ones'],
    cannotDo: ['See the tasks, the members or the chats, or open the AR view'],
  },
  {
    id: 'staff',
    name: 'Staff',
    summary: 'A volunteer on the ground: picks up tasks and gets them done.',
    who: 'Volunteers who help during setup, shifts and cleanup.',
    canDo: [
      'See all the tasks of the event and take the free ones',
      'Give a task back if they cannot do it anymore',
      'Mark the tasks they took as done',
      'See who else is in the event, and talk in the chats',
      'Open the AR view of the event',
      'Listen to the voice notes attached to tasks',
    ],
    cannotDo: ['Create tasks or announcements'],
  },
  {
    id: 'team-lead',
    name: 'Team lead',
    summary: 'Coordinates a team or an area: plans the work and keeps people informed.',
    who: 'The person in charge of the bar, of the stage, or of the 11 AM workshop.',
    canDo: [
      'Create tasks, with a time, a place, a priority and the number of people needed',
      'Edit or delete any task of the event',
      'Record a voice note to explain a task',
      'Publish announcements, and edit or delete their own',
    ],
    cannotDo: ['Change the roles of other members, or edit the event itself'],
  },
  {
    id: 'staff-manager',
    name: 'Staff manager',
    summary: 'Manages the team leads and the whole crew.',
    who: 'The volunteer coordinator of the event.',
    canDo: [
      'Edit, pin or delete any announcement',
      'Edit the event details (name, dates, venue, image) and close the event',
      'Promote or demote members whose role is below theirs',
      'Create new chats',
    ],
    cannotDo: ['Remove members from the event'],
  },
  {
    id: 'admin',
    name: 'Admin',
    summary: 'A co-organizer with every right except owning the event.',
    who: 'The trusted people who run the event with the owner.',
    canDo: ['Remove from the event a member whose role is below theirs'],
    cannotDo: ['Delete the event, or give its ownership to someone else'],
  },
  {
    id: 'owner',
    name: 'Owner',
    summary: 'Created the event and has every right on it.',
    who: 'The person who created the event. There is exactly one owner per event.',
    canDo: ['Delete the event', 'Give the ownership to another member'],
    cannotDo: [],
  },
]);

/** Short notes shown under the permission table. */
export const ROLE_NOTES = Object.freeze([
  {
    type: 'p',
    text: '**Only downwards.** You can change the role of, or remove, only a member whose role is strictly below yours, and you can never give someone a role equal to or above your own. An Admin can promote a Staff to Staff manager, but not to Admin. Nobody can change their own role.',
  },
  {
    type: 'p',
    text: '**Losing tasks.** A member who is made Visitor, or removed from the event, is taken off every task they took. A removed member can join again with the code, as a Visitor.',
  },
  {
    type: 'p',
    text: '**One role per event.** Your role belongs to one event: you can be the Owner of your association party and a simple Visitor of a friend\'s festival.',
  },
  {
    type: 'p',
    text: '**Guests.** Without an account you can join events and get any role, but you cannot create an event. See [Getting started](#/tutorial/getting-started).',
  },
  {
    type: 'callout',
    tone: 'warning',
    title: 'Work in progress',
    text: 'Roles are checked by the app today; the same checks are being added on the server. Only give high roles to people you trust.',
  },
]);
