import { isAdmin } from "../../../auth.js";
import { supabase } from '../../../../src/lib/supabase.mjs';

export async function PATCH(request, { params }) {
  if (!(await isAdmin(request))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  const { data: inquiry } = await supabase.from('inquiries').update(body).eq('id', params.id).select().single();
  return Response.json(inquiry);
}

export async function DELETE(request, { params }) {
  if (!(await isAdmin(request))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  await supabase.from('inquiries').delete().eq('id', params.id);
  return Response.json({ success: true });
}
