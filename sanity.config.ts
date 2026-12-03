import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';

// Schemas and sidebar live in studio/ (shared with the standalone Studio CLI used for typegen/deploy)
import { schemaTypes } from './studio/schemaTypes';
import { structure } from './studio/structure';

// Embedded Studio, served by the site at /studio (see the sanity() integration in astro.config.mjs)
export default defineConfig({
  name: 'default',
  title: 'Northstar',
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID,
  dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
