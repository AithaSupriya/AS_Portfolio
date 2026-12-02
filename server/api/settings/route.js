import { isAdmin } from "../../auth.js";
import { supabase } from '../../../src/lib/supabase.mjs';

export async function GET(request) {
  if (!supabase) return Response.json(null);
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key');
  let query = supabase.from('settings').select('*');
  if (key) query = query.eq('key', key).single();
  const { data } = await query;
  return Response.json(data || null);
}

export async function PATCH(request) {
  if (!(await isAdmin(request))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { key, value } = await request.json();
  const { data, error } = await supabase
    .from('settings')
    .upsert({ key, value }, { onConflict: 'key' })
    .select()
    .single();
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data);
}
