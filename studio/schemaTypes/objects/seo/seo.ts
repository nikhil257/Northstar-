import { defineField, defineType } from 'sanity';

export default defineType({
  title: 'SEO & Metadata',
  name: 'seoMetaFields',
  options: {
    collapsible: true,
  },
  type: 'object',
  fields: [
    defineField({
      name: 'noIndex',
      title: 'No Index',
      type: 'boolean',
      initialValue: false,
      description: "If checked, this document won't be indexed by search engines and it won't render in the sitemap.",
    }),
    defineField({
      name: 'metaTitle',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'metaDescription',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'metaImage',
      title: 'Meta Image',
      type: 'reference',
      to: [{ type: 'imageAsset' }],
    }),
    defineField({
      name: 'seoKeywords',
      title: 'Keywords',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'openGraph',
      title: 'Open Graph',
      type: 'openGraph',
    }),
    defineField({
      name: 'additionalMetaTags',
      title: 'Additional Meta Tags',
      type: 'array',
      of: [{ type: 'metaTag' }],
    }),
    defineField({
      name: 'twitter',
      title: 'X.com',
      type: 'twitter',
    }),
  ],
});
