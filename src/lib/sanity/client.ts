import { createClient } from '@sanity/client';

import { apiVersion, dataset, projectId } from './env';

export const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;
