import { Bell } from 'lucide-react';
import LoginGate from '../components/community/LoginGate';

export default function Notifications() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-50 flex items-center gap-2.5">
          <Bell className="h-6 w-6 text-violet-300" /> Notifications
        </h1>
        <p className="text-sm text-ink-500 mt-1">Replies, reactions, mentions and moderation alerts land here.</p>
      </div>
      <LoginGate
        icon={Bell}
        title="Sign in to see your notifications"
        description="Real-time notifications for replies, reactions, mentions and moderation actions are wired up to your account once authentication ships in Phase 2, with full delivery in Phase 5."
      />
    </div>
  );
}
