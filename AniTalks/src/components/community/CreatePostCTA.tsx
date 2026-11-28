import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PenSquare, LogIn } from 'lucide-react';
import { Card } from '../ui/Card';
import Button from '../ui/Button';
import Dialog from '../ui/Dialog';

export default function CreatePostCTA() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Card className="p-4 flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-500/30 to-blue-500/20 border border-base-600 flex items-center justify-center shrink-0">
          <PenSquare className="h-4 w-4 text-violet-300" />
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex-1 text-left h-10 rounded-xl border border-base-600 bg-base-800/60 px-4 text-sm text-ink-500 hover:border-violet-400/50 hover:text-ink-300 transition-colors"
        >
          Share a theory, review, tier list or question…
        </button>
        <Button size="sm" onClick={() => setOpen(true)}>Post</Button>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} title="Sign in to post">
        <p className="text-sm text-ink-400 mb-5">
          Creating discussions, polls and tier lists requires an AniTalks account. Authentication is being built in
          <span className="text-ink-200 font-medium"> Phase 2</span>, and posting/commenting lands in
          <span className="text-ink-200 font-medium"> Phase 3</span>. Once live, you'll be able to publish straight from here.
        </p>
        <div className="flex gap-2">
          <Link to="/login" className="flex-1">
            <Button className="w-full" onClick={() => setOpen(false)}>
              <LogIn className="h-4 w-4" /> Go to sign in
            </Button>
          </Link>
          <Button variant="ghost" onClick={() => setOpen(false)}>Not now</Button>
        </div>
      </Dialog>
    </>
  );
}
