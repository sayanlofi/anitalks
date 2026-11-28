import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, TrendingUp, Users2, MessageSquareText, ChevronRight } from 'lucide-react';
import { Card } from '../ui/Card';
import Skeleton from '../ui/Skeleton';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import CategoryIcon from '../icons/CategoryIcon';
import { formatCount, timeAgo } from '../../lib/utils';
import type { Category, CommunityStats, Post, Profile } from '../../lib/types';

function SectionCard({ title, icon: Icon, children, viewAllPath }: { title: string; icon: typeof Flame; children: React.ReactNode; viewAllPath?: string }) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-violet-300" />
          <h3 className="font-display text-sm font-semibold text-ink-50">{title}</h3>
        </div>
        {viewAllPath && (
          <Link to={viewAllPath} className="text-[11px] text-ink-500 hover:text-violet-300 flex items-center">
            View all <ChevronRight className="h-3 w-3" />
          </Link>
        )}
      </div>
      {children}
    </Card>
  );
}

export default function RightSidebar() {
  const [stats, setStats] = useState<CommunityStats | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [popularPosts, setPopularPosts] = useState<Post[]>([]);
  const [newMembers, setNewMembers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [statsRes, catRes, postsRes, membersRes] = await Promise.all([
          fetch('/api/stats').then((r) => r.json()),
          fetch('/api/categories?trending=1&limit=5').then((r) => r.json()),
          fetch('/api/posts?sort=popular&limit=4').then((r) => r.json()),
          fetch('/api/members?sort=newest&limit=5').then((r) => r.json()),
        ]);
        if (!active) return;
        setStats(statsRes);
        setCategories(Array.isArray(catRes) ? catRes : []);
        setPopularPosts(Array.isArray(postsRes?.posts) ? postsRes.posts : []);
        setNewMembers(Array.isArray(membersRes?.members) ? membersRes.members : []);
      } catch (err) {
        console.error('RightSidebar load error', err);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  return (
    <aside className="hidden xl:flex flex-col w-80 shrink-0 gap-4 py-5 pr-5 sticky top-0 h-screen overflow-y-auto">
      <SectionCard title="Community Stats" icon={Flame}>
        {loading || !stats ? (
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => <Skeleton key={i} className="h-14 rounded-xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-base-700/50 py-2.5">
              <p className="font-display text-lg font-bold text-ink-50">{formatCount(stats.totalPosts)}</p>
              <p className="text-[10px] text-ink-500 uppercase tracking-wide">Posts</p>
            </div>
            <div className="rounded-xl bg-base-700/50 py-2.5">
              <p className="font-display text-lg font-bold text-ink-50">{formatCount(stats.totalMembers)}</p>
              <p className="text-[10px] text-ink-500 uppercase tracking-wide">Members</p>
            </div>
            <div className="rounded-xl bg-base-700/50 py-2.5">
              <p className="font-display text-lg font-bold text-ink-50">{formatCount(stats.totalCategories)}</p>
              <p className="text-[10px] text-ink-500 uppercase tracking-wide">Topics</p>
            </div>
          </div>
        )}
      </SectionCard>

      <SectionCard title="Trending Topics" icon={TrendingUp} viewAllPath="/community">
        {loading ? (
          <div className="space-y-2">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-9 rounded-lg" />)}</div>
        ) : categories.length === 0 ? (
          <p className="text-xs text-ink-500">No categories yet.</p>
        ) : (
          <ul className="space-y-1">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  to={`/community/${c.slug}`}
                  className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 hover:bg-base-700/50 transition-colors"
                >
                  <span className="flex items-center gap-2 text-sm text-ink-200">
                    <CategoryIcon name={c.icon} className="h-3.5 w-3.5" color={c.color} />
                    {c.name}
                  </span>
                  <Badge variant="outline">{c.post_count ?? 0}</Badge>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>

      <SectionCard title="Popular Discussions" icon={MessageSquareText} viewAllPath="/community">
        {loading ? (
          <div className="space-y-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-12 rounded-lg" />)}</div>
        ) : popularPosts.length === 0 ? (
          <p className="text-xs text-ink-500">No posts yet — be the first once posting opens in Phase 3.</p>
        ) : (
          <ul className="space-y-3">
            {popularPosts.map((p) => (
              <li key={p.id}>
                <Link to={`/post/${p.id}`} className="block group">
                  <p className="text-sm text-ink-200 group-hover:text-white line-clamp-2 leading-snug">{p.title}</p>
                  <p className="text-[11px] text-ink-500 mt-1">{formatCount(p.upvotes_count)} reactions · {timeAgo(p.created_at)}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>

      <SectionCard title="New Members" icon={Users2} viewAllPath="/members">
        {loading ? (
          <div className="space-y-2">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-9 rounded-lg" />)}</div>
        ) : newMembers.length === 0 ? (
          <p className="text-xs text-ink-500">No members yet.</p>
        ) : (
          <ul className="space-y-2">
            {newMembers.map((m) => (
              <li key={m.id}>
                <Link to={`/profile/${m.username}`} className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 hover:bg-base-700/50 transition-colors">
                  <Avatar name={m.display_name || m.username} src={m.avatar_url} size="sm" />
                  <div className="min-w-0">
                    <p className="text-sm text-ink-100 truncate">{m.display_name || m.username}</p>
                    <p className="text-[11px] text-ink-500 truncate">@{m.username}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>

      <p className="text-center text-[11px] text-ink-600 px-2 pb-2">AniTalks · Phase 1 preview build</p>
    </aside>
  );
}
