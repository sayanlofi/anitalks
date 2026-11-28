import supabase from '../db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  const { username } = req.query;

  if (req.method !== 'GET') {
    return res.status(403).json({ error: 'Profile editing requires authentication and ownership (Phase 2).' });
  }

  try {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .maybeSingle();

    if (error) throw error;
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const { count: postCount } = await supabase
      .from('posts')
      .select('*', { count: 'exact', head: true })
      .eq('author_id', profile.id);

    return res.status(200).json({ ...profile, post_count: postCount || 0 });
  } catch (err) {
    console.error('API /profile/[username] error:', err);
    return res.status(500).json({ error: err.message });
  }
}
