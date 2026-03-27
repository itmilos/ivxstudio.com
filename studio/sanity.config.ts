import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';
import { aiToolsPlugin } from './plugins/ai-tools';

export default defineConfig({
  name: 'ivx-studio',
  title: 'IVX Studio CMS',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('IVX Studio')
          .items([
            S.listItem()
              .title('Blog Posts')
              .child(S.documentTypeList('blogPost').title('Blog Posts')),
            S.listItem()
              .title('Workshops')
              .child(S.documentTypeList('workshop').title('Workshops')),
            S.divider(),
            S.listItem()
              .title('Social Drafts')
              .child(S.documentTypeList('socialDraft').title('Social Drafts')),
          ]),
    }),
    visionTool(),
    aiToolsPlugin(),
  ],

  schema: {
    types: schemaTypes,
  },
});
