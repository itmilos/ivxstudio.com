import { definePlugin } from 'sanity';
import type { DocumentActionComponent, DocumentActionProps } from 'sanity';

const SITE_URL = process.env.SANITY_STUDIO_SITE_URL || 'https://ivxstudio.com';

function GenerateDraftAction(props: DocumentActionProps): ReturnType<DocumentActionComponent> | null {
  const { type, id, draft } = props;
  if (type !== 'blogPost') return null;

  return {
    label: '✨ Generate AI Draft',
    tone: 'positive',
    onHandle: async () => {
      const title = (draft as any)?.title || 'AI in Architecture';
      try {
        const res = await fetch(`${SITE_URL}/api/generate-draft`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic: title, keywords: ['AI', 'architecture', 'firm owners'] }),
        });
        const data = await res.json();
        if (data.success) {
          alert(`✅ Draft created in Sanity! Document ID: ${data.documentId}`);
        } else {
          alert(`❌ Error: ${data.error}`);
        }
      } catch (err) {
        alert(`❌ Failed to connect to the site API. Is the site deployed?`);
      }
      props.onComplete();
    },
  };
}

function GenerateImageAction(props: DocumentActionProps): ReturnType<DocumentActionComponent> | null {
  const { type, draft } = props;
  if (!['blogPost', 'workshop'].includes(type)) return null;

  return {
    label: '🎨 Generate Cover Image',
    onHandle: async () => {
      const title = (draft as any)?.title;
      if (!title) {
        alert('Add a title first, then generate an image.');
        props.onComplete();
        return;
      }
      try {
        const res = await fetch(`${SITE_URL}/api/generate-image`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic: title, filename: title }),
        });
        const data = await res.json();
        if (data.success) {
          alert(`✅ Image generated and uploaded to Sanity assets!\nAsset ID: ${data.assetId}\n\nGo to the Cover Image field and select "From asset library".`);
        } else {
          alert(`❌ Error: ${data.error}`);
        }
      } catch {
        alert(`❌ Failed to generate image. Is the site deployed and OPENAI_API_KEY set?`);
      }
      props.onComplete();
    },
  };
}

function PublishSocialAction(props: DocumentActionProps): ReturnType<DocumentActionComponent> | null {
  const { type, published } = props;
  if (type !== 'blogPost') return null;
  if (!published) return null;

  return {
    label: '📤 Post to Social',
    tone: 'caution',
    onHandle: async () => {
      const confirmed = confirm('This will post to LinkedIn and notify you for Houzz. Continue?');
      if (!confirmed) { props.onComplete(); return; }

      try {
        const res = await fetch(`${SITE_URL}/api/publish-social`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(published),
        });
        const data = await res.json();
        if (data.success) {
          alert(`✅ Posted!\nLinkedIn: ${data.results?.linkedin}\nConvertKit: ${data.results?.convertkit}\nHouzz: ${data.results?.houzz}`);
        } else {
          alert(`❌ Error: ${data.error}`);
        }
      } catch {
        alert('❌ Failed to post. Check API keys and deployment.');
      }
      props.onComplete();
    },
  };
}

export const aiToolsPlugin = definePlugin({
  name: 'ivx-ai-tools',
  document: {
    actions: (prev, context) => {
      const extraActions: DocumentActionComponent[] = [];

      if (context.schemaType === 'blogPost') {
        extraActions.push(GenerateDraftAction as DocumentActionComponent);
        extraActions.push(GenerateImageAction as DocumentActionComponent);
        extraActions.push(PublishSocialAction as DocumentActionComponent);
      } else if (context.schemaType === 'workshop') {
        extraActions.push(GenerateImageAction as DocumentActionComponent);
      }

      return [...extraActions, ...prev];
    },
  },
});
