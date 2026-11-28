export interface Category {
  id: number;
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

export interface Post {
  id: number;
  author_id: string | null;
  category_id: number | null;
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

export interface CommunityStats {
  totalPosts: number;
  totalMembers: number;
  totalCategories: number;
}
