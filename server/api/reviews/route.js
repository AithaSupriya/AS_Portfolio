import { isAdmin } from "../../auth.js";
import { supabase } from '../../../src/lib/supabase.mjs';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const admin = await isAdmin(request);
  
  let query = supabase.from('reviews').select('*').order('created_at', { ascending: false });
  if (!(searchParams.get('all') === 'true' && admin)) {
    query = query.eq('approved', true);
  }
  
  const { data: reviews } = await query;
  const mappedReviews = (reviews || []).map(r => ({ ...r, _id: r.id, createdAt: r.created_at }));
  return Response.json(mappedReviews);
}

export async function POST(request) {
  if (!(await isAdmin(request))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await request.json();
  const { data: review } = await supabase.from('reviews').insert([body]).select().single();
  return Response.json({ ...review, _id: review.id, createdAt: review.created_at }, { status: 201 });
}
