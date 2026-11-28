import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Flame, Laugh, Lightbulb, ThumbsUp, MessageCircle, Bookmark, Share2, Flag, EyeOff } from 'lucide-react';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import CategoryIcon from '../icons/CategoryIcon';
import { Card } from '../ui/Card';
import { useToast } from '../ui/Toast';
import { cn, formatCount, timeAgo } from '../../lib/utils';
import type { Post } from '../../lib/types';

const REACTIONS = [
  { key: 'like', icon: ThumbsUp },
  { key: 'love', icon: Heart },
  { key: 'fire', icon: Flame },
  { key: 'laugh', icon: Laugh },
  { key: 'interesting', icon: Lightbulb },
];

export default function PostCard({ post }: { post: Post }) {
  const { toast } = useToast();
  const [revealed, setRevealed] = useState(!post.is_spoiler);

  const authorName = post.author?.display_name || post.author?.username || 'Deleted user';

  function gatedAction(label: string) {
    toast({
      kind: 'info',
      title: `${label} requires an account`,
      description: 'Reactions, bookmarks and reporting go live with the discussion board in Phase 3\u20135.',
    });
  }

  async function share() {
    const url = `${window.location.origin}/post/${post.id}`;
    try {
      await navigator.clipboard.writeText(url);
      toast({ kind: 'success', title: 'Link copied', description: url });
    } catch {
      toast({ kind: 'error', title: 'Could not copy link' });
    }
  }

  return (
    <Card className="p-5 hover:border-violet-500/30 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <Link to={post.author ? `/profile/${post.author.username}` : '#'} className="flex items-center gap-2.5 group min-w-0">
          <Avatar name={authorName} src={post.author?.avatar_url} size="sm" online={false} />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-ink-100 group-hover:text-violet-300 truncate">{authorName}</span>
              {post.author?.role === 'admin' && <Badge variant="role-admin">Admin</Badge>}
              {post.author?.role === 'moderator' && <Badge variant="role-mod">Mod</Badge>}
            </div>
            <p className="text-[11px] text-ink-500">{timeAgo(post.created_at)}</p>
          </div>
        </Link>
        {post.category && (
          <Link
            to={`/community/${post.category.slug}`}
            className="shrink-0 inline-flex items-center gap-1 rounded-full border border-base-600 px-2.5 py-1 text-[11px] font-medium text-ink-300 hover:border-violet-400/50 hover:text-white"
          >
            <CategoryIcon name={post.category.icon} className="h-3 w-3" color={post.category.color} />
            {post.category.name}
          </Link>
        )}
      </div>

      <Link to={`/post/${post.id}`} className="block group">
        <h3 className="font-display font-semibold text-ink-50 text-[15px] md:text-base group-hover:text-violet-200 transition-colors mb-1.5">
          {post.title}
        </h3>

        <div className="relative">
          <p className={cn('text-sm text-ink-400 leading-relaxed line-clamp-3', !revealed && 'blur-sm select-none')}>
            {post.description}
          </p>
          {!revealed && (
            <button
              onClick={(e) => { e.preventDefault(); setRevealed(true); }}
              className="absolute inset-0 flex items-center justify-center gap-2 spoiler-mask rounded-lg text-xs font-semibold text-ink-100"
            >
              <EyeOff className="h-3.5 w-3.5" /> Spoiler — click to reveal
            </button>
          )}
        </div>

        {post.image_url && revealed && (
          <img src={post.image_url} alt="" className="mt-3 rounded-xl border border-base-600 max-h-72 w-full object-cover" loading="lazy" />
        )}
      </Link>

      {post.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {post.tags.map((t) => (
            <Badge key={t} variant="violet">#{t}</Badge>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-base-700/70">
        <div className="flex items-center gap-1">
          {REACTIONS.slice(0, 3).map(({ key, icon: Icon }) => (
            <button
              key={key}
              onClick={() => gatedAction('Reacting')}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-ink-400 hover:bg-base-700/60 hover:text-ink-100 transition-colors"
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          ))}
          <span className="text-xs text-ink-500 pl-1">{formatCount(post.upvotes_count)}</span>
        </div>
        <Link to={`/post/${post.id}`} className="inline-flex items-center gap-1.5 text-xs text-ink-400 hover:text-ink-100">
          <MessageCircle className="h-3.5 w-3.5" /> {formatCount(post.comments_count)}
        </Link>
        <button onClick={() => gatedAction('Bookmarking')} className="inline-flex items-center gap-1.5 text-xs text-ink-400 hover:text-ink-100">
          <Bookmark className="h-3.5 w-3.5" /> {formatCount(post.bookmarks_count)}
        </button>
        <button onClick={share} className="inline-flex items-center gap-1.5 text-xs text-ink-400 hover:text-ink-100">
          <Share2 className="h-3.5 w-3.5" /> Share
        </button>
        <button onClick={() => gatedAction('Reporting')} className="inline-flex items-center gap-1.5 text-xs text-ink-400 hover:text-red-300">
          <Flag className="h-3.5 w-3.5" />
        </button>
      </div>
    </Card>
  );
}
