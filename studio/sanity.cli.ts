import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET,
  },
  deployment: {
    autoUpdates: true,
  },
  typegen: {
    schema: './schema.json',
    generates: './sanity.types.ts',
    path: '**/*.ts',
  },
});
