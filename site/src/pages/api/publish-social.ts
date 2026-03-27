import type { APIRoute } from 'astro';
import { createHmac } from 'crypto';
import { postToLinkedIn, buildLinkedInCaption } from '../../lib/linkedin';
import { sendBroadcast, buildBlogBroadcast } from '../../lib/convertkit';

export const prerender = false;

async function verifyWebhookSignature(request: Request): Promise<boolean> {
  const secret = import.meta.env.WEBHOOK_SECRET;
  if (!secret) return true; // skip verification if not configured

  const signature = request.headers.get('sanity-webhook-signature') || request.headers.get('x-webhook-signature');
  if (!signature) return false;

  const body = await request.clone().text();
  const hmac = createHmac('sha256', secret).update(body).digest('hex');
  return `sha256=${hmac}` === signature;
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const isValid = await verifyWebhookSignature(request);
    if (!isValid) {
      return new Response(JSON.stringify({ error: 'Invalid webhook signature.' }), { status: 401 });
    }

    const payload = await request.json();
    const { _type, title, slug, excerpt, coverImageUrl } = payload;

    if (_type !== 'blogPost') {
      return new Response(JSON.stringify({ skipped: true, reason: 'Not a blogPost document.' }), { status: 200 });
    }

    const siteUrl = import.meta.env.PUBLIC_SITE_URL || 'https://ivxstudio.com';
    const postUrl = `${siteUrl}/blog/${slug?.current || slug}`;

    const results: Record<string, string> = {};

    // Post to LinkedIn
    try {
      const caption = buildLinkedInCaption(title, excerpt || '', postUrl);
      await postToLinkedIn(caption, postUrl);
      results.linkedin = 'posted';
    } catch (err) {
      console.error('[publish-social] LinkedIn error:', err);
      results.linkedin = 'error';
    }

    // Send ConvertKit broadcast
    try {
      const { subject, content, previewText } = buildBlogBroadcast(title, excerpt || '', postUrl, coverImageUrl);
      await sendBroadcast(subject, content, previewText);
      results.convertkit = 'sent';
    } catch (err) {
      console.error('[publish-social] ConvertKit error:', err);
      results.convertkit = 'error';
    }

    // Forward to Make.com for Houzz workflow
    try {
      const makeUrl = import.meta.env.MAKE_WEBHOOK_URL;
      if (makeUrl) {
        await fetch(makeUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, excerpt, postUrl, coverImageUrl, platform: 'houzz' }),
        });
        results.houzz = 'forwarded-to-make';
      }
    } catch (err) {
      console.error('[publish-social] Make.com error:', err);
      results.houzz = 'error';
    }

    return new Response(JSON.stringify({ success: true, results }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[publish-social]', err);
    return new Response(JSON.stringify({ error: 'Internal server error.' }), { status: 500 });
  }
};
