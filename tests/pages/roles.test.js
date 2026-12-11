/**
 * Tests of the Roles content, model and tab (site/js/pages/roles-*.js).
 */
import { describe, expect, it } from 'vitest';
import { ROLES } from '../../site/js/content/roles.js';
import { PERMISSIONS, PERMISSION_GROUPS } from '../../site/js/content/permissions.js';
import {
  groupedPermissions,
  permissionsAddedBy,
  roleHasPermission,
  roleLevel,
} from '../../site/js/pages/roles-model.js';
import { renderPermissionMatrix, renderRoleCard, rolesPage } from '../../site/js/pages/roles-page.js';

/** The role ladder of the app, from model/event/role/Role.kt. */
const APP_ROLE_ORDER = ['visitor', 'staff', 'team-lead', 'staff-manager', 'admin', 'owner'];

/** Every value of the app's Permission enum, from model/event/role/Permission.kt. */
const APP_PERMISSIONS = [
  'CAN_SEE_MEMBERS', 'CAN_SEE_TASK', 'CAN_TAKE_TASK', 'CAN_MARK_TAKEN_TASK_DONE',
  'CAN_EDIT_OWN_TASK', 'CAN_DELETE_OWN_TASK', 'CAN_EDIT_TASK', 'CAN_DELETE_TASK',
  'CAN_CREATE_TASK', 'CAN_SEE_ANNOUNCEMENT', 'CAN_EDIT_OWN_ANNOUNCEMENT',
  'CAN_DELETE_OWN_ANNOUNCEMENT', 'CAN_EDIT_ANNOUNCEMENT', 'CAN_DELETE_ANNOUNCEMENT',
  'CAN_CREATE_ANNOUNCEMENT', 'CAN_SEE_CHAT', 'CAN_CREATE_CHAT', 'CAN_SEE_AR',
  'CAN_EDIT_EVENT', 'CAN_DELETE_EVENT', 'CAN_MANAGE_ROLES', 'CAN_KICK_MEMBER',
  'CAN_TRANSFER_OWNERSHIP',
];

const permission = (id) => PERMISSIONS.find((p) => p.id === id);

describe('Roles content', () => {
  it('matches the six roles of the app, lowest first', () => {
    expect(ROLES.map((role) => role.id)).toEqual(APP_ROLE_ORDER);
  });

  it('describes every role completely', () => {
    for (const role of ROLES) {
      expect(role.name).toBeTruthy();
      expect(role.summary).toBeTruthy();
      expect(role.who).toBeTruthy();
      expect(role.canDo.length).toBeGreaterThan(0);
      expect(Array.isArray(role.cannotDo)).toBe(true);
    }
  });

  it('lists exactly the permissions of the app', () => {
    expect(PERMISSIONS.map((p) => p.id).sort()).toEqual([...APP_PERMISSIONS].sort());
  });

  it('defines unique permissions that point to existing roles and groups', () => {
    const ids = PERMISSIONS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    const groups = PERMISSION_GROUPS.map((g) => g.id);
    for (const p of PERMISSIONS) {
      expect(APP_ROLE_ORDER).toContain(p.minRole);
      expect(groups).toContain(p.group);
    }
  });
});

describe('roles model', () => {
  it('orders roles from 0 (Visitor) to 5 (Owner)', () => {
    expect(roleLevel('visitor')).toBe(0);
    expect(roleLevel('owner')).toBe(5);
    expect(() => roleLevel('king')).toThrow('Unknown role: king');
  });

  it('gives each role every permission of the roles below it', () => {
    for (let level = 1; level < ROLES.length; level += 1) {
      for (const p of PERMISSIONS) {
        if (roleHasPermission(ROLES[level - 1].id, p)) {
          expect(roleHasPermission(ROLES[level].id, p)).toBe(true);
        }
      }
    }
  });

  it('matches the key rules of the app', () => {
    expect(roleHasPermission('visitor', permission('CAN_SEE_ANNOUNCEMENT'))).toBe(true);
    expect(roleHasPermission('visitor', permission('CAN_SEE_TASK'))).toBe(false);
    expect(roleHasPermission('staff', permission('CAN_TAKE_TASK'))).toBe(true);
    expect(roleHasPermission('staff', permission('CAN_CREATE_TASK'))).toBe(false);
    expect(roleHasPermission('visitor', permission('CAN_SEE_AR'))).toBe(false);
    expect(roleHasPermission('staff', permission('CAN_SEE_AR'))).toBe(true);
    expect(roleHasPermission('team-lead', permission('CAN_DELETE_TASK'))).toBe(true);
    expect(roleHasPermission('team-lead', permission('CAN_DELETE_ANNOUNCEMENT'))).toBe(false);
    expect(roleHasPermission('staff-manager', permission('CAN_DELETE_ANNOUNCEMENT'))).toBe(true);
    expect(roleHasPermission('team-lead', permission('CAN_CREATE_ANNOUNCEMENT'))).toBe(true);
    expect(roleHasPermission('team-lead', permission('CAN_MANAGE_ROLES'))).toBe(false);
    expect(roleHasPermission('staff-manager', permission('CAN_EDIT_EVENT'))).toBe(true);
    expect(roleHasPermission('staff-manager', permission('CAN_KICK_MEMBER'))).toBe(false);
    expect(roleHasPermission('admin', permission('CAN_KICK_MEMBER'))).toBe(true);
    expect(roleHasPermission('admin', permission('CAN_DELETE_EVENT'))).toBe(false);
    expect(roleHasPermission('owner', permission('CAN_DELETE_EVENT'))).toBe(true);
  });

  it('gives the owner every permission', () => {
    expect(PERMISSIONS.every((p) => roleHasPermission('owner', p))).toBe(true);
  });

  it('lists what each role adds', () => {
    expect(permissionsAddedBy('admin').map((p) => p.id)).toEqual(['CAN_KICK_MEMBER']);
    expect(permissionsAddedBy('visitor').map((p) => p.id)).toEqual(['CAN_SEE_ANNOUNCEMENT']);
  });

  it('groups every permission exactly once', () => {
    const grouped = groupedPermissions().flatMap((group) => group.permissions);
    expect(grouped).toHaveLength(PERMISSIONS.length);
  });
});

describe('Roles tab', () => {
  it('shows one card per role, the visitor without an "inherits" line', () => {
    const { element } = rolesPage.render();
    const cards = element.querySelectorAll('.role-card');
    expect(cards).toHaveLength(ROLES.length);
    expect(cards[0].querySelector('.role-card__inherits').textContent).not.toContain('plus');
    expect(cards[1].textContent).toContain('Everything a Visitor can do, plus:');
  });

  it('lights as many level bars as the level of the role', () => {
    const card = renderRoleCard(ROLES[2], 2);
    expect(card.querySelectorAll('.role-card__bar.is-on')).toHaveLength(3);
    expect(card.querySelectorAll('.role-card__bar')).toHaveLength(ROLES.length);
  });

  it('hides the "Cannot" list when a role has no limit', () => {
    const owner = renderRoleCard(ROLES[5], 5);
    const subtitles = [...owner.querySelectorAll('.role-card__subtitle')].map((s) => s.textContent);
    expect(subtitles).not.toContain('Cannot');
  });

  it('builds a table with a row per permission and a column per role', () => {
    const table = renderPermissionMatrix();
    expect(table.querySelectorAll('thead th')).toHaveLength(ROLES.length + 1);
    expect(table.querySelectorAll('tr[data-permission]')).toHaveLength(PERMISSIONS.length);

    const kickRow = table.querySelector('tr[data-permission="CAN_KICK_MEMBER"]');
    const cells = [...kickRow.querySelectorAll('td span')].map((span) => span.getAttribute('aria-label'));
    expect(cells).toEqual(['No', 'No', 'No', 'No', 'Yes', 'Yes']);
  });
});
