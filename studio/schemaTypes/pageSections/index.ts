import { defineArrayMember, defineField } from 'sanity';

import cta from './cta';
import hero from './hero';
import features from './features';

// All the page-builder sections go here. Add a new section's schema, import
// it, and list it in this array — see GUIDE.md for the
// full recipe (schema -> query fragment -> Astro component -> registry).
const pageSectionsObjects = [cta, hero, features];

export default defineField({
  name: 'pageSections',
  title: 'Page Builder',
  type: 'array',
  of: pageSectionsObjects.map(({ name }) => defineArrayMember({ type: name })),
  group: 'content',
});
