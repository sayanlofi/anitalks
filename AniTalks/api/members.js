import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { search, limit = '20', offset = '0' } = req.query;

    let query = supabase.from('profiles').select('*', { count: 'exact' });
    if (search) {
      const term = String(search).replace(/[,()%]/g, '').trim().slice(0, 40);
      if (term) query = query.ilike('username', `%${term}%`);
    }
    query = query.order('created_at', { ascending: false });

    const lim = Math.min(parseInt(limit, 10) || 20, 50);
    const off = Math.max(parseInt(offset, 10) || 0, 0);
    query = query.range(off, off + lim - 1);

    const { data, error, count } = await query;
    if (error) throw error;

    const members = await Promise.all(
      (data || []).map(async (m) => {
        const { count: postCount } = await supabase
          .from('posts')
          .select('*', { count: 'exact', head: true })
          .eq('author_id', m.id);
        return { ...m, post_count: postCount || 0 };
      }),
    );

    return res.status(200).json({ members, total: count ?? members.length });
  } catch (err) {
    console.error('API /members error:', err);
    return res.status(500).json({ error: err.message });
  }
}
