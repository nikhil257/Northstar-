import { defineField, defineType } from 'sanity';
import { ComposeIcon } from '@sanity/icons';

import { defaultFieldGroups } from '../config/fieldGroups';

// Settings for the /news-and-insights listing page (the articles themselves are "News and Insight" documents)
export const newsPage = defineType({
  name: 'newsPage',
  title: 'News and Insights Page',
  type: 'document',
  icon: ComposeIcon,
  groups: defaultFieldGroups,
  fields: [
    defineField({
      name: 'title',
      title: 'Page Heading',
      type: 'string',
      group: 'content',
      description: 'Large heading at the top of the page, e.g. "Blogs".',
      initialValue: 'Blogs',
    }),
    defineField({
      name: 'description',
      title: 'Intro Text',
      type: 'text',
      rows: 2,
      group: 'content',
      description: 'Short paragraph shown to the right of the heading.',
    }),
    defineField({
      name: 'featuredButtonText',
      title: 'Featured Button Text',
      type: 'string',
      group: 'content',
      description: 'Label of the button under the featured article.',
      initialValue: 'Read more',
    }),
    defineField({
      name: 'allTabLabel',
      title: '"All" Tab Label',
      type: 'string',
      group: 'content',
      description: 'Label of the first filter tab that shows every article.',
      initialValue: 'All',
    }),
    defineField({
      name: 'articlesPerPage',
      title: 'Articles Shown at First',
      type: 'number',
      group: 'content',
      description: 'How many articles the grid shows before the "load more" button. Each click shows this many more.',
      initialValue: 9,
      validation: (Rule) => Rule.min(3).max(30).integer(),
    }),
    defineField({
      name: 'loadMoreText',
      title: 'Load More Button Text',
      type: 'string',
      group: 'content',
      description: 'Label of the button under the grid. It is hidden once every article is shown.',
      initialValue: 'Read all stories',
    }),
    defineField({
      name: 'seo',
      title: 'SEO & Metadata',
      type: 'seoMetaFields',
      group: 'seo',
      description: 'Title, description and share image used by search engines and link previews.',
    }),
  ],
  preview: { prepare: () => ({ title: 'News and Insights Page' }) },
});
