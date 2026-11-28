import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CalendarDays,
  MessageSquare,
  FileText,
  Trophy,
  Sparkles,
  UserRound,
  Lock,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Skeleton, { PostCardSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import EmptyState from '../components/ui/EmptyState';
import PostCard from '../components/community/PostCard';
import { cn, formatCount } from '../lib/utils';
import type { Post, Profile as ProfileType } from '../lib/types';

type Tab = 'overview' | 'posts' | 'comments' | 'achievements';

const ACCENTS = ['from-violet-600 via-fuchsia-500 to-blue-600', 'from-blue-600 via-cyan-500 to-emerald-500', 'from-amber-500 via-pink-500 to-violet-600'];

export default function Profile() {
  const { username } = useParams<{ username: string }>();
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [postsLoading, setPostsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [tab, setTab] = useState<Tab>('overview');

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    setNotFound(false);
    try {
      const res = await fetch(`/api/profile/${username}`);
      if (res.status === 404) { setNotFound(true); return; }
      if (!res.ok) throw new Error('Request failed');
      setProfile(await res.json());
    } catch (err) {
      console.error('Profile load error', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!username) return;
    setPostsLoading(true);
    fetch(`/api/posts?author=${encodeURIComponent(username)}&sort=newest&limit=20`)
      .then((r) => r.json())
      .then((data) => setPosts(Array.isArray(data?.posts) ? data.posts : []))
      .catch((err) => console.error('Profile posts load error', err))
      .finally(() => setPostsLoading(false));
  }, [username]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <div className="flex items-center gap-4 px-2">
          <Skeleton className="h-24 w-24 rounded-full -mt-16" />
          <div className="space-y-2 flex-1"><Skeleton className="h-5 w-40" /><Skeleton className="h-3 w-24" /></div>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <EmptyState
        icon={UserRound}
        title="Profile not found"
        description={`No AniTalks member is registered as @${username}.`}
        action={<Link to="/members" className="text-sm text-violet-300 hover:underline">Browse members</Link>}
      />
    );
  }

  if (error || !profile) {
    return <ErrorState onRetry={load} message="Couldn't load this profile." />;
  }

  const accent = ACCENTS[profile.username.charCodeAt(0) % ACCENTS.length];
  const displayName = profile.display_name || profile.username;
  const joinDate = new Date(profile.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const tabs: { key: Tab; label: string; icon: typeof FileText }[] = [
    { key: 'overview', label: 'Overview', icon: UserRound },
    { key: 'posts', label: 'Posts', icon: FileText },
    { key: 'comments', label: 'Comments', icon: MessageSquare },
    { key: 'achievements', label: 'Achievements', icon: Trophy },
  ];

  return (
    <div className="space-y-5">
      <Card className="overflow-hidden p-0">
        <div className={cn('h-36 md:h-44 w-full bg-gradient-to-br relative', accent)}>
          <div className="absolute inset-0 bg-black/10" />
        </div>
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-12">
            <Avatar name={displayName} src={profile.avatar_url} size="2xl" ring />
            <Button variant="outline" size="sm" className="mb-1 opacity-60 cursor-not-allowed" disabled title="Only the profile owner can edit — sign in required">
              <Lock className="h-3.5 w-3.5" /> Edit profile
            </Button>
          </div>
          <div className="mt-3">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display text-xl font-bold text-ink-50">{displayName}</h1>
              {profile.role === 'admin' && <Badge variant="role-admin">Admin</Badge>}
              {profile.role === 'moderator' && <Badge variant="role-mod">Moderator</Badge>}
            </div>
            <p className="text-sm text-ink-500">@{profile.username}</p>
            <p className="text-sm text-ink-300 mt-3 max-w-xl">{profile.bio || 'This member hasn’t written a bio yet.'}</p>
            <div className="flex items-center gap-4 mt-4 text-xs text-ink-500">
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> Joined {joinDate}</span>
              <span className="inline-flex items-center gap-1.5">
                <span className={cn('h-2 w-2 rounded-full', 'bg-ink-500')} /> Offline — presence tracking arrives in Phase 2
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-5">
            {[
              { label: 'Posts', value: profile.post_count ?? 0 },
              { label: 'Comments', value: 0 },
              { label: 'Reactions', value: 0 },
              { label: 'Reputation', value: 0 },
              { label: 'Badges', value: 0 },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-base-700/50 py-2.5 text-center">
                <p className="font-display font-bold text-ink-50">{formatCount(s.value)}</p>
                <p className="text-[10px] text-ink-500 uppercase tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="flex gap-1 overflow-x-auto border-b border-base-700/70">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap',
              tab === t.key ? 'border-violet-400 text-white' : 'border-transparent text-ink-500 hover:text-ink-200',
            )}
          >
            <t.icon className="h-3.5 w-3.5" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid sm:grid-cols-2 gap-4">
          <Card className="p-5">
            <h3 className="font-display text-sm font-semibold text-ink-50 mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-300" /> Favorites &amp; interests
            </h3>
            <p className="text-xs text-ink-500">
              Favorite anime, games, characters and custom status are set from Settings once profile editing ships in Phase 2.
            </p>
          </Card>
          <Card className="p-5">
            <h3 className="font-display text-sm font-semibold text-ink-50 mb-3 flex items-center gap-2">
              <Trophy className="h-4 w-4 text-violet-300" /> Badges
            </h3>
            <p className="text-xs text-ink-500">
              Early Member, Anime Expert, Gamer, Discussion Master, Helpful Member and Community Contributor badges are
              awarded by trusted server-side logic starting Phase 5–6.
            </p>
          </Card>
        </div>
      )}

      {tab === 'posts' && (
        postsLoading ? (
          <div className="space-y-4">{Array.from({ length: 2 }).map((_, i) => <PostCardSkeleton key={i} />)}</div>
        ) : posts.length === 0 ? (
          <EmptyState icon={FileText} title="No posts yet" description={`@${profile.username} hasn't posted — posting unlocks in Phase 3.`} />
        ) : (
          <div className="space-y-4">{posts.map((p) => <PostCard key={p.id} post={p} />)}</div>
        )
      )}

      {tab === 'comments' && (
        <EmptyState icon={MessageSquare} title="Comments coming in Phase 3" description="Nested replies and comment history will appear here." />
      )}

      {tab === 'achievements' && (
        <EmptyState icon={Trophy} title="Achievements coming in Phase 5–6" description="Server-verified badges and milestones will be displayed here." />
      )}
    </div>
  );
}
