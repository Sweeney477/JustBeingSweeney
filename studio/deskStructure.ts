import { structureTool } from 'sanity/structure';

export const deskStructure = (S: any) =>
    S.list()
        .title('Website Content')
        .items([
            // Home Page Sections (Singletons)
            S.listItem()
                .title('Home Page Settings')
                .child(
                    S.list()
                        .title('Home Page Sections')
                        .items([
                            S.listItem()
                                .title('Hero Section')
                                .child(S.document().schemaType('hero').documentId('hero')),
                            S.listItem()
                                .title('Intro Section')
                                .child(S.document().schemaType('intro').documentId('intro')),
                        ])
                ),
            S.divider(),
            // Regular content
            ...S.documentTypeListItems().filter(
                (listItem: any) => !['hero', 'intro'].includes(listItem.getId())
            ),
        ]);
