/**
 * Terms of Use, part 7: intellectual property, disclaimers, liability, indemnity.
 */
import { SITE } from '../site.js';

export default [
  {
    id: 'intellectual-property',
    title: 'Intellectual property',
    blocks: [
      { type: 'p', text: `The Service, including its design, code, texts, graphics, logos and the name "${SITE.appName}", is protected by intellectual property laws. Except for your User Content, it belongs to us or to our licensors.` },
      { type: 'p', text: 'We grant you a personal, revocable, non-exclusive, non-transferable licence to install and use the app on devices you own or control, only to use the Service under these Terms. Parts of the Service are open source; those parts are also governed by their open-source licences, which take precedence for the code they cover.' },
      { type: 'p', text: 'If you send us feedback or ideas, you allow us to use them freely, without any obligation to you.' },
    ],
  },
  {
    id: 'disclaimers',
    title: 'Disclaimers',
    blocks: [
      { type: 'p', text: 'To the extent permitted by law, the Service is provided "**as is**" and "**as available**", without warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a particular purpose, accuracy and non-infringement.' },
      { type: 'p', text: 'We do not check, endorse or guarantee User Content, including the details of Events, the content of Tasks and Announcements, or the identity, reliability or skills of Members. Organizers and volunteers are responsible for their own decisions and actions.' },
    ],
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    blocks: [
      { type: 'p', text: 'To the extent permitted by law, we are not liable for any indirect, incidental, special or consequential loss, including lost profits, lost data, loss of reputation, or the cancellation or failure of an Event, arising from your use of, or inability to use, the Service.' },
      { type: 'p', text: 'We are not liable for the acts or omissions of Members, organizers, venues or third-party services, nor for injuries or damages that happen during a real-world Event, including while carrying out a Task.' },
      { type: 'p', text: 'Because the Service is free, our total liability for any claim relating to it is limited, to the extent permitted by law, to one hundred Swiss francs (CHF 100).' },
      { type: 'p', text: 'Nothing in these Terms limits liability that cannot be limited by law, such as liability for intent or gross negligence, or for death or personal injury caused by our negligence, nor the mandatory rights you have as a consumer.' },
    ],
  },
  {
    id: 'indemnity',
    title: 'Indemnity',
    blocks: [
      { type: 'p', text: 'To the extent permitted by law, you agree to hold us harmless against claims, damages and reasonable costs, including legal fees, brought by third parties because of your User Content, the Events you organise, or your breach of these Terms or of the law.' },
    ],
  },
];
