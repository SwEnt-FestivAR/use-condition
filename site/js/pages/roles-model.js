/**
 * Pure logic behind the Roles tab: role order and who has which permission.
 * Kept apart from the rendering so it can be tested on its own.
 */
import { ROLES } from '../content/roles.js';
import { PERMISSIONS, PERMISSION_GROUPS } from '../content/permissions.js';

/**
 * Position of a role in the hierarchy (0 = Visitor).
 *
 * @param {string} roleId A role id, e.g. "team-lead".
 * @returns {number} Its level.
 * @throws {Error} If the role does not exist.
 */
export function roleLevel(roleId) {
  const level = ROLES.findIndex((role) => role.id === roleId);
  if (level === -1) throw new Error(`Unknown role: ${roleId}`);
  return level;
}

/**
 * Tells whether a role has a permission: true when the role is at or above
 * the lowest role that has it.
 *
 * @param {string} roleId The role to check.
 * @param {{minRole: string}} permission A permission from content/permissions.js.
 * @returns {boolean}
 */
export function roleHasPermission(roleId, permission) {
  return roleLevel(roleId) >= roleLevel(permission.minRole);
}

/**
 * Lists the permissions a role gets on top of the role just below it.
 *
 * @param {string} roleId The role.
 * @returns {Object[]} The new permissions of that role.
 */
export function permissionsAddedBy(roleId) {
  return PERMISSIONS.filter((permission) => permission.minRole === roleId);
}

/**
 * Groups the permissions for the table, dropping empty groups.
 *
 * @returns {Array<{id: string, label: string, permissions: Object[]}>}
 */
export function groupedPermissions() {
  return PERMISSION_GROUPS.map((group) => ({
    ...group,
    permissions: PERMISSIONS.filter((permission) => permission.group === group.id),
  })).filter((group) => group.permissions.length > 0);
}
