import { isAdmin } from "../../auth.js";
import { supabase } from '../../../src/lib/supabase.mjs';

export async function GET(request) {
  if (!(await isAdmin(request))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  
  const { data: inquiries } = await supabase.from('inquiries').select('*').order('created_at', { ascending: false });
  return Response.json(inquiries || []);
}
