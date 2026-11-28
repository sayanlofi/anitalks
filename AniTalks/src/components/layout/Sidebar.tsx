import { NavLink } from 'react-router-dom';
import { Flame } from 'lucide-react';
import { PRIMARY_NAV, SECONDARY_NAV } from '../../lib/nav';
import { cn } from '../../lib/utils';

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 h-screen sticky top-0 border-r border-base-700/80 bg-base-900/60">
      <div className="px-5 py-5 flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center shadow-glow-violet">
          <Flame className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="font-display font-bold text-lg leading-none text-ink-50">AniTalks</p>
          <p className="text-[11px] text-ink-500 mt-0.5">anime &amp; gaming hub</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {PRIMARY_NAV.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors group',
                isActive
                  ? 'bg-gradient-to-r from-violet-500/15 to-blue-500/10 text-white border border-violet-500/30'
                  : 'text-ink-400 hover:text-ink-50 hover:bg-base-700/50 border border-transparent',
              )
            }
          >
            <item.icon className="h-[18px] w-[18px] shrink-0" />
            {item.label}
          </NavLink>
        ))}

        <div className="h-px bg-base-700/70 my-3" />

        {SECONDARY_NAV.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
                isActive
                  ? 'bg-base-700/70 text-ink-50'
                  : 'text-ink-500 hover:text-ink-200 hover:bg-base-700/40',
              )
            }
          >
            <item.icon className="h-[18px] w-[18px] shrink-0" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="m-3 rounded-xl border border-base-600 bg-gradient-to-br from-violet-500/10 to-blue-500/5 p-4">
        <p className="text-xs font-semibold text-ink-100 mb-1">Phase 1 build</p>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          Layout, categories &amp; feed are live. Auth, posting and profile editing arrive in Phase 2+.
        </p>
      </div>
    </aside>
  );
}
