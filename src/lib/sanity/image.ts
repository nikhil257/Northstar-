import createImageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

import { client } from './client';
import type { CustomImageType } from '../../types/seo';

const builder = client ? createImageUrlBuilder(client) : null;

export function urlForImage(source?: SanityImageSource | null) {
  return builder && source ? builder.image(source) : null;
}

export function resolveOpenGraphImage(image?: CustomImageType | null, width = 1200, height = 627) {
  if (!image) return undefined;
  const url = urlForImage(image as SanityImageSource)?.width(width).height(height).fit('crop').url();
  if (!url) return undefined;
  return { url, width, height };
}
