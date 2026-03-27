const CK_BASE = 'https://api.convertkit.com/v3';

async function ckPost(path: string, body: Record<string, unknown>) {
  const res = await fetch(`${CK_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ api_key: import.meta.env.CONVERTKIT_API_KEY, ...body }),
  });
  if (!res.ok) throw new Error(`ConvertKit error ${res.status}: ${await res.text()}`);
  return res.json();
}

export async function subscribeToForm(
  formId: string,
  email: string,
  firstName: string,
  tags: string[] = [],
  fields: Record<string, string> = {}
): Promise<void> {
  await ckPost(`/forms/${formId}/subscribe`, {
    email,
    first_name: firstName,
    tags,
    fields,
  });
}

export async function addTagToSubscriber(email: string, tagId: string): Promise<void> {
  await ckPost(`/tags/${tagId}/subscribe`, { email });
}

export async function sendBroadcast(
  subject: string,
  content: string,
  previewText?: string
): Promise<void> {
  const res = await fetch(`${CK_BASE}/broadcasts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_secret: import.meta.env.CONVERTKIT_API_SECRET,
      subject,
      content,
      preview_text: previewText,
      email_layout_template: 'default',
      published: true,
      send_at: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error(`ConvertKit broadcast error ${res.status}: ${await res.text()}`);
}

export function buildBlogBroadcast(
  title: string,
  excerpt: string,
  postUrl: string,
  coverImageUrl?: string
): { subject: string; content: string; previewText: string } {
  const subject = `New from IVX Studio: ${title}`;
  const previewText = excerpt;
  const content = `
<div style="font-family: 'DM Sans', sans-serif; max-width: 600px; margin: 0 auto; background: #F5F3EF; padding: 40px 32px;">
  <div style="border-top: 3px solid #A38C5E; margin-bottom: 32px;"></div>
  <p style="color: #A38C5E; font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; margin: 0 0 16px;">IVX Studio · AI in Architecture</p>
  ${coverImageUrl ? `<img src="${coverImageUrl}" alt="${title}" style="width: 100%; border-radius: 4px; margin-bottom: 24px;" />` : ''}
  <h1 style="font-family: 'Cormorant Garamond', Georgia, serif; font-size: 32px; font-weight: 400; color: #1F2A44; line-height: 1.2; margin: 0 0 16px;">${title}</h1>
  <p style="color: #3a4460; font-size: 16px; line-height: 1.7; margin: 0 0 24px;">${excerpt}</p>
  <a href="${postUrl}" style="display: inline-block; background: #1F2A44; color: #F5F3EF; text-decoration: none; padding: 14px 28px; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; font-family: 'DM Sans', sans-serif;">Read the Article →</a>
  <div style="border-top: 1px solid #A9A9A9; margin: 40px 0 24px;"></div>
  <p style="color: #A9A9A9; font-size: 12px; margin: 0;">IVX Studio · AI in Architecture Workshops · <a href="{{ unsubscribe_url }}" style="color: #A9A9A9;">Unsubscribe</a></p>
</div>
  `.trim();
  return { subject, content, previewText };
}
