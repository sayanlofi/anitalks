import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Flame, Laugh, Lightbulb, ThumbsUp, MessageCircle, Bookmark, Share2, Flag, EyeOff, MessagesSquare } from 'lucide-react';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import EmptyState from '../components/ui/EmptyState';
import CategoryIcon from '../components/icons/CategoryIcon';
import { useToast } from '../components/ui/Toast';
import { cn, formatCount, timeAgo } from '../lib/utils';
import { getPost } from '../lib/firestore-api';
import type { Post } from '../lib/types';

const REACTIONS = [
  { key: 'like', icon: ThumbsUp, label: 'Like' },
  { key: 'love', icon: Heart, label: 'Love' },
  { key: 'fire', icon: Flame, label: 'Fire' },
  { key: 'laugh', icon: Laugh, label: 'Laugh' },
  { key: 'interesting', icon: Lightbulb, label: 'Interesting' },
];

export default function PostDetail() {
  const { postId } = useParams<{ postId: string }>();
  const { toast } = useToast();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    setNotFound(false);
    try {
      if (!postId) { setNotFound(true); return; }
      const data = await getPost(postId);
      if (!data) { setNotFound(true); return; }
      setPost(data);
      setRevealed(!data.is_spoiler);
    } catch (err) {
      console.error('PostDetail load error', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => { load(); }, [load]);

  function gated(label: string) {
    toast({ kind: 'info', title: `${label} requires an account`, description: 'Sign in, then check back once reactions/bookmarks/reports ship with the discussion board in Phase 3.' });
  }

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast({ kind: 'success', title: 'Link copied to clipboard' });
    } catch {
      toast({ kind: 'error', title: 'Could not copy link' });
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-24" />
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2"><Skeleton className="h-3 w-32" /><Skeleton className="h-2.5 w-20" /></div>
          </div>
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-48 w-full rounded-xl" />
        </Card>
      </div>
    );
  }

  if (notFound) {
    return (
      <EmptyState
        icon={MessagesSquare}
        title="Post not found"
        description="This discussion may have been removed or never existed."
        action={<Link to="/community" className="text-sm text-violet-300 hover:underline">Back to community</Link>}
      />
    );
  }

  if (error || !post) {
    return <ErrorState onRetry={load} message="Couldn't load this post." />;
  }

  const authorName = post.author?.display_name || post.author?.username || 'Deleted user';

  return (
    <div className="space-y-5">
      <Link to={post.category ? `/community/${post.category.slug}` : '/community'} className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-100">
        <ArrowLeft className="h-4 w-4" /> Back
      </Link>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Link to={post.author ? `/profile/${post.author.username}` : '#'} className="flex items-center gap-3 group">
            <Avatar name={authorName} src={post.author?.avatar_url} size="lg" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-ink-50 group-hover:text-violet-300">{authorName}</span>
                {post.author?.role === 'admin' && <Badge variant="role-admin">Admin</Badge>}
                {post.author?.role === 'moderator' && <Badge variant="role-mod">Mod</Badge>}
              </div>
              <p className="text-xs text-ink-500">{timeAgo(post.created_at)}</p>
            </div>
          </Link>
          {post.category && (
            <Link to={`/community/${post.category.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-base-600 px-3 py-1.5 text-xs font-medium text-ink-300 hover:border-violet-400/50 hover:text-white">
              <CategoryIcon name={post.category.icon} color={post.category.color} className="h-3.5 w-3.5" />
              {post.category.name}
            </Link>
          )}
        </div>

        <h1 className="font-display text-xl md:text-2xl font-bold text-ink-50 mb-3">{post.title}</h1>

        <div className="relative">
          <p className={cn('text-[15px] text-ink-300 leading-relaxed whitespace-pre-wrap', !revealed && 'blur-sm select-none')}>
            {post.description}
          </p>
          {!revealed && (
            <button
              onClick={() => setRevealed(true)}
              className="absolute inset-0 flex items-center justify-center gap-2 spoiler-mask rounded-lg text-sm font-semibold text-ink-100"
            >
              <EyeOff className="h-4 w-4" /> Spoiler warning — click to reveal
            </button>
          )}
        </div>

        {post.image_url && revealed && (
          <img src={post.image_url} alt="" className="mt-4 rounded-xl border border-base-600 w-full max-h-[460px] object-cover" />
        )}

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {post.tags.map((t) => <Badge key={t} variant="violet">#{t}</Badge>)}
          </div>
        )}

        <div className="flex items-center flex-wrap gap-2 mt-5 pt-4 border-t border-base-700/70">
          {REACTIONS.map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              onClick={() => gated('Reacting')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-base-600 px-3 py-1.5 text-xs text-ink-300 hover:border-violet-400/50 hover:text-white transition-colors"
            >
              <Icon className="h-3.5 w-3.5" /> {label}
            </button>
          ))}
          <span className="text-xs text-ink-500 ml-1">{formatCount(post.upvotes_count)} reactions</span>
          <div className="flex-1" />
          <button onClick={() => gated('Bookmarking')} className="inline-flex items-center gap-1.5 text-xs text-ink-400 hover:text-ink-100">
            <Bookmark className="h-4 w-4" /> {formatCount(post.bookmarks_count)}
          </button>
          <button onClick={share} className="inline-flex items-center gap-1.5 text-xs text-ink-400 hover:text-ink-100">
            <Share2 className="h-4 w-4" /> Share
          </button>
          <button onClick={() => gated('Reporting')} className="inline-flex items-center gap-1.5 text-xs text-ink-400 hover:text-red-300">
            <Flag className="h-4 w-4" />
          </button>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-display font-semibold text-ink-50 flex items-center gap-2 mb-1">
          <MessageCircle className="h-4 w-4 text-violet-300" /> Comments ({formatCount(post.comments_count)})
        </h2>
        <EmptyState
          icon={MessageCircle}
          title="Comments arrive in Phase 3"
          description="Nested replies, reactions and moderation on comments are part of the discussion-board phase, built right after authentication."
        />
      </Card>
    </div>
  );
}
