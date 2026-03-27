import type { APIRoute } from 'astro';
import { subscribeToForm } from '../../lib/convertkit';
import { alertIva, buildNewInquiryAlert, buildNewLeadAlert } from '../../lib/vonage';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { name, email, company, message, team_size, type } = body;

    if (!email || !name) {
      return new Response(JSON.stringify({ error: 'Name and email are required.' }), { status: 400 });
    }

    const fields: Record<string, string> = {};
    if (company) fields.company = company;
    if (team_size) fields.team_size = team_size;
    if (message) fields.message = message.slice(0, 500);

    if (type === 'inquiry') {
      const formId = import.meta.env.CONVERTKIT_INQUIRY_FORM_ID;
      if (formId) {
        await subscribeToForm(formId, email, name, ['inquiry'], fields);
      }
      await alertIva(buildNewInquiryAlert(name, company || 'Unknown firm', email));
    } else if (type === 'lead-magnet') {
      const formId = import.meta.env.CONVERTKIT_LEAD_MAGNET_FORM_ID;
      if (formId) {
        await subscribeToForm(formId, email, name, ['lead-magnet'], fields);
      }
      await alertIva(buildNewLeadAlert(name, email, 'AI Readiness Checklist'));
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[subscribe]', err);
    return new Response(JSON.stringify({ error: 'Internal server error.' }), { status: 500 });
  }
};
