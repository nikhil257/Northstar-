import type { TestimonialsSection } from '../components/sections/types';
import alexMorgan from '../assets/home/testimonials/alex-morgan.png';
import sarahChen from '../assets/home/testimonials/sarah-chen.png';

// Founder testimonials, shared by Home and Contact (fallback until they come from Sanity).
export const testimonialsSectionContent: TestimonialsSection = {
  _type: 'testimonialsSection',
  _key: 'fallback-testimonials',
  tag: 'Testimony',
  title: 'Trusted by founders building what comes next.',
  button: { text: 'Read all case studies', href: '/news-and-insights' },
  testimonials: [
    {
      quote:
        'Northstar understood our vision from day one. Beyond capital, they brought strategic clarity, meaningful connections, and the confidence to tackle our most ambitious goals.',
      name: 'Alex Morgan',
      role: 'Co-founder & CEO, NeuralForge AI',
      image: alexMorgan,
      stat: { value: '92%', label: 'year-on-year revenue growth' },
    },
    {
      quote:
        'Building deep-tech companies is never straightforward. Northstar has been a genuine partner through the hard decisions, helping us move faster while staying focused on the bigger picture.',
      name: 'Sarah Chen',
      role: 'Founder & CEO, Vector Systems',
      image: sarahChen,
      stat: { value: '3×', label: 'increase in adoption' },
    },
  ],
};
