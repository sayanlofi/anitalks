import { ArrowDownUp } from 'lucide-react';

export type SortOption = 'newest' | 'oldest' | 'popular' | 'discussed';

const OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'popular', label: 'Most popular' },
  { value: 'discussed', label: 'Most discussed' },
];

export default function SortControl({ value, onChange }: { value: SortOption; onChange: (v: SortOption) => void }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-base-600 bg-base-800/70 px-2.5 h-9">
      <ArrowDownUp className="h-3.5 w-3.5 text-ink-500 shrink-0" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="bg-transparent text-sm text-ink-200 outline-none cursor-pointer pr-1"
      >
        {OPTIONS.map((o) => (
          <option key={o.value} value={o.value} className="bg-base-800 text-ink-100">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
