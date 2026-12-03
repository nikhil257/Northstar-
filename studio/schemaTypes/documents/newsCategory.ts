import { defineField, defineType } from 'sanity';
import { TagIcon } from '@sanity/icons';

// Category of a News and Insight article (Spotlight, Announcement, Insight, News ...)
export const newsCategory = defineType({
  name: 'newsCategory',
  title: 'News Category',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Name',
      type: 'string',
      description: 'Singular name shown on each article card next to the date, e.g. "Spotlight".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Unique ID used by the filter tabs. Click "Generate" to create it from the name.',
      options: { source: 'title', maxLength: 64 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tabLabel',
      title: 'Filter Tab Label',
      type: 'string',
      description: 'Plural label for the filter tab on the News and Insights page, e.g. "Spotlights". Leave empty to use the name.',
    }),
    defineField({
      name: 'showInFilters',
      title: 'Show as Filter Tab',
      type: 'boolean',
      description: 'Turn off to hide this category from the filter tabs. Its articles still appear under "All".',
      initialValue: true,
    }),
    defineField({
      name: 'order',
      title: 'Tab Order',
      type: 'number',
      description: 'Position of the filter tab, lowest first (1, 2, 3 ...).',
      initialValue: 10,
    }),
  ],
  orderings: [{ title: 'Tab order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'title', tab: 'tabLabel', order: 'order', shown: 'showInFilters' },
    prepare: ({ title, tab, order, shown }) => ({
      title,
      subtitle: shown === false ? 'Hidden from filter tabs' : `Tab ${order ?? '-'}: ${tab || title}`,
    }),
  },
});
