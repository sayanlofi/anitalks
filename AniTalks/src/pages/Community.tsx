import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LayoutGrid, Loader2 } from 'lucide-react';
import CategoryNav from '../components/community/CategoryNav';
import SearchBar from '../components/community/SearchBar';
import SortControl, { type SortOption } from '../components/community/SortControl';
import CreatePostCTA from '../components/community/CreatePostCTA';
import PostCard from '../components/community/PostCard';
import { PostCardSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import CategoryIcon from '../components/icons/CategoryIcon';
import type { Category, Post } from '../lib/types';

const PAGE_SIZE = 8;

export default function Community() {
  const { category } = useParams<{ category?: string }>();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>('newest');
  const [posts, setPosts] = useState<Post[]>([]);
  const [categoryMeta, setCategoryMeta] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [offset, setOffset] = useState(0);

  const fetchPosts = useCallback(async (reset: boolean) => {
    const currentOffset = reset ? 0 : offset;
    if (reset) setLoading(true); else setLoadingMore(true);
    setError(false);
    try {
      const params = new URLSearchParams({
        sort,
        limit: String(PAGE_SIZE),
        offset: String(currentOffset),
      });
      if (category) params.set('category', category);
      if (search) params.set('search', search);

      const res = await fetch(`/api/posts?${params.toString()}`);
      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();
      setPosts((prev) => (reset ? data.posts : [...prev, ...data.posts]));
      setHasMore(Boolean(data.hasMore));
      setOffset(currentOffset + PAGE_SIZE);
    } catch (err) {
      console.error('Community load error', err);
      setError(true);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, search, sort]);

  useEffect(() => {
    setOffset(0);
    fetchPosts(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, search, sort]);

  useEffect(() => {
    if (!category) { setCategoryMeta(null); return; }
    let active = true;
    fetch('/api/categories')
      .then((r) => r.json())
      .then((cats: Category[]) => {
        if (!active) return;
        setCategoryMeta(cats.find((c) => c.slug === category) || null);
      })
      .catch(() => {});
    return () => { active = false; };
  }, [category]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-50 flex items-center gap-2.5">
          {categoryMeta ? (
            <>
              <CategoryIcon name={categoryMeta.icon} color={categoryMeta.color} className="h-6 w-6" />
              {categoryMeta.name}
            </>
          ) : (
            <>
              <LayoutGrid className="h-6 w-6 text-violet-300" /> Community Feed
            </>
          )}
        </h1>
        <p className="text-sm text-ink-500 mt-1">
          {categoryMeta?.description || 'Every discussion, theory, tier list and question from the AniTalks community.'}
        </p>
      </div>

      <CategoryNav />

      <div className="flex flex-col sm:flex-row gap-2">
        <SearchBar value={search} onChange={setSearch} />
        <SortControl value={sort} onChange={setSort} />
      </div>

      <CreatePostCTA />

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => <PostCardSkeleton key={i} />)}
        </div>
      ) : error ? (
        <ErrorState onRetry={() => fetchPosts(true)} message="Couldn't load posts from the database." />
      ) : posts.length === 0 ? (
        <EmptyState
          icon={LayoutGrid}
          title={search ? 'No results found' : 'No discussions yet'}
          description={
            search
              ? `Nothing matched "${search}". Try a different search term.`
              : 'This category is quiet for now — posting opens up in Phase 3.'
          }
        />
      ) : (
        <>
          <div className="space-y-4">
            {posts.map((p) => <PostCard key={p.id} post={p} />)}
          </div>
          {hasMore && (
            <div className="flex justify-center pt-2">
              <Button variant="outline" onClick={() => fetchPosts(false)} disabled={loadingMore}>
                {loadingMore && <Loader2 className="h-4 w-4 animate-spin" />}
                Load more
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
