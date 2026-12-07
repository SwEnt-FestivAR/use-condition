/**
 * Terms of Use, part 2: accounts, temporary accounts and account security.
 */
export default [
  {
    id: 'accounts',
    title: 'Your account',
    blocks: [
      { type: 'p', text: 'You can use the Service in three ways: with an account created with your email address and a password, with your Google account, or without an account through a Temporary account.' },
      { type: 'h3', text: 'Accurate information' },
      { type: 'p', text: 'When you create an Account or fill in your profile, you agree to give accurate, current and complete information, and to keep it up to date. Your surname and name are shown to the other Members of the Events you join, so that organizers and volunteers know who they work with. Do not impersonate another person or use a name you have no right to use.' },
      { type: 'h3', text: 'Temporary accounts' },
      { type: 'p', text: 'A Temporary account lets you try the Service and join Events without giving an email address. It comes with limits:' },
      {
        type: 'list',
        items: [
          'a Temporary account **cannot create Events**; it can only join Events with a Join code;',
          'it exists only on the device where it was created and cannot be recovered on another device;',
          'it is **permanently lost** when you sign out, clear the app data or delete the app, together with your memberships and the User Content attached to it, as the app warns you before you continue;',
          'you can upgrade it to a full Account at any time from your profile, which keeps your memberships.',
        ],
      },
      { type: 'h3', text: 'One person, one account' },
      { type: 'p', text: 'An Account is personal. You may not share it, sell it, transfer it or let someone else use it. Organisations that need several organizers should give each person their own Account and use Roles to share the work.' },
    ],
  },
  {
    id: 'account-security',
    title: 'Account security',
    blocks: [
      { type: 'p', text: 'You are responsible for keeping your password and your device secure, and for all activity that happens under your Account. We recommend a password used for no other service, at least eight characters long, and a screen lock on your device.' },
      { type: 'p', text: 'If you forget your password, use "Forgot password?" on the sign-in screen: we send a reset link to the email address of your Account. We will never ask you for your password by email, chat or phone.' },
      { type: 'p', text: 'Tell us without delay through the contact channel in [Contact](#/terms/contact) if you believe your Account has been accessed without your permission. We may suspend the Account while we look into it, to protect you and the Events you belong to.' },
      { type: 'callout', tone: 'warning', title: 'Sign-in with Google', text: 'If you sign in with Google, the security of your Account also depends on your Google account. Google\'s own terms apply to that sign-in.' },
    ],
  },
];
