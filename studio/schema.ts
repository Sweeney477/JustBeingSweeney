import { defineType, defineField } from 'sanity';

export const project = defineType({
    name: 'project',
    title: 'Photography Project',
    type: 'document',
    fields: [
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } }),
        defineField({ name: 'category', title: 'Category', type: 'string' }),
        defineField({ name: 'featured', title: 'Featured on Home', type: 'boolean', initialValue: true }),
        defineField({ name: 'publishedAt', title: 'Published At', type: 'datetime' }),
        defineField({ name: 'mainImage', title: 'Main Image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'galleryImages', title: 'Gallery Images', type: 'array', of: [{ type: 'image' }] }),
        defineField({ name: 'description', title: 'Description', type: 'text' }),
        defineField({ name: 'year', title: 'Year', type: 'string' }),
        defineField({ name: 'location', title: 'Location', type: 'string' }),
        defineField({ name: 'size', title: 'Display Size', type: 'string', options: { list: ['normal', 'tall', 'large'] } }),
        defineField({ name: 'seoTitle', title: 'SEO Title', type: 'string' }),
        defineField({ name: 'seoDescription', title: 'SEO Description', type: 'text' }),
    ],
});

export const location = defineType({
    name: 'location',
    title: 'Map Location',
    type: 'document',
    fields: [
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'description', title: 'Description', type: 'text' }),
        defineField({ name: 'top', title: 'Top Position (%)', type: 'string' }),
        defineField({ name: 'left', title: 'Left Position (%)', type: 'string' }),
        defineField({ name: 'image', title: 'Image', type: 'image' }),
    ],
});

export const gearItem = defineType({
    name: 'gearItem',
    title: 'Gear Item',
    type: 'document',
    fields: [
        defineField({ name: 'name', title: 'Name', type: 'string' }),
        defineField({ name: 'type', title: 'Type', type: 'string' }),
        defineField({ name: 'iconName', title: 'Icon Name (Lucide)', type: 'string' }),
        defineField({ name: 'image', title: 'Image', type: 'image' }),
    ],
});

export const codingProject = defineType({
    name: 'codingProject',
    title: 'Vibe Coding Project',
    type: 'document',
    fields: [
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } }),
        defineField({ name: 'featured', title: 'Featured on Home', type: 'boolean', initialValue: true }),
        defineField({ name: 'publishedAt', title: 'Published At', type: 'datetime' }),
        defineField({ name: 'excerpt', title: 'Excerpt (short)', type: 'text' }),
        defineField({ name: 'description', title: 'Description', type: 'text' }),
        defineField({
            name: 'body',
            title: 'Body',
            type: 'array',
            of: [
                { type: 'block' },
                { type: 'image', options: { hotspot: true } }
            ]
        }),
        defineField({ name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] }),
        defineField({ name: 'image', title: 'Image', type: 'image' }),
        defineField({ name: 'demoUrl', title: 'Demo URL', type: 'string' }),
        defineField({ name: 'repoUrl', title: 'Repo URL', type: 'string' }),
        defineField({ name: 'seoTitle', title: 'SEO Title', type: 'string' }),
        defineField({ name: 'seoDescription', title: 'SEO Description', type: 'text' }),
    ],
});

export const photo = defineType({
    name: 'photo',
    title: 'Photo',
    type: 'document',
    fields: [
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } }),
        defineField({ name: 'publishedAt', title: 'Published At', type: 'datetime' }),
        defineField({ name: 'caption', title: 'Caption', type: 'text' }),
        defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'seoTitle', title: 'SEO Title', type: 'string' }),
        defineField({ name: 'seoDescription', title: 'SEO Description', type: 'text' }),
    ],
});

export const hero = defineType({
    name: 'hero',
    title: 'Hero Section',
    type: 'document',
    fields: [
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'subtitle', title: 'Subtitle', type: 'text' }),
        defineField({ name: 'backgroundImage', title: 'Background Image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'ctaText', title: 'CTA Button Text', type: 'string' }),
        defineField({ name: 'ctaLink', title: 'CTA Button Link', type: 'string' }),
    ],
});

export const intro = defineType({
    name: 'intro',
    title: 'Intro Section',
    type: 'document',
    fields: [
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'body', title: 'Body Text', type: 'array', of: [{ type: 'block' }] }),
        defineField({ name: 'portraitImage', title: 'Portrait Image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'gearText', title: 'Gear Text (e.g. Shot on Nikon Z7)', type: 'string' }),
    ],
});

export const shopItem = defineType({
    name: 'shopItem',
    title: 'Shop Item',
    type: 'document',
    fields: [
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'description', title: 'Description', type: 'string' }),
        defineField({ name: 'price', title: 'Price', type: 'string' }),
        defineField({ name: 'image', title: 'Image', type: 'image' }),
        defineField({ name: 'isLimited', title: 'Limited Edition', type: 'boolean' }),
    ],
});

export const schemaTypes = [project, location, gearItem, codingProject, photo, hero, intro, shopItem];
