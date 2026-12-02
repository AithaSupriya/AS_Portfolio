import { isAdmin } from "../../../auth.js";
import { supabase } from '../../../../src/lib/supabase.mjs';
import { findWork } from '../../../../src/data/profile.mjs';

export async function GET(request, { params }) {
  const { id } = await params;
  const fallback = findWork(id);
  if (!fallback) return Response.json({ error: 'Not found' }, { status: 404 });

  if (await isAdmin(request)) {
    if (supabase) {
      const { data: work, error } = await supabase
        .from('works')
        .select('*')
        .eq('id', id)
        .single();
      if (work && !error) return Response.json(work);
    }
  }

  return Response.json(fallback);
}

export async function PATCH(request, { params }) {
  if (!(await isAdmin(request))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const body = await request.json();
  const { data: work, error } = await supabase
    .from('works')
    .update(body)
    .eq('id', id)
    .select()
    .single();
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(work);
}

export async function DELETE(request, { params }) {
  if (!(await isAdmin(request))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  const { error } = await supabase.from('works').delete().eq('id', id);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ success: true });
}
