import type { APIRoute } from 'astro';
import { sendBookingConfirmation, sendWorkshopReminder, alertIva } from '../../lib/vonage';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { action, phone, workshopTitle, date, daysUntil, message } = body;

    switch (action) {
      case 'booking_confirmed':
        if (!phone || !workshopTitle || !date) {
          return new Response(JSON.stringify({ error: 'phone, workshopTitle, date required.' }), { status: 400 });
        }
        await sendBookingConfirmation(phone, workshopTitle, date);
        break;

      case 'workshop_reminder':
        if (!phone || !workshopTitle || !daysUntil) {
          return new Response(JSON.stringify({ error: 'phone, workshopTitle, daysUntil required.' }), { status: 400 });
        }
        await sendWorkshopReminder(phone, workshopTitle, Number(daysUntil));
        break;

      case 'alert_iva':
        if (!message) {
          return new Response(JSON.stringify({ error: 'message required.' }), { status: 400 });
        }
        await alertIva(message);
        break;

      default:
        return new Response(JSON.stringify({ error: `Unknown action: ${action}` }), { status: 400 });
    }

    return new Response(JSON.stringify({ success: true, action }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[sms-notify]', err);
    return new Response(JSON.stringify({ error: 'Failed to send SMS.' }), { status: 500 });
  }
};
