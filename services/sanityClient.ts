import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'qkvzxloa',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  useCdn: false, // set to `false` to bypass the edge cache for immediate updates
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2024-03-17',
});

const builder = createImageUrlBuilder(client);

export function urlFor(source: any) {
  return builder.image(source);
}

// GROQ Queries
export const queries = {
  projects: `*[_type == "project" && defined(slug.current)] | order(coalesce(publishedAt, year) desc) {
    _id,
    title,
    "id": slug.current,
    category,
    "imageUrl": mainImage.asset->url,
    "galleryImages": galleryImages[].asset->url,
    year,
    location,
    description,
    size
  }`,
  projectBySlug: `*[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    "id": slug.current,
    category,
    "imageUrl": mainImage.asset->url,
    "galleryImages": galleryImages[].asset->url,
    year,
    location,
    description,
    size
  }`,
  locations: `*[_type == "location"] {
    "id": _id,
    title,
    description,
    top,
    left,
    "imageUrl": image.asset->url
  }`,
  gear: `*[_type == "gearItem"] {
    _id,
    name,
    type,
    iconName,
    "imageUrl": image.asset->url
  }`,
  vibeCoding: `*[_type == "codingProject" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    "id": slug.current,
    title,
    description,
    excerpt,
    tags,
    "imageUrl": image.asset->url,
    publishedAt,
    demoUrl,
    repoUrl
  }`,
  vibeBySlug: `*[_type == "codingProject" && slug.current == $slug][0] {
    _id,
    "id": slug.current,
    title,
    description,
    excerpt,
    tags,
    "imageUrl": image.asset->url,
    publishedAt,
    demoUrl,
    repoUrl,
    body
  }`,
  photosList: `*[_type == "photo" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    "id": slug.current,
    title,
    caption,
    publishedAt,
    "imageUrl": image.asset->url
  }`,
  photoBySlug: `*[_type == "photo" && slug.current == $slug][0] {
    _id,
    "imageUrl": image.asset->url
  }`,
  hero: `*[_id == "hero"][0] {
    title,
    subtitle,
    "imageUrl": backgroundImage.asset->url,
    ctaText,
    ctaLink
  }`,
  intro: `*[_id == "intro"][0] {
    title,
    body,
    "imageUrl": portraitImage.asset->url,
    gearText
  }`,
  shopItems: `*[_type == "shopItem"] {
    _id,
    title,
    description,
    price,
    "imageUrl": image.asset->url,
    isLimited
  }`
};
