import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, TrendingUp, Users } from 'lucide-react';
import { Card } from '../components/ui/Card';
import Skeleton, { PostCardSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import EmptyState from '../components/ui/EmptyState';
import Avatar from '../components/ui/Avatar';
import PostCard from '../components/community/PostCard';
import CategoryIcon from '../components/icons/CategoryIcon';
import type { Category, Post, Profile } from '../lib/types';

export default function Discover() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [members, setMembers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function load() {
    setLoading(true);
    setError(false);
    try {
      const [catRes, postRes, memberRes] = await Promise.all([
        fetch('/api/categories?trending=1&limit=8').then((r) => r.json()),
        fetch('/api/posts?sort=discussed&limit=5').then((r) => r.json()),
        fetch('/api/members?limit=6').then((r) => r.json()),
      ]);
      setCategories(Array.isArray(catRes) ? catRes : []);
      setPosts(Array.isArray(postRes?.posts) ? postRes.posts : []);
      setMembers(Array.isArray(memberRes?.members) ? memberRes.members : []);
    } catch (err) {
      console.error('Discover load error', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-50 flex items-center gap-2.5">
          <Compass className="h-6 w-6 text-violet-300" /> Discover
        </h1>
        <p className="text-sm text-ink-500 mt-1">Hot categories, most-discussed threads and members to follow.</p>
      </div>

      {error ? (
        <ErrorState onRetry={load} />
      ) : (
        <>
          <section>
            <h2 className="font-display font-semibold text-ink-50 mb-3">Hottest categories</h2>
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {categories.map((c) => (
                  <Link key={c.id} to={`/community/${c.slug}`}>
                    <Card className="p-4 h-full hover:border-violet-500/40 transition-colors">
                      <CategoryIcon name={c.icon} color={c.color} className="h-5 w-5 mb-2" />
                      <p className="text-sm font-semibold text-ink-100">{c.name}</p>
                      <p className="text-[11px] text-ink-500">{c.post_count ?? 0} posts</p>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="font-display font-semibold text-ink-50 mb-3 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-violet-300" /> Most discussed right now
            </h2>
            {loading ? (
              <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <PostCardSkeleton key={i} />)}</div>
            ) : posts.length === 0 ? (
              <EmptyState icon={TrendingUp} title="Nothing trending yet" description="Discussions will appear here as soon as posting opens." />
            ) : (
              <div className="space-y-4">{posts.map((p) => <PostCard key={p.id} post={p} />)}</div>
            )}
          </section>

          <section>
            <h2 className="font-display font-semibold text-ink-50 mb-3 flex items-center gap-2">
              <Users className="h-4 w-4 text-violet-300" /> Members to meet
            </h2>
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {members.map((m) => (
                  <Link key={m.id} to={`/profile/${m.username}`}>
                    <Card className="p-3 flex items-center gap-2.5 h-full hover:border-violet-500/40 transition-colors">
                      <Avatar name={m.display_name || m.username} src={m.avatar_url} size="md" />
                      <div className="min-w-0">
                        <p className="text-sm text-ink-100 truncate">{m.display_name || m.username}</p>
                        <p className="text-[11px] text-ink-500 truncate">@{m.username}</p>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
