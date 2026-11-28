import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Menu, Bell } from 'lucide-react';
import MobileDrawer from './MobileDrawer';

export default function MobileTopbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 h-14 border-b border-base-700/80 bg-base-900/90 backdrop-blur">
        <button onClick={() => setOpen(true)} className="p-2 -ml-2 text-ink-300" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
        <Link to="/" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
            <Flame className="h-4 w-4 text-white" />
          </div>
          <span className="font-display font-bold text-ink-50">AniTalks</span>
        </Link>
        <Link to="/notifications" className="p-2 -mr-2 text-ink-300" aria-label="Notifications">
          <Bell className="h-5 w-5" />
        </Link>
      </header>
      <MobileDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
