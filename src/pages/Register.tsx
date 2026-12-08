import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User as UserIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { handleRegisterUser } from '../../services/auth.js';
import { AuthLayout } from '@/components/AuthLayout';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RegisterError } from '@/types/auth.type';
import { PORTFOLIO_ROUTES } from '@/types/portfolio.type';

type FormValues = {
  name: string;
  email: string;
  password: string;
};

const INITIAL_FORM_VALUES: FormValues = {
  name: '',
  email: '',
  password: '',
};

export function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormValues>(INITIAL_FORM_VALUES);
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (formData.get('website')) {
      return;
    }

    setError('');
    setStatus('');
    setIsLoading(true);

    try {
      await handleRegisterUser(form);

      const message = 'Account created! Check your inbox to confirm your email.';
      toast.success(message);
      setStatus(message);
      setForm(INITIAL_FORM_VALUES);

      setTimeout(() => {
        navigate(PORTFOLIO_ROUTES.LOGIN, { replace: true });
      }, 1500);
    } catch (err) {
      const errorMessage =
        err instanceof RegisterError
          ? err.message
          : 'We could not create your account right now. Please try again.';
      toast.error(errorMessage);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Set up your workspace credentials to access the admin dashboard."
    >
      <Card className="relative w-full">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
        />

        <CardHeader className="pb-4">
          <CardTitle>Get started</CardTitle>
          <CardDescription>
            Fill in your details below and confirm your email address.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5 pt-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="website"
              className="sr-only"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="space-y-2">
              <Label htmlFor="register-name">Full Name</Label>
              <div className="relative">
                <UserIcon
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  id="register-name"
                  name="name"
                  type="text"
                  placeholder="Alex Rivera"
                  value={form.name}
                  onChange={handleChange}
                  disabled={isLoading}
                  autoComplete="name"
                  className="pl-10"
                  required
                  minLength={2}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-email">Email Address</Label>
              <div className="relative">
                <Mail
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  id="register-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  disabled={isLoading}
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-password">Password</Label>
              <div className="relative">
                <Lock
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  id="register-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  disabled={isLoading}
                  autoComplete="new-password"
                  className="pl-10 pr-11"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff size={16} aria-hidden="true" />
                  ) : (
                    <Eye size={16} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <Button type="submit" disabled={isLoading} aria-busy={isLoading} className="w-full gap-2">
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </>
              )}
            </Button>
          </form>

          {status && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3.5 text-xs text-emerald-200"
            >
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span className="leading-relaxed">{status}</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/10 p-3.5 text-xs text-rose-200"
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0 text-rose-400" aria-hidden="true" />
              <span className="leading-relaxed">{error}</span>
            </div>
          )}
        </CardContent>

        <CardFooter className="justify-center">
          <p className="text-xs text-slate-400">
            Already have an account?{' '}
            <Link
              to={PORTFOLIO_ROUTES.LOGIN}
              className="font-semibold text-cyan-400 transition-colors hover:text-cyan-300 hover:underline underline-offset-4"
            >
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  );
}
