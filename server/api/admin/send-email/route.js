import { isAdmin } from "../../../auth.js";
import { supabase } from '../../../../src/lib/supabase.mjs';
import { escapeHtml } from '../../../../src/lib/contactMessage.js';
import { siteUrl } from '../../../../src/data/profile.mjs';
import { isMailConfigured, sendClientEmail } from '../../../../src/lib/mail.mjs';

export async function POST(request) {
  if (!(await isAdmin(request))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const to = formData.get('to');
    const subject = formData.get('subject');
    const message = formData.get('message');
    const file = formData.get('file');

    if (!to || !subject || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }
    if (!isMailConfigured()) {
      return Response.json(
        { error: 'Email is not configured. Set GMAIL_USER + GMAIL_APP_PASSWORD (or RESEND_API_KEY) in .env.local' },
        { status: 503 }
      );
    }

    const attachments = [];
    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer());
      attachments.push({
        filename: file.name,
        content: buffer,
        contentType: file.type || undefined,
      });
    }

    const html = `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #080808; color: #ffffff; padding: 40px; border-radius: 16px; border: 1px solid #222;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h2 style="margin: 0; color: #fff; font-size: 24px; letter-spacing: -0.5px;">Aitha Supriya</h2>
          <p style="margin: 4px 0 0; color: #ff6b1a; font-size: 12px; text-transform: uppercase; letter-spacing: 2px;">Software Developer</p>
        </div>
        <hr style="border: none; border-top: 1px solid #222; margin: 0 0 30px;" />
        <div style="font-size: 15px; line-height: 1.7; color: #d4d4d4; white-space: pre-wrap;">${escapeHtml(String(message))}</div>
        <hr style="border: none; border-top: 1px solid #222; margin: 40px 0 20px;" />
        <div style="text-align: center; color: #666; font-size: 12px;">
          <p style="margin: 0;">Sent directly from</p>
          <p style="margin: 4px 0 0;"><a href="${escapeHtml(siteUrl())}" style="color: #ff6b1a; text-decoration: none; font-weight: bold;">${escapeHtml(siteUrl())}</a></p>
        </div>
      </div>
    `;

    const result = await sendClientEmail({
      to: String(to),
      subject: String(subject),
      html,
      text: String(message),
      attachments,
    });

    if (!result.ok) {
      console.error('Send email error:', result.error);
      return Response.json({ error: result.error || 'Send failed' }, { status: 500 });
    }

    if (supabase) {
      await supabase.from('inquiries').insert([{
        name: 'Sent by Aitha Supriya',
        email: String(to),
        message: `SUBJECT: ${subject}\n\n${message}`,
        read: true,
      }]);
    }

    return Response.json({ success: true, provider: result.provider, id: result.id });
  } catch (err) {
    console.error('Send email error:', err);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
