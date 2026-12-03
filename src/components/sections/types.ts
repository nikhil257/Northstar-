// Loosely typed page-builder section shapes, mirroring what `pageBuilderFragment`
// (src/lib/sanity/fragments.ts) returns for each `_type`. Hand-maintained since
// Studio's generated types (studio/sanity.types.ts) aren't shared with this
// package — keep these in sync with the fragments and with
// studio/schemaTypes/pageSections when you add a new section.

export type ButtonType = {
  _key?: string;
  _type: 'button';
  variant?: string;
  withoutBackground?: boolean;
  text?: string;
  link?: {
    type?: 'internal' | 'external';
    external?: string;
    href?: string;
    openInNewTab?: boolean;
    internal?: { _type?: string; _id?: string; slug?: string };
  };
};

export type HeroSection = {
  _key?: string;
  _type: 'hero';
  eyebrow?: string;
  title?: string;
  description?: string;
  image?: any;
  buttons?: ButtonType[];
};

export type AboutStat = {
  _key?: string;
  value?: string;
  unit?: string;
  description?: string;
};

export type AboutSection = {
  _key?: string;
  _type: 'aboutSection';
  tag?: string;
  title?: string;
  stats?: AboutStat[];
};

export type PortfolioCompany = {
  _key?: string;
  logo: any;
  logoWidth?: number;
  logoHeight?: number;
  name: string;
  description?: string;
  href?: string;
};

export type PortfolioSection = {
  _key?: string;
  _type: 'portfolioSection';
  companies?: PortfolioCompany[];
  button?: { text?: string; href?: string };
};

export type WhyUsDecor = { src: string; x: number; y: number; width: number; height: number; flip?: boolean };

export type WhyUsCard = {
  _key?: string;
  icon: string;
  title: string;
  description: string;
  tone?: 'beige' | 'white';
  bordered?: boolean;
  decor?: WhyUsDecor[];
};

export type WhyUsSection = {
  _key?: string;
  _type: 'whyUsSection';
  tag?: string;
  title?: string;
  cards?: WhyUsCard[];
};

export type Person = {
  _key?: string;
  name: string;
  designation?: string;
  image?: any;
};

export type PeopleSection = {
  _key?: string;
  _type: 'peopleSection';
  tag?: string;
  title?: string;
  description?: string;
  people?: Person[];
};

export type Testimonial = {
  _key?: string;
  quote: string;
  name: string;
  role?: string;
  image?: any;
  stat?: { value?: string; label?: string };
};

export type TestimonialsSection = {
  _key?: string;
  _type: 'testimonialsSection';
  tag?: string;
  title?: string;
  button?: { text?: string; href?: string };
  testimonials?: Testimonial[];
};

export type ConnectField = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'textarea';
  placeholder?: string;
  required?: boolean;
  autocomplete?: string;
};

export type ConnectSection = {
  _key?: string;
  _type: 'connectSection';
  title?: string;
  contacts?: { label: string; email: string }[];
  fields?: ConnectField[];
  consentText?: string;
  buttonText?: string;
  successMessage?: string;
};

export type ContactHeroSection = {
  _key?: string;
  _type: 'contactHero';
  title?: string;
  description?: string;
  form?: Pick<ConnectSection, 'fields' | 'consentText' | 'buttonText' | 'successMessage'>;
};

export type CtaSection = {
  _key?: string;
  _type: 'cta';
};

export type FeatureCard = {
  _key?: string;
  title?: string;
  description?: string;
  image?: any;
};

export type FeaturesSection = {
  _key?: string;
  _type: 'featuresSection';
  heading?: string;
  description?: string;
  buttons?: ButtonType[];
  featureCards?: FeatureCard[];
};

export type ChequeHeroSection = {
  _key?: string;
  _type: 'chequeHero';
  eyebrow?: string;
  title?: string;
  description?: string;
};

export type ApproachItem = {
  title: string;
  description?: string;
  image?: any; // optional; without it the line-art illustration is shown
};

export type ApproachSection = {
  _key?: string;
  _type: 'approachSection';
  tag?: string;
  title?: string;
  items?: ApproachItem[];
};

export type StatBandSection = {
  _key?: string;
  _type: 'statBandSection';
  value?: string;
  unit?: string;
  description?: string;
  ctaTitle?: string;
  ctaText?: string;
  button?: ButtonType;
};

export type TeamMember = {
  name: string;
  role?: string;
  image?: any; // colour photo; shown greyscale until hovered
  column?: 1 | 2 | 3 | 4; // desktop column (the design staggers the members)
  position?: string; // object-position of the crop
  fit?: 'cover' | 'fill'; // default cover; fill squeezes the whole photo into the box
};

export type TeamSection = {
  _key?: string;
  _type: 'teamSection';
  tag?: string;
  title?: string;
  members?: TeamMember[];
};

export type Company = {
  name: string;
  description: string; // the sentence after the (bold) name
  symbol?: { src: string; width: number; height: number; gap?: number };
  image?: any; // makes it the tall photo card
};

export type CompaniesSection = {
  _key?: string;
  _type: 'companiesSection';
  tag?: string;
  title?: string;
  companies?: Company[];
};

// News and Insights (Sanity `newsCategory`, `newsArticle`, `newsPage`)
export type NewsCategory = {
  title: string; // singular, on cards ("Spotlight")
  slug: string;
  tabLabel?: string; // plural, on the filter tab ("Spotlights")
  showInFilters?: boolean;
  order?: number;
};

export type NewsPost = {
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt: string;
  isFeaturedHero?: boolean; // shown in the News and Insights hero
  category?: NewsCategory | null;
  coverImage?: any; // local import (fallback) or Sanity image (with hotspot)
  coverImageAlt?: string;
  coverPosition?: string; // fallback only: CSS object-position (Sanity images use the hotspot)
  body?: any[];
  seo?: any;
};

export type NewsHeroSection = {
  _key?: string;
  _type: 'newsHero';
  title?: string;
  description?: string;
  featuredPost?: NewsPost | null;
  buttonText?: string;
};

export type NewsListingSection = {
  _key?: string;
  _type: 'newsListing';
  allTabLabel?: string;
  categories?: NewsCategory[];
  articles?: NewsPost[];
  perPage?: number;
  loadMoreText?: string;
};

export type Section = HeroSection | ContactHeroSection | NewsHeroSection | NewsListingSection | ChequeHeroSection | CompaniesSection | TeamSection | StatBandSection | ApproachSection | AboutSection | PortfolioSection | WhyUsSection | PeopleSection | TestimonialsSection | ConnectSection | CtaSection | FeaturesSection;
export type Sections = Section[];
