import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import MobileTopbar from './MobileTopbar';
import MobileBottomNav from './MobileBottomNav';
import RightSidebar from './RightSidebar';

const RIGHT_SIDEBAR_PREFIXES = ['/community', '/discover'];

export default function AppShell() {
  const location = useLocation();
  const showRight =
    location.pathname === '/' ||
    RIGHT_SIDEBAR_PREFIXES.some((p) => location.pathname.startsWith(p));

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <MobileTopbar />
        <div className="flex-1 flex">
          <main className="flex-1 min-w-0 px-4 py-5 md:px-6 md:py-6 pb-24 lg:pb-8">
            <div className="max-w-3xl mx-auto">
              <Outlet />
            </div>
          </main>
          {showRight && <RightSidebar />}
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
}
