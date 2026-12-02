import { supabase } from '../../../../src/lib/supabase.mjs';

export async function POST(request) {
  try {
    const { label, url, page } = await request.json();
    if (!label) return Response.json({ error: 'label required' }, { status: 400 });
    if (!supabase) return Response.json({ success: true, skipped: true });

    await supabase.from('ad_clicks').insert([{ label, url: url || '', page: page || '' }]);

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: 'Failed' }, { status: 500 });
  }
}
