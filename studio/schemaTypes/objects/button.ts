import { ComponentIcon } from '@sanity/icons';
import { defineField, defineType } from 'sanity';

import { capitalize } from '../../utils/strings';
import { createRadioListLayout } from '../../utils/schema';

const buttonVariants = ['default', 'secondary', 'outline'];

export default defineType({
  name: 'button',
  title: 'Button',
  type: 'object',
  icon: ComponentIcon,
  fields: [
    defineField({
      name: 'variant',
      type: 'string',
      initialValue: () => 'default',
      options: createRadioListLayout(buttonVariants, { direction: 'horizontal' }),
    }),
    defineField({
      name: 'withoutBackground',
      type: 'boolean',
      initialValue: () => false,
      hidden: ({ parent }) => parent?.variant !== 'outline',
      description:
        'Setting this field to true renders the button without a white background, making it look like an outline-white button.',
    }),
    defineField({
      name: 'icon',
      type: 'image',
      fields: [defineField({ name: 'alt', type: 'string', title: 'Alternative text' })],
    }),
    defineField({
      name: 'hoverIcon',
      type: 'image',
      fields: [defineField({ name: 'alt', type: 'string', title: 'Alternative text' })],
      hidden: ({ parent }) => parent?.variant !== 'outline',
    }),
    defineField({
      name: 'text',
      title: 'Button Text',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'buttonType',
      type: 'string',
      initialValue: 'default',
      options: createRadioListLayout(['default', 'popup'], { direction: 'horizontal' }),
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'link',
      hidden: ({ parent }) => parent?.buttonType === 'popup',
    }),
  ],
  preview: {
    select: {
      title: 'text',
      variant: 'variant',
      icon: 'icon',
    },
    prepare: ({ title, variant, icon }) => ({
      title: title || 'Untitled Button',
      subtitle: capitalize(variant ?? 'default'),
      media: icon,
    }),
  },
});
