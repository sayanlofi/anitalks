import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Input, Label, FieldError } from '../components/ui/Input';
import { isValidEmail } from '../lib/utils';
import { mapAuthError, resetPassword } from '../lib/auth-actions';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) { setError('Enter a valid email address.'); return; }
    setError(undefined);
    setSubmitting(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8">
      <Card className="w-full max-w-sm p-7">
        <div className="flex flex-col items-center mb-6">
          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center mb-3">
            <Flame className="h-5 w-5 text-white" />
          </div>
          <h1 className="font-display font-bold text-xl text-ink-50">Reset your password</h1>
          <p className="text-xs text-ink-500 mt-1 text-center">We'll send a reset link to your inbox via Firebase Authentication.</p>
        </div>

        {sent ? (
          <div className="text-center py-4">
            <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto mb-3" />
            <p className="text-sm text-ink-200 font-medium">Request noted</p>
            <p className="text-xs text-ink-500 mt-1">
              If an account exists for <span className="text-ink-300">{email}</span>, a password-reset email has been sent via Firebase Authentication.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500" />
                <Input id="email" type="email" className="pl-9" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <FieldError message={error} />
            </div>
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Send reset link
            </Button>
          </form>
        )}

        <Link to="/login" className="flex items-center justify-center gap-1.5 text-sm text-ink-500 hover:text-ink-200 mt-6">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to sign in
        </Link>
      </Card>
    </div>
  );
}
