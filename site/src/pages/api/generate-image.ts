import type { APIRoute } from 'astro';
import { generateAndUploadImage } from '../../lib/image-gen';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const { topic, documentId, filename } = await request.json();

    if (!topic || typeof topic !== 'string') {
      return new Response(JSON.stringify({ error: 'topic is required.' }), { status: 400 });
    }

    const slug = (filename || topic)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const assetId = await generateAndUploadImage(topic, slug);

    return new Response(JSON.stringify({ success: true, assetId }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[generate-image]', err);
    return new Response(JSON.stringify({ error: 'Failed to generate image.' }), { status: 500 });
  }
};
