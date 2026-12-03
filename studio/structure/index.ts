import { ComposeIcon, DocumentTextIcon, ImageIcon, TagIcon } from '@sanity/icons';
import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Northstar Content')
    .items([
      S.listItem()
        .title('News and Insights')
        .icon(ComposeIcon)
        .child(
          S.list()
            .title('News and Insights')
            .items([
              S.listItem()
                .title('Page Settings')
                .icon(ComposeIcon)
                .child(S.document().schemaType('newsPage').documentId('newsPage')),
              S.listItem()
                .title('Articles')
                .icon(DocumentTextIcon)
                .child(
                  S.documentTypeList('newsArticle')
                    .title('Articles')
                    .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }]),
                ),
              S.listItem()
                .title('Categories')
                .icon(TagIcon)
                .child(
                  S.documentTypeList('newsCategory')
                    .title('Categories')
                    .defaultOrdering([{ field: 'order', direction: 'asc' }]),
                ),
            ]),
        ),

      // Images that can be picked as SEO / social share images
      S.documentTypeListItem('imageAsset').title('Images').icon(ImageIcon),
    ]);
