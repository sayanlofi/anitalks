// Firestore data-access layer. Centralizes every query the UI needs so
// pages/components call one typed function instead of hitting Firestore's
// query builder directly. Replaces the old Vercel /api/* REST routes
// (which queried Supabase/Postgres) — the frontend now talks to Firestore
// straight from the client, protected by Firestore Security Rules rather
// than a server-side service-role key.
//
// Collections: categories, discussions (posts), replies (nested comments,
// not yet surfaced in the UI — Phase 3), profiles.
//
// Known limitations of this client-only approach (documented rather than
// hidden): Firestore has no native substring/full-text search, so search
// filters title/description client-side over the fetched page; "load more"
// pagination re-fetches a growing window rather than using a stored
// `startAfter` cursor. Both are fine at this app's current seed-data scale
// and are called out here for whoever optimizes this in a later phase.

import {
  collection,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit as fsLimit,
  orderBy,
  query,
  QueryConstraint,
  QueryDocumentSnapshot,
  Timestamp,
  where,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Category, CommunityStats, Post, Profile } from './types';

function toISO(value: unknown): string {
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (typeof value === 'string') return value;
  return new Date().toISOString();
}

function mapCategory(snap: QueryDocumentSnapshot): Category {
  const d = snap.data();
  return {
    id: snap.id,
    slug: d.slug,
    name: d.name,
    description: d.description ?? null,
    icon: d.icon ?? 'Hash',
    color: d.color ?? '#8b5cf6',
    sort_order: d.sort_order ?? 0,
    created_at: toISO(d.created_at),
  };
}

function mapProfile(snap: QueryDocumentSnapshot): Profile {
  const d = snap.data();
  return {
    id: snap.id,
    username: d.username,
    display_name: d.display_name ?? null,
    avatar_url: d.avatar_url ?? null,
    bio: d.bio ?? null,
    role: (d.role as Profile['role']) ?? 'member',
    created_at: toISO(d.created_at),
  };
}

function mapPost(snap: QueryDocumentSnapshot): Post {
  const d = snap.data();
  return {
    id: snap.id,
    author_id: d.author_id ?? null,
    category_id: d.category_id ?? null,
    title: d.title,
    description: d.description,
    image_url: d.image_url ?? null,
    tags: Array.isArray(d.tags) ? d.tags : [],
    is_spoiler: Boolean(d.is_spoiler),
    upvotes_count: d.upvotes_count ?? 0,
    comments_count: d.comments_count ?? 0,
    bookmarks_count: d.bookmarks_count ?? 0,
    created_at: toISO(d.created_at),
    updated_at: toISO(d.updated_at ?? d.created_at),
  };
}

const categoriesCol = collection(db, 'categories');
const discussionsCol = collection(db, 'discussions');
const profilesCol = collection(db, 'profiles');

async function allCategories(): Promise<Category[]> {
  const snap = await getDocs(query(categoriesCol, orderBy('sort_order', 'asc')));
  return snap.docs.map(mapCategory);
}

async function countDiscussions(constraints: QueryConstraint[]): Promise<number> {
  const snap = await getCountFromServer(query(discussionsCol, ...constraints));
  return snap.data().count;
}

export async function getCategories(opts: { trending?: boolean; limit?: number } = {}): Promise<Category[]> {
  const cats = await allCategories();
  const withCounts = await Promise.all(
    cats.map(async (c) => ({ ...c, post_count: await countDiscussions([where('category_id', '==', c.id)]) })),
  );
  let result = withCounts;
  if (opts.trending) result = [...result].sort((a, b) => (b.post_count ?? 0) - (a.post_count ?? 0));
  if (opts.limit) result = result.slice(0, opts.limit);
  return result;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const snap = await getDocs(query(categoriesCol, where('slug', '==', slug), fsLimit(1)));
  if (snap.empty) return null;
  return mapCategory(snap.docs[0]);
}

export async function getStats(): Promise<CommunityStats> {
  const [posts, members, categories] = await Promise.all([
    getCountFromServer(discussionsCol),
    getCountFromServer(profilesCol),
    getCountFromServer(categoriesCol),
  ]);
  return {
    totalPosts: posts.data().count,
    totalMembers: members.data().count,
    totalCategories: categories.data().count,
  };
}

interface GetPostsParams {
  categorySlug?: string;
  authorUsername?: string;
  search?: string;
  sort?: 'newest' | 'oldest' | 'popular' | 'discussed';
  limit?: number;
  offset?: number;
}

export async function getPosts(params: GetPostsParams = {}): Promise<{ posts: Post[]; total: number; hasMore: boolean }> {
  const { categorySlug, authorUsername, search, sort = 'newest', limit: limitCount = 10, offset = 0 } = params;

  // Kept separate from the sort/limit constraints below so the count query
  // (which can't combine with orderBy on a different field without its own
  // composite index) only ever sees equality filters.
  const whereConstraints: QueryConstraint[] = [];

  if (categorySlug && categorySlug !== 'all') {
    const cat = await getCategoryBySlug(categorySlug);
    whereConstraints.push(where('category_id', '==', cat ? cat.id : '__none__'));
  }

  if (authorUsername) {
    const profSnap = await getDocs(query(profilesCol, where('username', '==', authorUsername), fsLimit(1)));
    const authorId = profSnap.empty ? '__none__' : profSnap.docs[0].id;
    whereConstraints.push(where('author_id', '==', authorId));
  }

  const sortField = sort === 'popular' ? 'upvotes_count' : sort === 'discussed' ? 'comments_count' : 'created_at';
  const sortDir = sort === 'oldest' ? 'asc' : 'desc';

  const total = await countDiscussions(whereConstraints);

  // Fetch a window large enough to cover this page, then slice client-side.
  // (Simple offset emulation; a cursor-based startAfter() would scale better.)
  const windowSnap = await getDocs(
    query(discussionsCol, ...whereConstraints, orderBy(sortField, sortDir), fsLimit(offset + limitCount)),
  );
  const docs = windowSnap.docs.slice(offset);

  const [categories, profiles] = await Promise.all([allCategories(), getDocs(profilesCol)]);
  const categoryMap = new Map(categories.map((c) => [c.id, c]));
  const profileMap = new Map(profiles.docs.map((d) => [d.id, mapProfile(d)]));

  let posts = docs.map((d) => {
    const post = mapPost(d);
    post.author = post.author_id ? profileMap.get(post.author_id) ?? null : null;
    post.category = post.category_id ? categoryMap.get(post.category_id) ?? null : null;
    return post;
  });

  if (search) {
    const term = search.toLowerCase();
    posts = posts.filter((p) => p.title.toLowerCase().includes(term) || p.description.toLowerCase().includes(term));
  }

  return {
    posts,
    total,
    hasMore: !search && offset + limitCount < total,
  };
}

export async function getPost(id: string): Promise<Post | null> {
  const snap = await getDoc(doc(discussionsCol, id));
  if (!snap.exists()) return null;
  const post = mapPost(snap);
  const [author, category] = await Promise.all([
    post.author_id ? getDoc(doc(profilesCol, post.author_id)) : null,
    post.category_id ? getDoc(doc(categoriesCol, post.category_id)) : null,
  ]);
  post.author = author && author.exists() ? mapProfile(author) : null;
  post.category = category && category.exists() ? mapCategory(category) : null;
  return post;
}

export async function getProfileByUsername(username: string): Promise<Profile | null> {
  const snap = await getDocs(query(profilesCol, where('username', '==', username), fsLimit(1)));
  if (snap.empty) return null;
  const profile = mapProfile(snap.docs[0]);
  profile.post_count = await countDiscussions([where('author_id', '==', profile.id)]);
  return profile;
}

export async function getMembers(opts: { search?: string; limit?: number; offset?: number } = {}): Promise<{ members: Profile[]; total: number }> {
  const { search, limit: limitCount = 20, offset = 0 } = opts;
  const snap = await getDocs(query(profilesCol, orderBy('created_at', 'desc')));
  let all = snap.docs.map(mapProfile);
  if (search) {
    const term = search.toLowerCase();
    all = all.filter((m) => m.username.toLowerCase().includes(term));
  }
  const total = all.length;
  const page = all.slice(offset, offset + limitCount);
  const withCounts = await Promise.all(
    page.map(async (m) => ({ ...m, post_count: await countDiscussions([where('author_id', '==', m.id)]) })),
  );
  return { members: withCounts, total };
}
