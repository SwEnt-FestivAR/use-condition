/**
 * Tutorial chapter: profile, temporary account upgrade and settings.
 * See getting-started.js for the chapter and step shapes.
 */
export default {
  id: 'profile',
  title: 'Your profile and settings',
  audience: 'Everyone',
  intro: 'Tell the team who you are, keep your guest access safe, and choose how the app looks.',
  steps: [
    {
      title: 'Edit your profile',
      text: 'Tap **Profile** in the bottom bar. Update your surname and name: this is how other members see you. Tap **Save changes**. **Sign out** is at the bottom.',
      screenshot: { name: 'profile', alt: 'Profile screen with surname and name fields, Save changes and Sign out buttons', caption: 'Profile' },
    },
    {
      title: 'Using a temporary account?',
      text: 'With a temporary account, the profile shows an **Upgrade to a full account** button. Signing out of a temporary account deletes it, so the app warns you first.',
      screenshot: { name: 'profile-temporary', alt: 'Profile of a temporary account with an Upgrade to a full account button', caption: 'Temporary account' },
    },
    {
      title: 'Upgrade to a full account',
      text: 'Tap **Upgrade to a full account**, then enter an email and a password, or tap **Continue with Google**. You keep your events and roles, and you can now create events.',
      screenshot: { name: 'profile-upgrade-sheet', alt: 'Upgrade to a full account sheet with email, password, Sign in and Continue with Google', caption: 'Upgrade' },
    },
    {
      title: 'Choose the theme and language',
      text: 'Open **Settings** from your profile. Under **Theme**, pick **Light**, **Dark** or **System default**. Under **Language**, pick **English**, **French** or **System default**.',
      screenshot: { name: 'settings', alt: 'Settings screen with Theme and Language selectors', caption: 'Settings' },
    },
  ],
};
