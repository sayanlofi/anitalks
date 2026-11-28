import { Link } from 'react-router-dom';
import { type LucideIcon, LogIn, UserPlus } from 'lucide-react';
import { Card } from '../ui/Card';
import Button from '../ui/Button';

interface Props {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function LoginGate({ icon: Icon, title, description }: Props) {
  return (
    <Card className="p-10 flex flex-col items-center text-center">
      <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-500/25 to-blue-500/15 border border-base-600 flex items-center justify-center mb-5">
        <Icon className="h-7 w-7 text-violet-300" />
      </div>
      <h2 className="font-display font-semibold text-lg text-ink-50 mb-2">{title}</h2>
      <p className="text-sm text-ink-400 max-w-sm mb-6">{description}</p>
      <div className="flex gap-2">
        <Link to="/login"><Button><LogIn className="h-4 w-4" /> Sign in</Button></Link>
        <Link to="/register"><Button variant="outline"><UserPlus className="h-4 w-4" /> Create account</Button></Link>
      </div>
    </Card>
  );
}
