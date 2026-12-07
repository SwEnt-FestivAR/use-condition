/**
 * Roles tab: a plain-language explanation of what each role can do.
 *
 * Top: one card per role, from Visitor to Owner, with a level meter.
 * Bottom: the full permission table, generated from content/permissions.js.
 */
import { h } from '../core/dom.js';
import { richText } from '../core/rich-text.js';
import { createPageIntro, renderBlocks } from '../components/blocks.js';
import { ROLES, ROLE_NOTES } from '../content/roles.js';
import { groupedPermissions, roleHasPermission } from './roles-model.js';

/**
 * Level meter: as many lit bars as the level of the role.
 *
 * @param {number} level 0 for the lowest role.
 * @param {number} total Number of roles.
 * @returns {HTMLElement}
 */
function levelMeter(level, total) {
  const bars = Array.from({ length: total }, (_, index) =>
    h('span', {
      class: ['role-card__bar', index <= level && 'is-on'],
      style: `height: ${8 + index * 3}px`,
    }),
  );
  return h('span', { class: 'role-card__level', 'aria-label': `Level ${level + 1} of ${total}` }, bars);
}

/**
 * Builds the card of one role.
 *
 * @param {Object} role A role from content/roles.js.
 * @param {number} level Its position in the hierarchy.
 * @returns {HTMLElement}
 */
export function renderRoleCard(role, level) {
  const below = ROLES[level - 1];
  return h(
    'article',
    { class: 'card role-card', id: role.id, 'aria-labelledby': `${role.id}-name` },
    h(
      'div',
      { class: 'role-card__head' },
      levelMeter(level, ROLES.length),
      h('h2', { class: 'role-card__name', id: `${role.id}-name` }, role.name),
    ),
    h('p', { class: 'role-card__summary' }, role.summary),
    below && h('p', { class: 'role-card__inherits' }, `Everything a ${below.name} can do, plus:`),
    h('h3', { class: 'role-card__subtitle' }, 'Can'),
    h('ul', { class: 'role-card__list' }, role.canDo.map((item) => h('li', {}, richText(item)))),
    role.cannotDo.length > 0 && h('h3', { class: 'role-card__subtitle' }, 'Cannot'),
    role.cannotDo.length > 0 &&
      h('ul', { class: 'role-card__list' }, role.cannotDo.map((item) => h('li', {}, richText(item)))),
    h('h3', { class: 'role-card__subtitle' }, 'Typically'),
    h('p', { class: 'role-card__inherits' }, role.who),
  );
}

/**
 * Builds the permission table: one row per permission, one column per role.
 *
 * @returns {HTMLElement} The scrollable table wrapper.
 */
export function renderPermissionMatrix() {
  const head = h(
    'thead',
    {},
    h('tr', {}, h('th', { scope: 'col' }, 'Permission'), ROLES.map((role) => h('th', { scope: 'col' }, role.name))),
  );
  const bodies = groupedPermissions().map((group) =>
    h(
      'tbody',
      {},
      h('tr', { class: 'matrix__group' }, h('th', { scope: 'rowgroup', colspan: ROLES.length + 1 }, group.label)),
      group.permissions.map((permission) =>
        h(
          'tr',
          { dataset: { permission: permission.id } },
          h('th', { scope: 'row' }, permission.label),
          ROLES.map((role) =>
            h(
              'td',
              {},
              roleHasPermission(role.id, permission)
                ? h('span', { class: 'matrix__yes', role: 'img', 'aria-label': 'Yes' }, '✓')
                : h('span', { class: 'matrix__no', role: 'img', 'aria-label': 'No' }, '–'),
            ),
          ),
        ),
      ),
    ),
  );
  return h(
    'div',
    { class: 'matrix-wrap' },
    h('table', { class: 'matrix' }, h('caption', { class: 'visually-hidden' }, 'Permissions of each role'), head, bodies),
  );
}

export const rolesPage = {
  id: 'roles',
  label: 'Roles',
  icon: 'badge',
  title: 'What each role can do',

  /** @returns {{element: HTMLElement}} */
  render() {
    const intro = createPageIntro({
      eyebrow: 'Roles',
      title: 'What each role can do',
      lead: 'Everyone in an event has one role. Roles go from **Visitor** to **Owner**, and each role can do everything the roles below it can do. Here is what that means in practice.',
    });
    const element = h(
      'div',
      { class: 'roles-page' },
      intro,
      h('div', { class: 'roles-ladder' }, ROLES.map(renderRoleCard)),
      h('section', { id: 'permission-table', 'aria-labelledby': 'permission-table-title' },
        h('h2', { id: 'permission-table-title' }, 'All permissions at a glance'),
        renderPermissionMatrix(),
      ),
      h('section', { class: 'roles-notes', id: 'good-to-know' }, h('h2', {}, 'Good to know'), renderBlocks(ROLE_NOTES)),
    );
    return { element };
  },
};
