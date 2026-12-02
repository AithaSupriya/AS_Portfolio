import { supabase } from '../../../../src/lib/supabase.mjs';

export async function POST(req) {
  try {
    const { sessionId } = await req.json();
    if (!sessionId) return Response.json({ success: false }, { status: 400 });
    if (!supabase) return Response.json({ success: true, skipped: true });

    const { data } = await supabase
      .from('settings')
      .select('value')
      .eq('key', 'active_sessions')
      .single();

    if (data?.value && data.value[sessionId]) {
      const sessions = data.value;
      delete sessions[sessionId];
      await supabase.from('settings').upsert({ key: 'active_sessions', value: sessions });
    }

    return Response.json({ success: true });
  } catch (e) {
    return Response.json({ success: false }, { status: 500 });
  }
}
