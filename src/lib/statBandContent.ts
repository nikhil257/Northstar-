import type { StatBandSection } from '../components/sections/types';

// "56 Start ups / Building something new?" band, shared by Your First Cheque and News and Insights
// (fallback until it is a Sanity section).
export const statBandSectionContent: StatBandSection = {
  _type: 'statBandSection',
  value: '56',
  unit: 'Start ups',
  description: 'Partnering with teams building solutions across AI, infrastructure and deep tech.',
  ctaTitle: 'Building something new?',
  ctaText: 'Our team is ready to review opportunities on a rolling basis.',
  button: { text: 'Contact us', href: '/contact' },
};
