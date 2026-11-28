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
    const [posts, members, categories] = await Promise.all([
      supabase.from('posts').select('*', { count: 'exact', head: true }),
      supabase.from('profiles').select('*', { count: 'exact', head: true }),
      supabase.from('categories').select('*', { count: 'exact', head: true }),
    ]);

    if (posts.error) throw posts.error;
    if (members.error) throw members.error;
    if (categories.error) throw categories.error;

    return res.status(200).json({
      totalPosts: posts.count || 0,
      totalMembers: members.count || 0,
      totalCategories: categories.count || 0,
    });
  } catch (err) {
    console.error('API /stats error:', err);
    return res.status(500).json({ error: err.message });
  }
}
