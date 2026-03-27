import { createClient } from '@sanity/client';

function getProjectId() {
  return import.meta.env.PUBLIC_SANITY_PROJECT_ID || import.meta.env.SANITY_PROJECT_ID || 'placeholder';
}

function getDataset() {
  return import.meta.env.PUBLIC_SANITY_DATASET || import.meta.env.SANITY_DATASET || 'production';
}

let _readClient: ReturnType<typeof createClient> | null = null;
let _writeClient: ReturnType<typeof createClient> | null = null;

export function getSanityClient() {
  if (!_readClient) {
    _readClient = createClient({
      projectId: getProjectId(),
      dataset: getDataset(),
      apiVersion: '2024-01-01',
      useCdn: true,
    });
  }
  return _readClient;
}

export function getSanityWriteClient() {
  if (!_writeClient) {
    _writeClient = createClient({
      projectId: getProjectId(),
      dataset: getDataset(),
      apiVersion: '2024-01-01',
      useCdn: false,
      token: import.meta.env.SANITY_API_TOKEN,
    });
  }
  return _writeClient;
}

// Convenience aliases
export const sanityClient = { fetch: (...args: Parameters<ReturnType<typeof createClient>['fetch']>) => getSanityClient().fetch(...args) };
export const sanityWriteClient = { 
  create: (...args: Parameters<ReturnType<typeof createClient>['create']>) => getSanityWriteClient().create(...args),
  assets: { upload: (...args: any[]) => (getSanityWriteClient().assets as any).upload(...args) }
};

export function imageUrl(ref: string): string {
  const [, id, dimensions, format] = ref.split('-');
  return `https://cdn.sanity.io/images/${import.meta.env.PUBLIC_SANITY_PROJECT_ID}/${import.meta.env.PUBLIC_SANITY_DATASET || 'production'}/${id}-${dimensions}.${format}`;
}

// GROQ queries
export const WORKSHOP_FIELDS = `
  _id,
  title,
  slug,
  format,
  duration,
  excerpt,
  curriculum,
  deliverables,
  pricing,
  availability,
  bookingUrl,
  "coverImageUrl": coverImage.asset->url,
  seoTitle,
  seoDescription,
  _updatedAt
`;

export const BLOG_FIELDS = `
  _id,
  title,
  slug,
  excerpt,
  body,
  "coverImageUrl": coverImage.asset->url,
  publishedAt,
  status,
  seoTitle,
  seoDescription,
  _updatedAt
`;

export async function getAllWorkshops() {
  return sanityClient.fetch(`*[_type == "workshop" && defined(slug)] | order(_updatedAt desc) { ${WORKSHOP_FIELDS} }`);
}

export async function getWorkshopBySlug(slug: string) {
  return sanityClient.fetch(`*[_type == "workshop" && slug.current == $slug][0] { ${WORKSHOP_FIELDS} }`, { slug });
}

export async function getAllBlogPosts() {
  return sanityClient.fetch(`*[_type == "blogPost" && status == "published" && defined(slug)] | order(publishedAt desc) { ${BLOG_FIELDS} }`);
}

export async function getBlogPostBySlug(slug: string) {
  return sanityClient.fetch(`*[_type == "blogPost" && slug.current == $slug][0] { ${BLOG_FIELDS} }`, { slug });
}

export async function uploadImageToSanity(imageBuffer: Buffer, filename: string): Promise<string> {
  const asset = await getSanityWriteClient().assets.upload('image', imageBuffer, {
    filename,
    contentType: 'image/png',
  });
  return asset._id;
}
