import type { NewsCategory, NewsPost } from '../components/sections/types';
import modelCompanies from '../assets/news/model-companies-unsafe-models.jpg';
import climateResilience from '../assets/news/climate-resilience-series-a.jpg';
import logistics from '../assets/news/founders-rethinking-logistics.jpg';
import fintech from '../assets/news/fintech-enterprise-sales.jpg';
import founderInResidence from '../assets/news/founder-in-residence-2027.jpg';
import capitalClimate from '../assets/news/capital-toward-climate.jpg';
import everydayIntelligence from '../assets/news/founder-everyday-intelligence.jpg';
import welcoming from '../assets/news/welcoming-next-generation.jpg';
import playbook from '../assets/news/first-customer-playbook.jpg';

// Fallback content shown until News and Insights content is published in Sanity (fields mirror the studio schema).

export const newsCategories: NewsCategory[] = [
  { title: 'Spotlight', slug: 'spotlight', tabLabel: 'Spotlights', showInFilters: true, order: 1 },
  { title: 'Announcement', slug: 'announcement', tabLabel: 'Announcements', showInFilters: true, order: 2 },
  { title: 'Insight', slug: 'insight', tabLabel: 'Insights', showInFilters: true, order: 3 },
  { title: 'News', slug: 'news', tabLabel: 'News', showInFilters: true, order: 4 },
  { title: 'AI & Tech', slug: 'ai-and-tech', showInFilters: false, order: 5 },
];

const cat = (slug: string) => newsCategories.find((c) => c.slug === slug)!;

export const featuredNewsPost: NewsPost = {
  title: 'Model companies have to ensure unsafe models are not released: Rajan Anandan',
  slug: 'model-companies-have-to-ensure-unsafe-models-are-not-released',
  excerpt:
    'The managing director at Peak XV and Surge talks about why he thinks India is early rather than late in the AI race, what distinguishes an AI-native company, and what he looks for in a founder',
  publishedAt: '2026-10-24',
  isFeaturedHero: true,
  category: cat('ai-and-tech'),
  coverImage: modelCompanies,
  coverImageAlt: 'Three colleagues talking on a sofa with their laptops open',
};

// Grid articles, in the order of the design
const gridPosts: NewsPost[] = [
  { title: 'Why early-stage founders are building climate resilience into every Series A pitch', slug: 'climate-resilience-in-every-series-a-pitch', publishedAt: '2026-10-12', category: cat('spotlight'), coverImage: climateResilience, coverImageAlt: 'A founder presenting to her team in a bright office' },
  { title: 'Meet the next generation of founders rethinking logistics for the digital age', slug: 'founders-rethinking-logistics-for-the-digital-age', publishedAt: '2026-11-01', category: cat('spotlight'), coverImage: logistics, coverImageAlt: 'A founder pointing at a laptop screen during a meeting' },
  { title: 'What seed-stage fintech teams get wrong when scaling their first enterprise sales motion', slug: 'seed-stage-fintech-enterprise-sales', publishedAt: '2026-10-24', category: cat('insight'), coverImage: fintech, coverImageAlt: 'A woman writing on a whiteboard while holding her phone' },
  { title: 'Northstar opens applications for its 2027 founder-in-residence program', slug: 'founder-in-residence-program-2027', publishedAt: '2026-10-18', category: cat('announcement'), coverImage: founderInResidence, coverImageAlt: 'A woman working on a laptop at a long shared desk', coverPosition: 'left center' },
  { title: 'Venture firms are shifting more capital toward climate and infrastructure startups', slug: 'capital-toward-climate-and-infrastructure', publishedAt: '2026-10-29', category: cat('news'), coverImage: capitalClimate, coverImageAlt: 'A speaker presenting in front of a slide', coverPosition: 'center 39%' },
  { title: 'Why venture-backed companies are prioritizing retention over pure user acquisition', slug: 'retention-over-user-acquisition', publishedAt: '2026-11-02', category: cat('insight'), coverImage: modelCompanies, coverImageAlt: 'Three colleagues talking on a sofa with their laptops open' },
  { title: 'Meet the founder turning complex workflows into everyday intelligence', slug: 'complex-workflows-into-everyday-intelligence', publishedAt: '2026-11-02', category: cat('spotlight'), coverImage: everydayIntelligence, coverImageAlt: 'A smiling founder wearing glasses', coverPosition: 'center 13%' },
  { title: 'Welcoming the next generation of founders to our venture community', slug: 'welcoming-the-next-generation-of-founders', publishedAt: '2026-10-28', category: cat('announcement'), coverImage: welcoming, coverImageAlt: 'A team meeting around a table in a warm office' },
  { title: 'From first customer to repeatable growth: a playbook for seed-stage teams', slug: 'first-customer-to-repeatable-growth', publishedAt: '2026-10-20', category: cat('insight'), coverImage: playbook, coverImageAlt: 'A founder smiling at his desk with a laptop', coverPosition: 'center 31%' },
];

export const newsPosts: NewsPost[] = [featuredNewsPost, ...gridPosts];

/** "October 24, 2026" */
export function formatNewsDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export const newsPostUrl = (slug: string) => `/news-and-insights/${slug}`;
