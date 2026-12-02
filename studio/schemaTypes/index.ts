import { blogPost } from './documents/blogPost';
import { homePage } from './singletons/homePage';
import page from './documents/page';
import cta from './pageSections/cta';
import { author } from './objects/author';
import button from './objects/button';
import imageAsset from './documents/imageAsset';
import video from './documents/video';
import link from './objects/link';
import hero from './pageSections/hero';
import seoTypes from './objects/seo';
import features from './pageSections/features';
import featureCard from './objects/featureCard';

export const schemaTypes = [
  // Singletons
  homePage,

  // Page-builder sections
  hero,
  cta,
  features,

  // Documents
  page,
  blogPost,
  imageAsset,
  video,

  // Reusable objects
  ...seoTypes,
  link,
  button,
  author,
  featureCard,
];
