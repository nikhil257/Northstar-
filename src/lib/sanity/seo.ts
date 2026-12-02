import { getBaseUrl } from '../get-base-url';
import type { MetaTagType, SeoType } from '../../types/seo';
import { resolveOpenGraphImage } from './image';

function parseAdditionalMetaTags(additionalMetaTags?: MetaTagType[]) {
  if (!additionalMetaTags) return undefined;

  const otherTags: Record<string, string> = {};
  additionalMetaTags.forEach((metaTag) => {
    metaTag?.metaAttributes?.forEach((metaAttribute) => {
      if (!metaAttribute?.attributeKey) return;

      if (metaAttribute.attributeType === 'string' && metaAttribute.attributeValueString) {
        otherTags[metaAttribute.attributeKey] = metaAttribute.attributeValueString;
      }

      if (metaAttribute.attributeType === 'image' && metaAttribute.attributeValueImage?.asset?.url) {
        otherTags[metaAttribute.attributeKey] = metaAttribute.attributeValueImage.asset.url;
      }
    });
  });

  return otherTags;
}

export type FormattedMeta = {
  title: string;
  description?: string;
  keywords?: string[];
  noIndex: boolean;
  canonical: string;
  openGraph?: {
    title?: string;
    description?: string;
    siteName: string;
    image?: { url: string; width: number; height: number };
    type: 'website' | 'article';
    url: string;
  };
  twitter?: {
    site?: string;
    description?: string;
    title?: string;
    image?: { url: string; width: number; height: number };
  };
  other?: Record<string, string>;
};

export const formatMetaData = ({
  seo,
  defaultTitle,
  pageUrl,
  type = 'website',
}: {
  seo?: SeoType | null;
  defaultTitle: string;
  pageUrl: string;
  type?: 'website' | 'article';
}): FormattedMeta => {
  const metaImage = resolveOpenGraphImage(seo?.metaImage);
  const baseUrl = getBaseUrl();

  return {
    title: seo?.metaTitle ?? defaultTitle,
    description: seo?.metaDescription,
    keywords: seo?.seoKeywords,
    noIndex: Boolean(seo?.noIndex),
    canonical: new URL(pageUrl, baseUrl).toString(),
    openGraph: seo?.openGraph
      ? {
          title: seo.openGraph.title || seo.metaTitle || undefined,
          description: seo.openGraph.description || seo.metaDescription || undefined,
          siteName: seo.openGraph.siteName || 'Astro Starter',
          image: seo.openGraph.image ? resolveOpenGraphImage(seo.openGraph.image) : metaImage,
          type,
          url: new URL(pageUrl, baseUrl).toString(),
        }
      : undefined,
    twitter: seo?.twitter
      ? {
          site: seo.twitter.site || undefined,
          description: seo.openGraph?.description || seo.metaDescription || undefined,
          title: seo.openGraph?.title || seo.metaTitle || undefined,
          image: metaImage,
        }
      : undefined,
    other: parseAdditionalMetaTags(seo?.additionalMetaTags),
  };
};
