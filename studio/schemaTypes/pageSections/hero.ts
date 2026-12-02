import { PresentationIcon } from '@sanity/icons';
import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'hero',
  title: 'Hero',
  type: 'object',
  icon: PresentationIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
    }),
    defineField({
      name: 'techStack',
      title: 'Tech stack',
      description: 'Short labels shown under the subtitle (e.g. Next.js, Sanity). Leave empty to use the starter defaults.',
      type: 'array',
      of: [{ type: 'string', validation: (Rule) => Rule.max(30) }],
      options: { layout: 'tags' },
      validation: (Rule) => Rule.max(8),
    }),
    defineField({
      name: 'buttons',
      type: 'array',
      of: [{ type: 'button' }],
    }),
    defineField({
      name: 'imageAsset',
      title: 'Image',
      type: 'reference',
      to: [{ type: 'imageAsset' }],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subheading: 'subtitle',
      image: 'imageAsset.image',
    },
    prepare({ title, subheading, image }) {
      return {
        title: title || 'Untitled Hero',
        subtitle: subheading || 'No subheading',
        media: image || PresentationIcon,
      };
    },
  },
});
