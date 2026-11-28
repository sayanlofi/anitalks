import { ShieldCheck, Users, FileWarning, Flag, Ban, Layers, Award } from 'lucide-react';
import { Card } from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const PLANNED_SECTIONS = [
  { icon: Users, title: 'Users & roles', body: 'Promote/demote Member → Moderator → Admin, view registered users and suspend accounts.' },
  { icon: FileWarning, title: 'Posts & comments', body: 'Review, hide or remove inappropriate content across the platform.' },
  { icon: Flag, title: 'Reports queue', body: 'Pending reports with status tracking: Spam, Harassment, Inappropriate content, Unmarked spoilers, Impersonation, Other.' },
  { icon: Layers, title: 'Categories', body: 'Create, rename and reorder discussion categories.' },
  { icon: Award, title: 'Badges', body: 'Award Early Member, Anime Expert, Gamer, Discussion Master, Helpful Member and Community Contributor badges.' },
  { icon: Ban, title: 'Suspensions', body: 'Review and manage suspended accounts and appeals.' },
];

export default function Admin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-50 flex items-center gap-2.5">
          <ShieldCheck className="h-6 w-6 text-violet-300" /> Admin Dashboard
        </h1>
        <p className="text-sm text-ink-500 mt-1">Protected area for authorized Moderators and Admins only.</p>
      </div>

      <Card className="p-8 flex flex-col items-center text-center">
        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-red-500/20 to-pink-500/10 border border-base-600 flex items-center justify-center mb-4">
          <ShieldCheck className="h-6 w-6 text-red-300" />
        </div>
        <h2 className="font-display font-semibold text-lg text-ink-50 mb-2">Access restricted</h2>
        <p className="text-sm text-ink-400 max-w-md mb-2">
          This dashboard requires a verified Admin or Moderator account. Role checks will be enforced{' '}
          <span className="text-ink-200 font-medium">server-side</span>, never through hidden UI — real permissions arrive
          with authentication (Phase 2) and the full moderation system (Phase 6).
        </p>
        <Badge variant="amber">No live data is shown until access control is implemented</Badge>
      </Card>

      <div>
        <h2 className="font-display font-semibold text-ink-50 mb-3">Planned capabilities</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {PLANNED_SECTIONS.map((s) => (
            <Card key={s.title} className="p-5 opacity-80">
              <div className="flex items-center gap-2.5 mb-2">
                <s.icon className="h-4 w-4 text-violet-300" />
                <h3 className="text-sm font-semibold text-ink-100">{s.title}</h3>
              </div>
              <p className="text-xs text-ink-500 leading-relaxed">{s.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
