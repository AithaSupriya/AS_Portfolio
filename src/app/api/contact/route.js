import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { validateContact } from '@/lib/contactMessage';
import {
  isMailConfigured,
  sendContactNotification,
} from '@/lib/mail';

const DAILY_LIMIT = 3;

function getIP(request) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    '0.0.0.0'
  );
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = validateContact(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const { name, email, message } = parsed.value;
  const canEmail = isMailConfigured();

  if (!supabase && !canEmail) {
    return NextResponse.json({ success: true, delivery: 'mailto' });
  }

  if (supabase) {
    const ip = getIP(request);
    const dayStart = new Date();
    dayStart.setHours(0, 0, 0, 0);
    const { count, error: countError } = await supabase
      .from('inquiries')
      .select('*', { count: 'exact', head: true })
      .eq('ip', ip)
      .gte('created_at', dayStart.toISOString());

    if (!countError && count >= DAILY_LIMIT) {
      return NextResponse.json(
        { error: `Too many messages. You can send up to ${DAILY_LIMIT} messages per day.` },
        { status: 429 }
      );
    }

    const { error: dbError } = await supabase
      .from('inquiries')
      .insert([{ name, email, message, ip }]);
    if (dbError) {
      console.error('Inquiry insert failed', dbError);
    }
  }

  if (!canEmail) {
    return NextResponse.json({ success: true, delivery: 'mailto' });
  }

  const result = await sendContactNotification({ name, email, message });
  if (!result.ok) {
    console.error('Contact email failed:', result.error);
    const authFailed = /Invalid login|BadCredentials|EAUTH|535/i.test(
      String(result.error || '')
    );
    // Configured but auth/send failed — don't pretend mailto succeeded
    return NextResponse.json(
      {
        success: false,
        delivery: 'error',
        error: authFailed
          ? 'Email login failed. Check GMAIL_USER and GMAIL_APP_PASSWORD in .env.local.'
          : 'Could not send email. Please try again later.',
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    success: true,
    delivery: 'email',
    provider: result.provider,
  });
}
