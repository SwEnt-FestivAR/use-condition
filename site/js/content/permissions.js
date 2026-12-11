/**
 * The permissions of an Event, as defined by the FestivAR app
 * (model/event/role/Permission.kt and Role.kt in the app repository).
 *
 * Each permission names the lowest Role that has it (`minRole`). Because
 * every Role has all the rights of the Roles below it, this is enough to
 * build the whole permission table. Keep this list in sync with the app: one
 * entry per value of Permission.kt, checked by tests/pages/roles.test.js.
 */

/** Groups shown as headings in the permission table, in display order. */
export const PERMISSION_GROUPS = Object.freeze([
  { id: 'announcements', label: 'Announcements' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'people', label: 'Members and chats' },
  { id: 'event', label: 'The event itself' },
]);

export const PERMISSIONS = Object.freeze([
  // Announcements
  { id: 'CAN_SEE_ANNOUNCEMENT', group: 'announcements', minRole: 'visitor', label: 'Read announcements' },
  { id: 'CAN_CREATE_ANNOUNCEMENT', group: 'announcements', minRole: 'team-lead', label: 'Publish announcements' },
  { id: 'CAN_EDIT_OWN_ANNOUNCEMENT', group: 'announcements', minRole: 'team-lead', label: 'Edit or pin their own announcements' },
  { id: 'CAN_DELETE_OWN_ANNOUNCEMENT', group: 'announcements', minRole: 'team-lead', label: 'Delete their own announcements' },
  { id: 'CAN_EDIT_ANNOUNCEMENT', group: 'announcements', minRole: 'staff-manager', label: 'Edit or pin anyone\'s announcements' },
  { id: 'CAN_DELETE_ANNOUNCEMENT', group: 'announcements', minRole: 'staff-manager', label: 'Delete anyone\'s announcements' },

  // Tasks
  { id: 'CAN_SEE_TASK', group: 'tasks', minRole: 'staff', label: 'See the tasks of the event' },
  { id: 'CAN_TAKE_TASK', group: 'tasks', minRole: 'staff', label: 'Take a task and give it back' },
  { id: 'CAN_MARK_TAKEN_TASK_DONE', group: 'tasks', minRole: 'staff', label: 'Mark a task they took as done' },
  { id: 'CAN_CREATE_TASK', group: 'tasks', minRole: 'team-lead', label: 'Create tasks' },
  { id: 'CAN_EDIT_OWN_TASK', group: 'tasks', minRole: 'team-lead', label: 'Edit the tasks they created' },
  { id: 'CAN_DELETE_OWN_TASK', group: 'tasks', minRole: 'team-lead', label: 'Delete the tasks they created' },
  { id: 'CAN_EDIT_TASK', group: 'tasks', minRole: 'team-lead', label: 'Edit any task' },
  { id: 'CAN_DELETE_TASK', group: 'tasks', minRole: 'team-lead', label: 'Delete any task' },

  // People
  { id: 'CAN_SEE_MEMBERS', group: 'people', minRole: 'staff', label: 'See the list of members' },
  { id: 'CAN_SEE_CHAT', group: 'people', minRole: 'staff', label: 'Read and write in the chats' },
  { id: 'CAN_CREATE_CHAT', group: 'people', minRole: 'staff-manager', label: 'Create new chats' },
  { id: 'CAN_MANAGE_ROLES', group: 'people', minRole: 'staff-manager', label: 'Change the role of lower members' },
  { id: 'CAN_KICK_MEMBER', group: 'people', minRole: 'admin', label: 'Remove lower members from the event' },

  // Event
  { id: 'CAN_SEE_AR', group: 'event', minRole: 'staff', label: 'Open the AR view of the event' },
  { id: 'CAN_EDIT_EVENT', group: 'event', minRole: 'staff-manager', label: 'Edit or close the event' },
  { id: 'CAN_TRANSFER_OWNERSHIP', group: 'event', minRole: 'owner', label: 'Give the ownership to someone else' },
  { id: 'CAN_DELETE_EVENT', group: 'event', minRole: 'owner', label: 'Delete the event' },
]);
