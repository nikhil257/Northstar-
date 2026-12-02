import { client } from './client';
import { pageFragment } from './fragments';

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
