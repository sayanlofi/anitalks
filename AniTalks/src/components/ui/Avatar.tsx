import { cn, gradientFor, initials } from '../../lib/utils';

interface Props {
  src?: string | null;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  online?: boolean;
  className?: string;
  ring?: boolean;
}

const sizeMap: Record<string, string> = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-20 w-20 text-xl',
  '2xl': 'h-28 w-28 text-3xl',
};

const dotSize: Record<string, string> = {
  xs: 'h-1.5 w-1.5',
  sm: 'h-2 w-2',
  md: 'h-2.5 w-2.5',
  lg: 'h-3 w-3',
  xl: 'h-4 w-4',
  '2xl': 'h-5 w-5',
};

export default function Avatar({ src, name, size = 'md', online, className, ring }: Props) {
  return (
    <div className={cn('relative shrink-0 inline-block', sizeMap[size], className)}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={cn(
            'h-full w-full rounded-full object-cover',
            ring && 'ring-2 ring-base-900',
          )}
        />
      ) : (
        <div
          className={cn(
            'h-full w-full rounded-full bg-gradient-to-br flex items-center justify-center font-bold text-white',
            gradientFor(name),
            ring && 'ring-2 ring-base-900',
          )}
        >
          {initials(name)}
        </div>
      )}
      {online !== undefined && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full ring-2 ring-base-900',
            dotSize[size],
            online ? 'bg-emerald-400' : 'bg-ink-500',
          )}
        />
      )}
    </div>
  );
}
