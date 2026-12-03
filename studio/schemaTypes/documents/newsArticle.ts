import { defineArrayMember, defineField, defineType } from 'sanity';
import { DocumentTextIcon } from '@sanity/icons';

// One article on the News and Insights page; each gets its own page at /news-and-insights/<slug>
export const newsArticle = defineType({
  name: 'newsArticle',
  title: 'News and Insight',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      description: 'Article headline. Shown on the card, at the top of the article page and in the browser tab.',
      validation: (Rule) => Rule.required().max(140),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      description: 'Web address of the article: /news-and-insights/<slug>. Click "Generate" to create it from the title. Changing it later breaks old links.',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'isFeaturedHero',
      title: 'Is Featured Hero',
      type: 'boolean',
      group: 'content',
      description:
        'Turn on to show this article large at the top of the News and Insights page (and not in the grid below). Keep it on for one article only; if several are on, the newest is used. If none is on, the newest article is shown.',
      initialValue: false,
      validation: (Rule) =>
        Rule.custom(async (value, context) => {
          if (!value) return true;
          const id = context.document?._id?.replace(/^drafts\./, '');
          const others = await context
            .getClient({ apiVersion: '2025-02-19' })
            .fetch<string[]>(`*[_type == "newsArticle" && isFeaturedHero == true && !(_id in [$id, "drafts." + $id])].title`, { id });
          return others.length ? `Also featured: "${others[0]}"${others.length > 1 ? ` and ${others.length - 1} more` : ''}. Only the newest one is shown in the hero.` : true;
        }).warning(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      group: 'content',
      to: [{ type: 'newsCategory' }],
      description: 'Decides which filter tab the article appears under and the label on its card.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publish Date',
      type: 'date',
      group: 'content',
      description: 'Shown on the card. Articles are listed newest first.',
      options: { dateFormat: 'MMMM D, YYYY' },
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      group: 'content',
      description: 'Photo on the card and at the top of the article. Landscape works best (at least 1400px wide). Use the hotspot to keep the subject in frame when it is cropped.',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Short description of the photo for screen readers and search engines.',
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Summary',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'One or two sentences about the article. Shown when the article is featured at the top of the page, and used as the search-engine description if SEO is left empty.',
      validation: (Rule) => Rule.max(300),
    }),
    defineField({
      name: 'body',
      title: 'Article Body',
      type: 'array',
      group: 'content',
      description: 'The full article. Use Heading 2 / Heading 3 for sections; add images between paragraphs with the "+" button.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Paragraph', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
        }),
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', title: 'Alt Text', type: 'string', description: 'Short description of the image for screen readers.' }),
            defineField({ name: 'caption', title: 'Caption', type: 'string', description: 'Optional text shown below the image.' }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO & Metadata',
      type: 'seoMetaFields',
      group: 'seo',
      description: 'Optional. Overrides the title and summary used by search engines and link previews.',
    }),
  ],
  orderings: [{ title: 'Newest first', name: 'publishedAtDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', category: 'category.title', date: 'publishedAt', media: 'coverImage', featured: 'isFeaturedHero' },
    prepare: ({ title, category, date, media, featured }) => ({
      title,
      subtitle: [featured ? '★ Featured hero' : null, date, category].filter(Boolean).join(' | '),
      media,
    }),
  },
});
