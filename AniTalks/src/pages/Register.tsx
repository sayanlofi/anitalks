import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Flame, UserPlus, Mail, Lock, User, ImagePlus, Loader2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Input, Label, FieldError } from '../components/ui/Input';
import { useToast } from '../components/ui/Toast';
import { isValidEmail, isValidUsername, gradientFor, initials } from '../lib/utils';
import { isUsernameTaken, mapAuthError, signUpWithEmail } from '../lib/auth-actions';

interface Errors {
  username?: string;
  email?: string;
  password?: string;
  confirm?: string;
}

export default function Register() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  async function validate() {
    const next: Errors = {};
    if (!isValidUsername(username)) next.username = '3–20 characters: letters, numbers and underscores only.';
    if (!isValidEmail(email)) next.email = 'Enter a valid email address.';
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    if (confirm !== password) next.confirm = 'Passwords do not match.';
    if (!next.username && (await isUsernameTaken(username))) next.username = 'This username is already taken.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast({ kind: 'error', title: 'Invalid file type', description: 'Please upload a PNG, JPG, GIF or WebP image.' });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast({ kind: 'error', title: 'File too large', description: 'Avatars must be under 5MB.' });
      return;
    }
    setAvatarPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (!(await validate())) { setSubmitting(false); return; }
      await signUpWithEmail(email, password, username);
      toast({
        kind: 'success',
        title: 'Account created!',
        description: 'Check your inbox to verify your email address.',
      });
      navigate('/');
    } catch (err) {
      toast({ kind: 'error', title: 'Registration failed', description: mapAuthError(err) });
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
          <h1 className="font-display font-bold text-xl text-ink-50">Create your account</h1>
          <p className="text-xs text-ink-500 mt-1">Join the AniTalks community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="flex items-center gap-3">
            <label className="relative cursor-pointer group">
              <div className={`h-14 w-14 rounded-full bg-gradient-to-br ${gradientFor(username || 'A')} flex items-center justify-center text-white font-bold overflow-hidden`}>
                {avatarPreview ? <img src={avatarPreview} alt="" className="h-full w-full object-cover" /> : initials(username || 'A')}
              </div>
              <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-base-700 border border-base-600 flex items-center justify-center group-hover:bg-base-600">
                <ImagePlus className="h-3.5 w-3.5 text-ink-300" />
              </div>
              <input type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
            </label>
            <div>
              <p className="text-xs font-medium text-ink-200">Avatar (optional)</p>
              <p className="text-[11px] text-ink-500">PNG/JPG/GIF/WebP, up to 5MB</p>
            </div>
          </div>

          <div>
            <Label htmlFor="username">Username</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500" />
              <Input id="username" className="pl-9" placeholder="yukiVoid" value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
            <FieldError message={errors.username} />
          </div>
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
              <Input id="password" type="password" className="pl-9" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <FieldError message={errors.password} />
          </div>
          <div>
            <Label htmlFor="confirm">Confirm password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500" />
              <Input id="confirm" type="password" className="pl-9" placeholder="Repeat password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </div>
            <FieldError message={errors.confirm} />
          </div>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
            Create account
          </Button>
        </form>

        <p className="text-center text-sm text-ink-500 mt-6">
          Already have an account? <Link to="/login" className="text-violet-300 hover:underline">Sign in</Link>
        </p>
      </Card>
    </div>
  );
}
