import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Flame, LogIn, Mail, Lock, Loader2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Input, Label, FieldError } from '../components/ui/Input';
import { useToast } from '../components/ui/Toast';
import { isValidEmail } from '../lib/utils';
import { mapAuthError, signInWithEmail, signInWithGoogle } from '../lib/auth-actions';

export default function Login() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  function validate() {
    const next: typeof errors = {};
    if (!isValidEmail(email)) next.email = 'Enter a valid email address.';
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await signInWithEmail(email, password);
      toast({ kind: 'success', title: 'Welcome back!' });
      navigate('/');
    } catch (err) {
      toast({ kind: 'error', title: 'Sign-in failed', description: mapAuthError(err) });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogle() {
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      toast({ kind: 'success', title: 'Welcome back!' });
      navigate('/');
    } catch (err) {
      toast({ kind: 'error', title: 'Google sign-in failed', description: mapAuthError(err) });
    } finally {
      setGoogleLoading(false);
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8">
      <Card className="w-full max-w-sm p-7">
        <div className="flex flex-col items-center mb-6">
          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center mb-3">
            <Flame className="h-5 w-5 text-white" />
          </div>
          <h1 className="font-display font-bold text-xl text-ink-50">Welcome back</h1>
          <p className="text-xs text-ink-500 mt-1">Sign in to continue to AniTalks</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500" />
              <Input id="email" type="email" className="pl-9" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <FieldError message={errors.email} />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500" />
              <Input id="password" type="password" className="pl-9" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <FieldError message={errors.password} />
            <div className="flex justify-end mt-1.5">
              <Link to="/forgot-password" className="text-xs text-violet-300 hover:underline">Forgot password?</Link>
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
            Sign in
          </Button>
        </form>

        <div className="flex items-center gap-3 my-5">
          <div className="h-px bg-base-600 flex-1" />
          <span className="text-[11px] text-ink-500">OR</span>
          <div className="h-px bg-base-600 flex-1" />
        </div>

        <Button variant="secondary" className="w-full" onClick={handleGoogle} type="button" disabled={googleLoading}>
          {googleLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : (
            <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.3-1.68 3.8-5.5 3.8-3.31 0-6.02-2.74-6.02-6.1s2.7-6.1 6.02-6.1c1.88 0 3.15.8 3.87 1.49l2.64-2.56C16.84 2.96 14.64 2 12 2 6.98 2 2.92 6.03 2.92 11s4.06 9 9.08 9c5.24 0 8.72-3.68 8.72-8.86 0-.6-.07-1.05-.15-1.5H12z"/></svg>
          )}
          Continue with Google
        </Button>

        <p className="text-center text-sm text-ink-500 mt-6">
          Don't have an account? <Link to="/register" className="text-violet-300 hover:underline">Create one</Link>
        </p>
      </Card>
    </div>
  );
}
