import { defineField } from 'sanity';

export default defineField({
  name: 'openGraph',
  title: 'Open Graph',
  type: 'object',
  description:
    'Control how your content appears when shared on social media platforms (e.g., Facebook, LinkedIn) or in messaging apps (e.g., Slack, WhatsApp).',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'reference',
      to: [{ type: 'imageAsset' }],
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'string',
    }),
    defineField({
      name: 'siteName',
      title: 'Site Name',
      type: 'string',
      description: 'Defaults to Astro Starter when left blank.',
    }),
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      hidden: true,
    }),
  ],
});
