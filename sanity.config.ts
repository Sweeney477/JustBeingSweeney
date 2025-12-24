import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './studio/schema';

export default defineConfig({
    name: 'default',
    title: 'Just Being Sweeney',

    projectId: 'qkvzxloa',
    dataset: 'production',

    basePath: '/studio',

    plugins: [structureTool()],

    schema: {
        types: schemaTypes,
    },
});
