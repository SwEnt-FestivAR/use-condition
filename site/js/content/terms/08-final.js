/**
 * Terms of Use, part 8: termination, changes, governing law, misc, contact.
 */
import { SITE } from '../site.js';

export default [
  {
    id: 'termination',
    title: 'Suspension, termination and account deletion',
    blocks: [
      { type: 'p', text: 'You can stop using the Service at any time. You can leave an Event, sign out, or delete your Account. Before deleting an Account that owns Events, transfer their ownership to another Member, or the Events will be deleted with it.' },
      { type: 'p', text: 'We may suspend or close your Account, remove User Content, or limit your access to the Service, with or without notice, if you seriously or repeatedly break these Terms, if the law requires it, or if it is needed to protect other users, the Service or third parties. Where reasonable, we will tell you why and give you a chance to respond.' },
      { type: 'p', text: 'The sections on User Content licences (as far as needed for backups), intellectual property, disclaimers, limitation of liability, indemnity and governing law continue to apply after your use of the Service ends.' },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to these Terms',
    blocks: [
      { type: 'p', text: 'We may change these Terms, for example to reflect new features, changes in the law or new providers. The date of the last update is shown at the top of this page.' },
      { type: 'p', text: 'For material changes, we will inform you in the app at least 30 days before they take effect, unless the change is required sooner by law or to address a security risk. If you keep using the Service after the changes take effect, you accept the new Terms. If you do not agree, you must stop using the Service and may delete your Account.' },
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing law and disputes',
    blocks: [
      { type: 'p', text: `These Terms are governed by the laws of ${SITE.governingLaw}, excluding its conflict-of-law rules and the United Nations Convention on Contracts for the International Sale of Goods.` },
      { type: 'p', text: `Before going to court, please contact us: most problems are solved faster that way. If a dispute cannot be solved amicably within 60 days, the courts of ${SITE.courtSeat} have exclusive jurisdiction, subject to any mandatory right you have as a consumer to bring proceedings before the courts of your place of residence.` },
    ],
  },
  {
    id: 'miscellaneous',
    title: 'Miscellaneous',
    blocks: [
      {
        type: 'list',
        items: [
          '**Entire agreement.** These Terms, together with the roles guide, are the whole agreement between you and us about the Service.',
          '**Severability.** If a provision is found invalid, it is replaced by a valid one that comes as close as possible to its purpose, and the rest of the Terms stay in force.',
          '**No waiver.** If we do not enforce a right at once, we do not give it up.',
          '**Assignment.** You may not transfer your rights under these Terms. We may transfer ours to an entity that takes over the Service, if your rights are not reduced.',
          '**Language.** These Terms are written in English. If they are translated, the English version prevails in case of conflict.',
        ],
      },
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    blocks: [
      { type: 'p', text: `For questions about these Terms, to report content or behaviour, or to exercise your data protection rights, contact ${SITE.publisher} through the [project page](${SITE.contactUrl}).` },
      { type: 'callout', tone: 'warning', title: 'Keep personal data private', text: 'Issues on the project page are public. Do not post personal data there: ask us for a private channel and we will reply to you directly.' },
    ],
  },
];
