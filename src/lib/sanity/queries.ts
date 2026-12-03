import { client } from './client';
import { imageFragment, pageFragment, seoFragment } from './fragments';

export const homePageQuery = /* groq */ `*[_type == "homePage"][0]{
  _id,
  _type,
  ...,
  ${pageFragment}
}`;

export const getPageQuery = /* groq */ `*[_type == "page" && slug.current == $slug][0]{
  _id,
  _type,
  name,
  slug,
  ${pageFragment}
}`;

export const allPageSlugsQuery = /* groq */ `*[_type == "page" && defined(slug.current)].slug.current`;

export async function getHomePage() {
  if (!client) return null;
  return client.fetch(homePageQuery);
}

export async function getPage(slug: string) {
  if (!client) return null;
  return client.fetch(getPageQuery, { slug });
}

export async function getAllPageSlugs(): Promise<string[]> {
  if (!client) return [];
  return client.fetch(allPageSlugsQuery);
}

const blogPostFields = /* groq */ `
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  category,
  coverImage,
  "coverImageAlt": coalesce(coverImage.alt, title),
  body,
  "author": author->{
    name,
    bio,
    image,
    "imageAlt": coalesce(image.alt, name)
  },
  seo
`;

export const blogPostsQuery =
  /* groq */ `*[_type == "blogPost" && defined(slug.current)] | order(publishedAt desc){
  ${blogPostFields}
}`;

export const blogPostQuery = /* groq */ `*[_type == "blogPost" && slug.current == $slug][0]{
  ${blogPostFields}
}`;

export const relatedBlogPostsQuery = /* groq */ `*[
  _type == "blogPost" &&
  defined(slug.current) &&
  slug.current != $slug &&
  category == $category
] | order(publishedAt desc)[0...3]{
  ${blogPostFields}
}`;

export async function getBlogPosts() {
  if (!client) return [];
  return client.fetch(blogPostsQuery);
}

export async function getBlogPost(slug: string) {
  if (!client) return null;
  return client.fetch(blogPostQuery, { slug });
}

export async function getRelatedBlogPosts({ slug, category }: { slug: string; category?: string }) {
  if (!client || !category) return [];
  return client.fetch(relatedBlogPostsQuery, { slug, category });
}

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
