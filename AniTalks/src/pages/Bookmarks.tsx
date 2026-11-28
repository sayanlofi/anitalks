import { Bookmark } from 'lucide-react';
import LoginGate from '../components/community/LoginGate';

export default function Bookmarks() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-50 flex items-center gap-2.5">
          <Bookmark className="h-6 w-6 text-violet-300" /> Bookmarks
        </h1>
        <p className="text-sm text-ink-500 mt-1">Posts you save for later show up here.</p>
      </div>
      <LoginGate
        icon={Bookmark}
        title="Sign in to save discussions"
        description="Bookmarking is tied to your account so your saved posts sync everywhere. It unlocks alongside the discussion board in Phase 3."
      />
    </div>
  );
}
