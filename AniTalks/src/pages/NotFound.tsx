import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <p className="font-display text-6xl font-bold text-gradient-brand mb-2">404</p>
      <h1 className="font-display text-xl font-semibold text-ink-50 mb-2">Lost in the multiverse</h1>
      <p className="text-sm text-ink-500 mb-6 max-w-sm">This page doesn't exist. Let's get you back to familiar territory.</p>
      <Link to="/"><Button><Compass className="h-4 w-4" /> Back to home</Button></Link>
    </div>
  );
}
