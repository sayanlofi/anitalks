import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method !== 'GET') {
    return res.status(403).json({ error: 'Category management requires admin privileges (coming in Phase 6).' });
  }

  try {
    const { trending, limit } = req.query;

    const { data: categories, error } = await supabase
      .from('categories')
      .select('*')
      .order('sort_order', { ascending: true });
    if (error) throw error;

    const withCounts = await Promise.all(
      (categories || []).map(async (c) => {
        const { count, error: countErr } = await supabase
          .from('posts')
          .select('*', { count: 'exact', head: true })
          .eq('category_id', c.id);
        if (countErr) throw countErr;
        return { ...c, post_count: count || 0 };
      }),
    );

    let result = withCounts;
    if (trending) {
      result = [...withCounts].sort((a, b) => b.post_count - a.post_count);
    }
    if (limit) {
      result = result.slice(0, parseInt(limit, 10));
    }

    return res.status(200).json(result);
  } catch (err) {
    console.error('API /categories error:', err);
    return res.status(500).json({ error: err.message });
  }
}
