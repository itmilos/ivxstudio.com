const LINKEDIN_API = 'https://api.linkedin.com/v2';

export async function postToLinkedIn(text: string, articleUrl: string, imageUrn?: string): Promise<void> {
  const token = import.meta.env.LINKEDIN_ACCESS_TOKEN;
  const personUrn = import.meta.env.LINKEDIN_PERSON_URN;

  const body: Record<string, unknown> = {
    author: personUrn,
    lifecycleState: 'PUBLISHED',
    specificContent: {
      'com.linkedin.ugc.ShareContent': {
        shareCommentary: { text },
        shareMediaCategory: imageUrn ? 'IMAGE' : 'ARTICLE',
        media: [
          imageUrn
            ? { status: 'READY', media: imageUrn }
            : {
                status: 'READY',
                originalUrl: articleUrl,
              },
        ],
      },
    },
    visibility: {
      'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC',
    },
  };

  const response = await fetch(`${LINKEDIN_API}/ugcPosts`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'X-Restli-Protocol-Version': '2.0.0',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`LinkedIn API error ${response.status}: ${err}`);
  }
}

export function buildLinkedInCaption(title: string, excerpt: string, url: string): string {
  return `${title}\n\n${excerpt}\n\n→ Read more: ${url}\n\n#AIinArchitecture #ArchitectureFirms #AIWorkshop #DigitalTransformation #IVXStudio`;
}
