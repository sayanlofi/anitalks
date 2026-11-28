import {
  MessagesSquare,
  Clapperboard,
  BookOpen,
  Gamepad2,
  MessageCircle,
  HelpCircle,
  ThumbsUp,
  Newspaper,
  ListOrdered,
  BarChart3,
  Swords,
  Lightbulb,
  Sparkles,
  Megaphone,
  Hash,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '../../lib/utils';

const ICONS: Record<string, LucideIcon> = {
  MessagesSquare,
  Clapperboard,
  BookOpen,
  Gamepad2,
  MessageCircle,
  HelpCircle,
  ThumbsUp,
  Newspaper,
  ListOrdered,
  BarChart3,
  Swords,
  Lightbulb,
  Sparkles,
  Megaphone,
};

export default function CategoryIcon({
  name,
  className,
  color,
}: {
  name?: string | null;
  className?: string;
  color?: string;
}) {
  const Icon = (name && ICONS[name]) || Hash;
  return <Icon className={cn('h-4 w-4', className)} style={color ? { color } : undefined} />;
}
