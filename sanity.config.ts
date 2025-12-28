import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { deskStructure } from './studio/deskStructure';
import { schemaTypes } from './studio/schema';

const envBasePath =
    typeof process !== 'undefined' && process.env && typeof process.env.SANITY_STUDIO_BASEPATH === 'string'
        ? process.env.SANITY_STUDIO_BASEPATH
        : undefined;

// Embedded Studio (inside the main Vite app) should live at /studio.
// Standalone Studio (sanity dev/build/deploy) should typically live at / on its own domain.
const basePath = (envBasePath || '/studio').startsWith('/') ? (envBasePath || '/studio') : `/${envBasePath || '/studio'}`;

export default defineConfig({
    name: 'default',
    title: 'Just Being Sweeney',

    projectId: 'qkvzxloa',
    dataset: 'production',

    basePath,

    plugins: [structureTool({ structure: deskStructure })],

    schema: {
        types: schemaTypes,
    },
});
