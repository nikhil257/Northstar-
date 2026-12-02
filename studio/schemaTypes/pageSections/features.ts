import { StackCompactIcon } from '@sanity/icons';
import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'featuresSection',
  title: 'Features',
  type: 'object',
  icon: StackCompactIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'string',
    }),
    defineField({
      name: 'buttons',
      title: 'Buttons',
      type: 'array',
      of: [{ type: 'button' }],
    }),
    defineField({
      name: 'featureCards',
      type: 'array',
      of: [{ type: 'featureCard' }],
    }),
  ],
  preview: {
    select: {
      title: 'heading',
    },
  },
});
