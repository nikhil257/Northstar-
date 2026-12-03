import { ComposeIcon, DocumentTextIcon, TagIcon, UploadIcon } from '@sanity/icons';
import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Astro Starter Content')
    .items([
      S.listItem()
        .title('Home Page')
        .id('homePage')
        .child(S.document().schemaType('homePage').documentId('homePage')),

      S.listItem()
        .title('Pages')
        .id('pages')
        .child(
          S.documentList()
            .title('Pages')
            .filter('_type == "page"')
            .defaultOrdering([{ field: '_updatedAt', direction: 'desc' }]),
        ),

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

      S.listItem()
        .title('Blogs')
        .id('blogs')
        .child(
          S.documentList()
            .title('Blogs')
            .filter('_type == "blogPost"')
            .defaultOrdering([{ field: '_updatedAt', direction: 'desc' }]),
        ),

      S.listItem()
        .title('Assets')
        .icon(UploadIcon)
        .child(
          S.list()
            .title('Assets')
            .items([
              S.documentTypeListItem('video').title('Videos'),
              S.documentTypeListItem('imageAsset').title('Images'),
            ]),
        ),
    ]);
