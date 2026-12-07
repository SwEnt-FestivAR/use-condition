/**
 * Tutorial chapter: getting started (sign in, create an account, guest use).
 *
 * Chapter shape: { id, title, audience, intro, steps }.
 * Step shape: { title, text, actions?, callout?, screenshot: { name, alt, caption } }.
 * `screenshot.name` is a file of assets/img/screens/ without ".png"; a test
 * checks that every file exists.
 */
export default {
  id: 'getting-started',
  title: 'Getting started',
  audience: 'Everyone',
  intro: 'Install FestivAR on your Android phone, then sign in. It takes less than a minute.',
  steps: [
    {
      title: 'Open the app',
      text: 'When FestivAR starts, the splash screen shows the logo while the app checks whether you are already signed in. If you are, it takes you straight to your events.',
      screenshot: { name: 'splash', alt: 'FestivAR splash screen with the logo in the middle', caption: 'Splash screen' },
    },
    {
      title: 'Sign in',
      text: 'On the sign-in screen, choose the way that suits you:',
      actions: [
        'Type your **email** and **password**, then tap **Sign in**.',
        'Or tap **Continue with Google** to use your Google account.',
        'Forgot your password? Tap **Forgot password?**, type your email and tap **Send password reset email**.',
      ],
      screenshot: { name: 'sign-in', alt: 'Sign-in screen with email and password fields, Sign in, Continue with Google and Use without account buttons', caption: 'Sign in' },
    },
    {
      title: 'Create an account',
      text: 'New here? Tap **Create an account** at the bottom of the sign-in screen. Enter your email, choose a password of 8 characters or more, confirm it and tap **Create account**.',
      callout: { text: 'Creating an account means you accept the [Terms of Use](#/terms).' },
      screenshot: { name: 'create-account', alt: 'Create an account screen with email, password and confirm password fields', caption: 'Create an account' },
    },
    {
      title: 'Or try it without an account',
      text: 'Tap **Use without account** to start right away. The app warns you first: this creates a **temporary account** that disappears when you sign out or delete the app. A temporary account can join events but cannot create one.',
      callout: { tone: 'warning', text: 'You can turn a temporary account into a full one later, from your profile. See [Your profile and settings](#/tutorial/profile).' },
      screenshot: { name: 'sign-in-guest-warning', alt: 'Warning dialog: this will create a temporary account, with Cancel and Continue anyway buttons', caption: 'Temporary account warning' },
    },
    {
      title: 'Reset a forgotten password',
      text: 'On the reset screen, type the email of your account and tap **Send password reset email**. Open the link in the email to choose a new password, then tap **Return to login**.',
      screenshot: { name: 'forgot-password', alt: 'Password reset screen with an email field and a Send password reset email button', caption: 'Forgot password' },
    },
  ],
};
