import supabase from '../db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  const { id } = req.query;

  if (req.method !== 'GET') {
    return res.status(403).json({
      error: 'Editing, reactions, comments and reports require an authenticated account (Phase 2\u20135).',
    });
  }

  try {
    const { data, error } = await supabase
      .from('posts')
      .select('*, author:profiles(*), category:categories(*)')
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Post not found' });

    return res.status(200).json(data);
  } catch (err) {
    console.error('API /posts/[id] error:', err);
    return res.status(500).json({ error: err.message });
  }
}
