/**
 * Site-wide facts used by several pages (names, links, dates).
 *
 * Change a value here and every page that shows it follows. The publisher
 * and contact details are placeholders written for this help site: have them
 * checked before the app is distributed publicly.
 */
export const SITE = Object.freeze({
  appName: 'FestivAR',
  publisher: 'The FestivAR team',
  /** Where users can reach the team. Issues are public: no personal data there. */
  contactUrl: 'https://github.com/SwEnt-FestivAR/FestivAR/issues',
  repositoryUrl: 'https://github.com/SwEnt-FestivAR/FestivAR',
  /** Date shown as "Last updated" on the Terms of Use, ISO format. */
  termsLastUpdated: '2026-12-07',
  /** Version of the Terms, increase it with every material change. */
  termsVersion: '1.0',
  minimumAge: 16,
  governingLaw: 'Switzerland',
  courtSeat: 'Lausanne, Switzerland',
});
