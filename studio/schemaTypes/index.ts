import { newsPage } from './singletons/newsPage';
import { newsArticle } from './documents/newsArticle';
import { newsCategory } from './documents/newsCategory';
import imageAsset from './documents/imageAsset';
import seoTypes from './objects/seo';

export const schemaTypes = [
  // Singletons
  newsPage,

  // Documents
  newsArticle,
  newsCategory,
  imageAsset,

  // Reusable objects
  ...seoTypes,
];
