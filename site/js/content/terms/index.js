/**
 * Terms of Use: the full document, assembled from its parts.
 *
 * The text is split into several files of a few sections each so no file
 * gets too long. The order of the imports is the order on the page, and
 * section numbers are computed from it (see pages/terms-page.js).
 */
import { SITE } from '../site.js';
import introduction from './01-introduction.js';
import accounts from './02-accounts.js';
import eventsAndRoles from './03-events-and-roles.js';
import content from './04-content.js';
import privacy from './05-privacy.js';
import arAndAvailability from './06-ar-and-availability.js';
import liability from './07-liability.js';
import final from './08-final.js';

export const TERMS = Object.freeze({
  intro: {
    eyebrow: 'Legal',
    title: 'Terms of Use',
    lead: `The rules for using ${SITE.appName}: what you can expect from us, and what we and the other members of your events expect from you. Please read them carefully.`,
  },
  version: SITE.termsVersion,
  lastUpdated: SITE.termsLastUpdated,
  sections: [
    ...introduction,
    ...accounts,
    ...eventsAndRoles,
    ...content,
    ...privacy,
    ...arAndAvailability,
    ...liability,
    ...final,
  ],
});
