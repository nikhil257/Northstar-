// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

import tailwindcss from '@tailwindcss/vite';

const { PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET } = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');

// https://astro.build/config
export default defineConfig({
  output: 'static',
  integrations: [
    // Sanity Studio embedded at /studio (sanity.config.ts). On a static site it is one page that uses
    // hash URLs inside the Studio (/studio#/structure/...), so it needs no server.
    sanity({
      projectId: PUBLIC_SANITY_PROJECT_ID,
      dataset: PUBLIC_SANITY_DATASET || 'production',
      useCdn: false,
      studioBasePath: '/studio',
    }),
    react(),
  ],
  vite: {
    plugins: [tailwindcss()],
    // The schemas in studio/ must use the site's copy of these packages (studio/ has its own node_modules)
    resolve: {
      dedupe: ['sanity', '@sanity/vision', 'react', 'react-dom', 'react-is', 'styled-components'],
    },
  },
});
