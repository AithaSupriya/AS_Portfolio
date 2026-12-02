import { isAdmin } from "../../auth.js";
import { supabase } from '../../../src/lib/supabase.mjs';
import profile from '../../../src/data/profile.json' with { type: "json" };

function staticWorks(category) {
  if (!category || category === 'All') return profile.works;
  const wanted = category.toLowerCase();
  return profile.works.filter((work) => (work.category || '').toLowerCase() === wanted);
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const admin = await isAdmin(request);
  const category = searchParams.get('category');

  // Public site always serves resume-backed projects (avoids stale/empty Supabase rows).
  if (!admin) return Response.json(staticWorks(category));

  if (!supabase) return Response.json(staticWorks(category));

  let query = supabase
    .from('works')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (!(searchParams.get('all') === 'true' && admin)) {
    query = query.eq('visible', true);
  }

  if (category && category !== 'All') {
    query = query.eq('category', category);
  }

  const { data: works, error } = await query;
  if (error || !works?.length) {
    return Response.json(staticWorks(category));
  }
  return Response.json(works);
}

export async function POST(request) {
  if (!(await isAdmin(request))) {
    console.error('[POST /api/works] Unauthorized — no valid admin_token cookie');
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  console.log('[POST /api/works] Inserting:', body.title);

  if (!supabase) return Response.json({ error: 'Unavailable' }, { status: 503 });

  const { data: work, error } = await supabase
    .from('works')
    .insert([body])
    .select()
    .single();

  if (error) {
    console.error('[POST /api/works] Insert error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }

  console.log('[POST /api/works] Success, id:', work.id);
  return Response.json(work, { status: 201 });
}
