import type { ConnectSection } from '../components/sections/types';

/**
 * Fallback content for the "Connect with us" section, shared by every page that shows it (Home, Your First
 * Cheque). Once Sanity is connected this comes from the CMS instead; the fields mirror that schema.
 */
export const connectSectionContent: ConnectSection = {
    _type: 'connectSection' ,
    _key: 'fallback-connect',
    title: 'Connect with us.',
    contacts: [
      { label: 'General Enquiries', email: 'hello@northstar.vc' },
      { label: 'Investment Opportunities', email: 'invest@northstar.vc' },
      { label: 'Partnerships', email: 'partners@northstar.vc' },
    ],
    fields: [
      { name: 'name', label: 'Full name', type: 'text' , placeholder: 'Your full name', required: true, autocomplete: 'name' },
      { name: 'email', label: 'Email', type: 'email' , placeholder: 'Your email', required: true, autocomplete: 'email' },
      { name: 'phone', label: 'Phone Number', type: 'tel' , placeholder: 'Your Phone Number', required: true, autocomplete: 'tel' },
      { name: 'country', label: 'Country', type: 'text' , placeholder: 'Your Country', required: true, autocomplete: 'country-name' },
      { name: 'message', label: 'Message', type: 'textarea' , placeholder: 'Tell us what are you building.', required: true },
    ],
    consentText: "I'm happy to receive occasional updates from the Northstar.",
    buttonText: 'Reach out to us',
    successMessage: 'Thank you. We have received your submission our team will reach out to you.',
  };
