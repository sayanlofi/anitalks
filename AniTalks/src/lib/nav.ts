import {
  Home,
  Users,
  Compass,
  LayoutGrid,
  Bookmark,
  Bell,
  UserCircle,
  Settings,
  BookOpenCheck,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Community', path: '/community', icon: LayoutGrid },
  { label: 'Discover', path: '/discover', icon: Compass },
  { label: 'Members', path: '/members', icon: Users },
  { label: 'Bookmarks', path: '/bookmarks', icon: Bookmark },
  { label: 'Notifications', path: '/notifications', icon: Bell },
  { label: 'Profile', path: '/login', icon: UserCircle },
  { label: 'Settings', path: '/settings', icon: Settings },
];

export const SECONDARY_NAV: NavItem[] = [
  { label: 'Community Rules', path: '/rules', icon: BookOpenCheck },
  { label: 'Admin', path: '/admin', icon: ShieldCheck },
];

export const MOBILE_BOTTOM_NAV: NavItem[] = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Community', path: '/community', icon: LayoutGrid },
  { label: 'Discover', path: '/discover', icon: Compass },
  { label: 'Members', path: '/members', icon: Users },
];

export const CATEGORY_ICONS: Record<string, LucideIcon> = {};
