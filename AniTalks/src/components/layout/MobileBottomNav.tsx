import { NavLink } from 'react-router-dom';
import { MOBILE_BOTTOM_NAV } from '../../lib/nav';
import { cn } from '../../lib/utils';

export default function MobileBottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-base-700/80 bg-base-900/95 backdrop-blur px-1 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-stretch justify-between">
        {MOBILE_BOTTOM_NAV.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              cn(
                'flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-medium',
                isActive ? 'text-violet-300' : 'text-ink-500',
              )
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
