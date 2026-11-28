import { type HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

type Variant = 'default' | 'violet' | 'blue' | 'pink' | 'green' | 'amber' | 'outline' | 'role-admin' | 'role-mod';

interface Props extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  default: 'bg-base-700 text-ink-300 border border-base-600',
  violet: 'bg-violet-500/15 text-violet-300 border border-violet-500/30',
  blue: 'bg-blue-500/15 text-blue-300 border border-blue-500/30',
  pink: 'bg-pink-500/15 text-pink-300 border border-pink-500/30',
  green: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30',
  amber: 'bg-amber-500/15 text-amber-300 border border-amber-500/30',
  outline: 'bg-transparent text-ink-400 border border-base-600',
  'role-admin': 'bg-gradient-to-r from-red-500/20 to-pink-500/20 text-red-300 border border-red-500/30',
  'role-mod': 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-300 border border-blue-500/30',
};

export default function Badge({ className, variant = 'default', ...props }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold leading-5 whitespace-nowrap',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
