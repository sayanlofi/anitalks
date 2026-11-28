import { Settings as SettingsIcon } from 'lucide-react';
import LoginGate from '../components/community/LoginGate';

export default function Settings() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-50 flex items-center gap-2.5">
          <SettingsIcon className="h-6 w-6 text-violet-300" /> Settings
        </h1>
        <p className="text-sm text-ink-500 mt-1">Manage your account, profile customization and preferences.</p>
      </div>
      <LoginGate
        icon={SettingsIcon}
        title="Sign in to manage settings"
        description="Avatar & banner uploads, display name, bio, accent colors, favorites and privacy controls arrive with account customization in Phase 2."
      />
    </div>
  );
}
