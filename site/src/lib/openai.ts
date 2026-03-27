import OpenAI from 'openai';

let _client: OpenAI | null = null;

function getClient(): OpenAI {
  if (!_client) {
    _client = new OpenAI({ apiKey: import.meta.env.OPENAI_API_KEY });
  }
  return _client;
}

export interface BlogDraft {
  title: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  body: string;
}

export async function generateBlogDraft(topic: string, keywords: string[] = []): Promise<BlogDraft> {
  const client = getClient();
  const keywordStr = keywords.length ? `Focus keywords: ${keywords.join(', ')}.` : '';

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are a content strategist for IVX Studio, the brand of Iva Vukovic — an architect and AI workshop facilitator. 
You write authoritative, insightful blog posts for architecture firm owners and decision makers who want to understand AI's role in their practice.
Tone: knowledgeable, warm, direct. Not tech-jargon heavy. Focus on business impact and real-world application.
Always position Iva as a credible practitioner who has done this work inside architecture firms.`,
      },
      {
        role: 'user',
        content: `Write a complete blog post on: "${topic}". ${keywordStr}

Return a JSON object with these exact keys:
- title: compelling headline (60 chars max)
- excerpt: 2-sentence teaser for the blog listing (150 chars max)
- seoTitle: SEO title tag (60 chars max)
- seoDescription: meta description (155 chars max)
- body: full blog post in markdown format with ## H2 headings, 3-5 sections, ~800-1000 words. End with a CTA paragraph inviting readers to book a discovery call or attend an AI in Architecture workshop.`,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  });

  return JSON.parse(response.choices[0].message.content ?? '{}') as BlogDraft;
}

export async function generateMarketingImage(topic: string): Promise<string> {
  const client = getClient();

  const response = await client.images.generate({
    model: 'dall-e-3',
    prompt: `Professional architectural photography style image for a blog post about: "${topic}".
Visual style: dark midnight blue tones, warm bronze metallic accents, minimal negative space, high-end architectural magazine editorial quality, dramatic lighting. 
No text, no people. Abstract architectural forms or details. Premium luxury aesthetic.
Aspect ratio: wide landscape format.`,
    size: '1792x1024',
    quality: 'hd',
    n: 1,
  });

  return response.data[0].url ?? '';
}
