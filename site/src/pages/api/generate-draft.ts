import type { APIRoute } from 'astro';
import { generateBlogDraft } from '../../lib/openai';
import { getSanityWriteClient } from '../../lib/sanity';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const { topic, keywords = [] } = await request.json();

    if (!topic || typeof topic !== 'string') {
      return new Response(JSON.stringify({ error: 'topic is required.' }), { status: 400 });
    }

    const draft = await generateBlogDraft(topic, keywords);

    // Create draft document in Sanity
    const doc = await getSanityWriteClient().create({
      _type: 'blogPost',
      title: draft.title,
      slug: {
        _type: 'slug',
        current: draft.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
      },
      excerpt: draft.excerpt,
      seoTitle: draft.seoTitle,
      seoDescription: draft.seoDescription,
      body: [
        {
          _type: 'block',
          _key: 'intro',
          style: 'normal',
          children: [{ _type: 'span', text: draft.body, marks: [] }],
        },
      ],
      status: 'draft',
      publishedAt: new Date().toISOString(),
    });

    return new Response(JSON.stringify({ success: true, documentId: doc._id, draft }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[generate-draft]', err);
    return new Response(JSON.stringify({ error: 'Failed to generate draft.' }), { status: 500 });
  }
};
