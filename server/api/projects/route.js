import { isAdmin } from "../../auth.js";
import { supabase } from '../../../src/lib/supabase.mjs';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const admin = await isAdmin(request);

  let query = supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (!(searchParams.get('all') === 'true' && admin)) {
    query = query.eq('visible', true);
  }

  const { data: projects } = await query;
  return Response.json(projects || []);
}

export async function POST(request) {
  if (!(await isAdmin(request))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await request.json();
  const { data: project, error } = await supabase
    .from('projects')
    .insert([body])
    .select()
    .single();
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(project, { status: 201 });
}
