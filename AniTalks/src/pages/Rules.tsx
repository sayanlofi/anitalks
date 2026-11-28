import { BookOpenCheck, ShieldAlert, Flag, Ban, Heart, MessageSquareWarning } from 'lucide-react';
import { Card } from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const RULES = [
  {
    title: 'Be respectful, always',
    body: 'Disagreements about anime, games and tier lists are fine — harassment, hate speech, and personal attacks are not. Treat every member the way you’d want to be treated.',
  },
  {
    title: 'Mark your spoilers',
    body: 'Use the spoiler toggle for unreleased episodes, chapters, or game endings. Unmarked spoilers can be reported and removed.',
  },
  {
    title: 'No spam or self-promotion floods',
    body: 'Share your content occasionally and in the right category. Repeated low-effort posts or link-dropping will be rate-limited and may be removed.',
  },
  {
    title: 'Keep it age-friendly',
    body: 'AniTalks welcomes fans of all ages. Explicit content, NSFW art and graphic descriptions are not allowed anywhere on the platform.',
  },
  {
    title: 'No impersonation',
    body: 'Don’t pretend to be another member, a moderator, or a public figure. Impersonation results in an account suspension.',
  },
  {
    title: 'Report, don’t retaliate',
    body: 'If you see something that breaks the rules, use the report button. Moderators review every report — brigading or review-bombing a member is itself a violation.',
  },
  {
    title: 'Respect privacy',
    body: 'Profiles never expose emails or private data. Don’t ask members for personal information, and don’t share anyone’s private details.',
  },
  {
    title: 'Follow moderator & admin guidance',
    body: 'Moderators and admins act to keep the community safe. Their decisions can be appealed respectfully, but must be followed in the moment.',
  },
];

const REPORT_REASONS = ['Spam', 'Harassment', 'Inappropriate content', 'Unmarked spoilers', 'Impersonation', 'Other'];

export default function Rules() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-50 flex items-center gap-2.5">
          <BookOpenCheck className="h-6 w-6 text-violet-300" /> Community Guidelines
        </h1>
        <p className="text-sm text-ink-500 mt-1">AniTalks is built to be a safe, welcoming space for anime and gaming fans of every age.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {RULES.map((r, i) => (
          <Card key={r.title} className="p-5">
            <div className="flex items-start gap-3">
              <span className="h-7 w-7 shrink-0 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-ink-100 mb-1">{r.title}</h3>
                <p className="text-xs text-ink-400 leading-relaxed">{r.body}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <h2 className="font-display font-semibold text-ink-50 flex items-center gap-2 mb-3">
          <Flag className="h-4 w-4 text-violet-300" /> Reporting reasons
        </h2>
        <p className="text-xs text-ink-500 mb-3">When you report a post, comment or member, choose the reason that fits best so moderators can act quickly:</p>
        <div className="flex flex-wrap gap-2">
          {REPORT_REASONS.map((r) => <Badge key={r} variant="outline">{r}</Badge>)}
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="font-display font-semibold text-ink-50 flex items-center gap-2 mb-3">
          <ShieldAlert className="h-4 w-4 text-violet-300" /> Moderation &amp; enforcement
        </h2>
        <ul className="space-y-2 text-xs text-ink-400">
          <li className="flex items-start gap-2"><MessageSquareWarning className="h-3.5 w-3.5 mt-0.5 shrink-0 text-amber-400" /> First violations usually receive a warning or content removal.</li>
          <li className="flex items-start gap-2"><Ban className="h-3.5 w-3.5 mt-0.5 shrink-0 text-red-400" /> Repeated or severe violations can lead to a temporary or permanent account suspension.</li>
          <li className="flex items-start gap-2"><Heart className="h-3.5 w-3.5 mt-0.5 shrink-0 text-pink-400" /> All moderation decisions are made and verified server-side by trusted Moderators and Admins — never by client-side permissions.</li>
        </ul>
      </Card>
    </div>
  );
}
