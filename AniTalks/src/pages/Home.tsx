import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Compass, TrendingUp, ArrowRight } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';
import { Card } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Skeleton, { PostCardSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import EmptyState from '../components/ui/EmptyState';
import PostCard from '../components/community/PostCard';
import CategoryIcon from '../components/icons/CategoryIcon';
import { formatCount } from '../lib/utils';
import type { Category, CommunityStats, Post } from '../lib/types';

export default function Home() {
  const [stats, setStats] = useState<CommunityStats | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [trendingPosts, setTrendingPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function load() {
    setLoading(true);
    setError(false);
    try {
      const [statsRes, catRes, postsRes] = await Promise.all([
        fetch('/api/stats').then((r) => r.json()),
        fetch('/api/categories').then((r) => r.json()),
        fetch('/api/posts?sort=popular&limit=5').then((r) => r.json()),
      ]);
      setStats(statsRes);
      setCategories(Array.isArray(catRes) ? catRes : []);
      setTrendingPosts(Array.isArray(postsRes?.posts) ? postsRes.posts : []);
    } catch (err) {
      console.error('Home load error', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-8">
      <Card className="relative overflow-hidden p-8 md:p-10">
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-br from-base-900 via-base-900/90 to-violet-950/40" />
        <div className="relative">
          <Badge variant="violet" className="mb-4">Phase 1 · Foundations live</Badge>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-ink-50 max-w-xl leading-tight">
            Where anime theories, tier lists and gaming squads collide.
          </h1>
          <p className="text-ink-400 mt-3 max-w-lg text-sm md:text-base">
            AniTalks is a Discord-meets-Reddit community for anime and gaming fans: profiles, discussions,
            polls, tier lists and more — built on a real database from day one.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link to="/register">
              <Button size="lg"><Rocket className="h-4 w-4" /> Join AniTalks</Button>
            </Link>
            <Link to="/community">
              <Button size="lg" variant="outline"><Compass className="h-4 w-4" /> Explore Community</Button>
            </Link>
          </div>
          {stats && (
            <div className="flex gap-6 mt-8 text-sm">
              <div>
                <p className="font-display font-bold text-xl text-ink-50">{formatCount(stats.totalPosts)}</p>
                <p className="text-ink-500 text-xs">Discussions</p>
              </div>
              <div>
                <p className="font-display font-bold text-xl text-ink-50">{formatCount(stats.totalMembers)}</p>
                <p className="text-ink-500 text-xs">Members</p>
              </div>
              <div>
                <p className="font-display font-bold text-xl text-ink-50">{formatCount(stats.totalCategories)}</p>
                <p className="text-ink-500 text-xs">Categories</p>
              </div>
            </div>
          )}
        </div>
      </Card>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-lg text-ink-50 flex items-center gap-2">
            <Compass className="h-4 w-4 text-violet-300" /> Explore categories
          </h2>
          <Link to="/community" className="text-xs text-ink-500 hover:text-violet-300 flex items-center gap-1">
            Browse all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-2xl" />)}
          </div>
        ) : error ? (
          <ErrorState onRetry={load} message="Couldn't load categories from the database." />
        ) : categories.length === 0 ? (
          <EmptyState icon={Compass} title="No categories yet" description="Categories will appear here once seeded." />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories.map((c) => (
              <Link key={c.id} to={`/community/${c.slug}`}>
                <Card className="p-4 h-full hover:border-violet-500/40 hover:-translate-y-0.5 transition-all">
                  <div
                    className="h-9 w-9 rounded-xl flex items-center justify-center mb-2.5 border border-base-600"
                    style={{ background: `${c.color}1a` }}
                  >
                    <CategoryIcon name={c.icon} color={c.color} />
                  </div>
                  <p className="text-sm font-semibold text-ink-100">{c.name}</p>
                  <p className="text-[11px] text-ink-500 mt-0.5">{c.post_count ?? 0} discussions</p>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-lg text-ink-50 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-violet-300" /> Trending discussions
          </h2>
          <Link to="/community" className="text-xs text-ink-500 hover:text-violet-300 flex items-center gap-1">
            View feed <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => <PostCardSkeleton key={i} />)}
          </div>
        ) : error ? (
          <ErrorState onRetry={load} message="Couldn't load trending discussions." />
        ) : trendingPosts.length === 0 ? (
          <EmptyState
            icon={TrendingUp}
            title="No discussions yet"
            description="Once posting unlocks in Phase 3, the hottest threads will show up here."
          />
        ) : (
          <div className="space-y-4">
            {trendingPosts.map((p) => <PostCard key={p.id} post={p} />)}
          </div>
        )}
      </section>
    </div>
  );
}
