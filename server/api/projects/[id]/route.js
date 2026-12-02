import { isAdmin } from "../../../auth.js";
import { supabase } from '../../../../src/lib/supabase.mjs';

export async function GET(request, { params }) {
  const { id } = await params;
  const { data: project, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single();
  if (error || !project) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json(project);
}

export async function PATCH(request, { params }) {
  if (!(await isAdmin(request))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const body = await request.json();
  const { data: project, error } = await supabase
    .from('projects')
    .update(body)
    .eq('id', id)
    .select()
    .single();
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(project);
}

export async function DELETE(request, { params }) {
  if (!(await isAdmin(request))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ success: true });
}
