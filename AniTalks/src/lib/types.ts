// Firestore document ids are strings, so every entity id below is a string
// (previously numeric Postgres/Supabase ids). created_at/updated_at are kept
// as ISO date strings in app code — Firestore Timestamps are converted to
// ISO strings in src/lib/firestore-api.ts right after reading each document,
// so every UI component (timeAgo, toLocaleDateString, etc.) keeps working
// unchanged.

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  icon: string;
  color: string;
  sort_order: number;
  post_count?: number;
  created_at: string;
}

export interface Profile {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  role: 'member' | 'moderator' | 'admin';
  created_at: string;
  post_count?: number;
}

// Maps to a document in the Firestore "discussions" collection.
export interface Post {
  id: string;
  author_id: string | null;
  category_id: string | null;
  title: string;
  description: string;
  image_url: string | null;
  tags: string[];
  is_spoiler: boolean;
  upvotes_count: number;
  comments_count: number;
  bookmarks_count: number;
  created_at: string;
  updated_at: string;
  author?: Profile | null;
  category?: Category | null;
}

// Maps to a document in the Firestore "replies" collection (nested comments
// on a discussion). Not yet rendered in the UI — comments ship in Phase 3 —
// but the shape is defined now so the Firestore schema is final.
export interface Reply {
  id: string;
  discussion_id: string;
  author_id: string | null;
  parent_reply_id: string | null;
  body: string;
  upvotes_count: number;
  created_at: string;
  author?: Profile | null;
}

export interface CommunityStats {
  totalPosts: number;
  totalMembers: number;
  totalCategories: number;
}
