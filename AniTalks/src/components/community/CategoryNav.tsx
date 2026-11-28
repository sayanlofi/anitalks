import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Hash } from 'lucide-react';
import CategoryIcon from '../icons/CategoryIcon';
import Skeleton from '../ui/Skeleton';
import { cn } from '../../lib/utils';
import type { Category } from '../../lib/types';

export default function CategoryNav() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/categories')
      .then((r) => r.json())
      .then((data) => { if (active) setCategories(Array.isArray(data) ? data : []); })
      .catch((err) => console.error('categories load error', err))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  if (loading) {
    return (
      <div className="flex gap-2 overflow-x-auto pb-1">
        {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-9 w-24 rounded-full shrink-0" />)}
      </div>
    );
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1" style={{ scrollbarWidth: 'thin' }}>
      <NavLink
        to="/community"
        end
        className={({ isActive }) =>
          cn(
            'shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3.5 h-9 text-sm font-medium transition-colors',
            isActive
              ? 'bg-gradient-to-r from-violet-500 to-blue-500 text-white border-transparent'
              : 'border-base-600 text-ink-300 hover:text-white hover:border-violet-400/50',
          )
        }
      >
        <Hash className="h-3.5 w-3.5" /> All
      </NavLink>
      {categories.map((c) => (
        <NavLink
          key={c.id}
          to={`/community/${c.slug}`}
          className={({ isActive }) =>
            cn(
              'shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3.5 h-9 text-sm font-medium transition-colors',
              isActive
                ? 'bg-gradient-to-r from-violet-500 to-blue-500 text-white border-transparent'
                : 'border-base-600 text-ink-300 hover:text-white hover:border-violet-400/50',
            )
          }
        >
          <CategoryIcon name={c.icon} className="h-3.5 w-3.5" />
          {c.name}
        </NavLink>
      ))}
    </div>
  );
}
