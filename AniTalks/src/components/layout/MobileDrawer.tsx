import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, X } from 'lucide-react';
import { PRIMARY_NAV, SECONDARY_NAV } from '../../lib/nav';
import { cn } from '../../lib/utils';

export default function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70"
          />
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'tween', duration: 0.2 }}
            className="absolute left-0 top-0 h-full w-72 bg-base-900 border-r border-base-700 p-4 flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
                  <Flame className="h-4 w-4 text-white" />
                </div>
                <span className="font-display font-bold text-ink-50">AniTalks</span>
              </div>
              <button onClick={onClose} className="text-ink-400 p-1"><X className="h-5 w-5" /></button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto">
              {PRIMARY_NAV.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium',
                      isActive ? 'bg-violet-500/15 text-white' : 'text-ink-400 hover:bg-base-700/50',
                    )
                  }
                >
                  <item.icon className="h-[18px] w-[18px]" /> {item.label}
                </NavLink>
              ))}
              <div className="h-px bg-base-700/70 my-2" />
              {SECONDARY_NAV.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium',
                      isActive ? 'bg-base-700/70 text-white' : 'text-ink-500 hover:bg-base-700/40',
                    )
                  }
                >
                  <item.icon className="h-[18px] w-[18px]" /> {item.label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
