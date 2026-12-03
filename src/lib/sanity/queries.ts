import { client } from './client';
import { imageFragment, seoFragment } from './fragments';

// News and Insights (studio: newsPage, newsArticle, newsCategory)
const newsCategoryFields = /* groq */ `title, "slug": slug.current, tabLabel, showInFilters, order`;

const newsArticleCardFields = /* groq */ `
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  isFeaturedHero,
  "category": category->{ ${newsCategoryFields} },
  coverImage { ${imageFragment} alt },
  "coverImageAlt": coalesce(coverImage.alt, "")
`;

export const newsArticlesQuery = /* groq */ `*[_type == "newsArticle" && defined(slug.current)] | order(publishedAt desc, _createdAt desc){
  ${newsArticleCardFields}
}`;

export const newsArticleQuery = /* groq */ `*[_type == "newsArticle" && slug.current == $slug][0]{
  ${newsArticleCardFields},
  body[]{ ..., _type == "image" => { ${imageFragment} alt, caption } },
  seo { ${seoFragment} }
}`;

export const newsCategoriesQuery = /* groq */ `*[_type == "newsCategory" && defined(slug.current)] | order(order asc, title asc){
  ${newsCategoryFields}
}`;

export const newsPageQuery = /* groq */ `*[_type == "newsPage"][0]{
  title,
  description,
  featuredButtonText,
  allTabLabel,
  articlesPerPage,
  loadMoreText,
  seo { ${seoFragment} }
}`;

export async function getNewsPage() {
  if (!client) return null;
  return client.fetch(newsPageQuery);
}

export async function getNewsArticles() {
  if (!client) return [];
  return client.fetch(newsArticlesQuery);
}

export async function getNewsArticle(slug: string) {
  if (!client) return null;
  return client.fetch(newsArticleQuery, { slug });
}

export async function getNewsCategories() {
  if (!client) return [];
  return client.fetch(newsCategoriesQuery);
}
