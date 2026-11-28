import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Loader2, SlidersHorizontal } from 'lucide-react';
import SearchBar from '../components/community/SearchBar';
import { Card } from '../components/ui/Card';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import EmptyState from '../components/ui/EmptyState';
import type { Profile } from '../lib/types';

const PAGE_SIZE = 12;

export default function Members() {
  const [search, setSearch] = useState('');
  const [members, setMembers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const [offset, setOffset] = useState(0);
  const [total, setTotal] = useState(0);

  const load = useCallback(async (reset: boolean) => {
    const currentOffset = reset ? 0 : offset;
    if (reset) setLoading(true); else setLoadingMore(true);
    setError(false);
    try {
      const params = new URLSearchParams({ limit: String(PAGE_SIZE), offset: String(currentOffset) });
      if (search) params.set('search', search);
      const res = await fetch(`/api/members?${params.toString()}`);
      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();
      setMembers((prev) => (reset ? data.members : [...prev, ...data.members]));
      setTotal(data.total || 0);
      setOffset(currentOffset + PAGE_SIZE);
    } catch (err) {
      console.error('Members load error', err);
      setError(true);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  useEffect(() => {
    setOffset(0);
    load(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const hasMore = members.length < total;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-50 flex items-center gap-2.5">
          <Users className="h-6 w-6 text-violet-300" /> Member Directory
        </h1>
        <p className="text-sm text-ink-500 mt-1">{total} members and counting — browse profiles across the community.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by username…" />
        <div className="flex items-center gap-2 rounded-xl border border-base-600 bg-base-800/50 px-3 h-9 text-xs text-ink-500">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Interest filters &amp; activity sorting arrive in Phase 5
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)}
        </div>
      ) : error ? (
        <ErrorState onRetry={() => load(true)} message="Couldn't load members." />
      ) : members.length === 0 ? (
        <EmptyState icon={Users} title="No members found" description={search ? `No usernames match "${search}".` : 'No members have joined yet.'} />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {members.map((m) => (
              <Link key={m.id} to={`/profile/${m.username}`}>
                <Card className="p-5 h-full hover:border-violet-500/40 hover:-translate-y-0.5 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar name={m.display_name || m.username} src={m.avatar_url} size="lg" online={false} />
                    <div className="min-w-0">
                      <p className="font-semibold text-ink-50 truncate">{m.display_name || m.username}</p>
                      <p className="text-xs text-ink-500 truncate">@{m.username}</p>
                    </div>
                  </div>
                  <p className="text-xs text-ink-400 line-clamp-2 min-h-[2rem]">{m.bio || 'No bio yet.'}</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-base-700/70">
                    <Badge variant={m.role === 'admin' ? 'role-admin' : m.role === 'moderator' ? 'role-mod' : 'outline'}>
                      {m.role === 'admin' ? 'Admin' : m.role === 'moderator' ? 'Moderator' : 'Member'}
                    </Badge>
                    <span className="text-[11px] text-ink-500">{m.post_count ?? 0} posts</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          {hasMore && (
            <div className="flex justify-center pt-2">
              <Button variant="outline" onClick={() => load(false)} disabled={loadingMore}>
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
