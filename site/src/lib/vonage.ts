async function sendSms(to: string, text: string): Promise<void> {
  const params = new URLSearchParams({
    api_key: import.meta.env.VONAGE_API_KEY,
    api_secret: import.meta.env.VONAGE_API_SECRET,
    to,
    from: import.meta.env.VONAGE_FROM_NUMBER || 'IVXStudio',
    text,
  });

  const res = await fetch('https://rest.nexmo.com/sms/json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  if (!res.ok) throw new Error(`Vonage SMS error ${res.status}`);

  const data = await res.json();
  if (data.messages?.[0]?.status !== '0') {
    throw new Error(`Vonage SMS failed: ${data.messages?.[0]?.['error-text']}`);
  }
}

export async function alertIva(message: string): Promise<void> {
  await sendSms(import.meta.env.IVA_PHONE_NUMBER, `[IVX Studio] ${message}`);
}

export async function sendBookingConfirmation(phone: string, workshopTitle: string, date: string): Promise<void> {
  await sendSms(
    phone,
    `Hi! Your booking for the IVX Studio workshop "${workshopTitle}" on ${date} is confirmed. Check your email for details. Questions? Reply to this message.`
  );
}

export async function sendWorkshopReminder(phone: string, workshopTitle: string, daysUntil: number): Promise<void> {
  const when = daysUntil === 1 ? 'tomorrow' : `in ${daysUntil} days`;
  await sendSms(
    phone,
    `Reminder: Your IVX Studio AI in Architecture workshop "${workshopTitle}" is ${when}. See you there! — Iva`
  );
}

export function buildNewInquiryAlert(name: string, company: string, email: string): string {
  return `New inquiry: ${name} from ${company} (${email}). Reply via ConvertKit or email directly.`;
}

export function buildNewLeadAlert(name: string, email: string, leadType: string): string {
  return `New lead: ${name} (${email}) downloaded the ${leadType}. Check ConvertKit.`;
}
