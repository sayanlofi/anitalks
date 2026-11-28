import supabase from './db-client.js';

function sanitizeSearch(term) {
  return String(term).replace(/[,()%]/g, '').trim().slice(0, 80);
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method !== 'GET') {
    return res.status(403).json({
      error: 'Creating posts requires an authenticated account. Authentication ships in Phase 2, posting in Phase 3.',
    });
  }

  try {
    const { category, search, sort = 'newest', limit = '10', offset = '0', author } = req.query;

    let query = supabase.from('posts').select('*, author:profiles(*), category:categories(*)', { count: 'exact' });

    if (category && category !== 'all') {
      const { data: catRow } = await supabase.from('categories').select('id').eq('slug', category).maybeSingle();
      query = catRow ? query.eq('category_id', catRow.id) : query.eq('category_id', -1);
    }

    if (author) {
      const { data: authorRow } = await supabase.from('profiles').select('id').eq('username', author).maybeSingle();
      query = authorRow ? query.eq('author_id', authorRow.id) : query.eq('author_id', '00000000-0000-0000-0000-000000000000');
    }

    if (search) {
      const term = sanitizeSearch(search);
      if (term) query = query.or(`title.ilike.%${term}%,description.ilike.%${term}%`);
    }

    switch (sort) {
      case 'oldest':
        query = query.order('created_at', { ascending: true });
        break;
      case 'popular':
        query = query.order('upvotes_count', { ascending: false });
        break;
      case 'discussed':
        query = query.order('comments_count', { ascending: false });
        break;
      default:
        query = query.order('created_at', { ascending: false });
    }

    const lim = Math.min(parseInt(limit, 10) || 10, 50);
    const off = Math.max(parseInt(offset, 10) || 0, 0);
    query = query.range(off, off + lim - 1);

    const { data, error, count } = await query;
    if (error) throw error;

    return res.status(200).json({
      posts: data || [],
      total: count ?? (data || []).length,
      hasMore: off + lim < (count ?? 0),
    });
  } catch (err) {
    console.error('API /posts error:', err);
    return res.status(500).json({ error: err.message });
  }
}
