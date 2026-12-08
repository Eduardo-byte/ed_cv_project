import { useState, useTransition } from 'react';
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
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import { requestLogin, requestMagicLink } from '../../services/auth.js';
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
import { PORTFOLIO_ROUTES } from '@/types/portfolio.type';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setStatus('');
    setEmailError('');

    startTransition(async () => {
      try {
        await requestLogin(email.trim(), password.trim());
        toast.success('Welcome back! Opening your dashboard.');
        setStatus('Signed in! Redirecting you to the dashboard...');
        setTimeout(() => navigate(PORTFOLIO_ROUTES.DASHBOARD), 450);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'We could not sign you in. Please try again.';
        toast.error(errorMessage);
        setError(errorMessage);
      }
    });
  }

  function handleMagicLink() {
    setError('');
    setStatus('');
    setEmailError('');

    if (!email.trim()) {
      const message = 'Enter your email address first so we know where to send the login link.';
      toast.error(message);
      setEmailError(message);
      setError(message);
      return;
    }

    startTransition(async () => {
      try {
        await requestMagicLink(email.trim());
        const successMessage = 'Login link sent! Check your inbox to continue.';
        toast.success(successMessage);
        setStatus(successMessage);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'We could not send your login link right now.';
        toast.error(errorMessage);
        setError(errorMessage);
      }
    });
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to manage your portfolio, projects, and workspace settings."
    >
      <Card className="relative w-full">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
        />

        <CardHeader className="pb-4">
          <CardTitle>Sign in to your account</CardTitle>
          <CardDescription>
            Use your email and password, or request a passwordless link.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5 pt-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="login-email">Email Address</Label>
              <div className="relative">
                <Mail
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  id="login-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (emailError) setEmailError('');
                  }}
                  placeholder="you@example.com"
                  disabled={isPending}
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={emailError ? 'login-email-error' : undefined}
                  className={`pl-10 ${emailError ? 'border-rose-500 focus-visible:border-rose-400 focus-visible:ring-rose-400/30' : ''}`}
                  required
                />
              </div>
              {emailError && (
                <p id="login-email-error" className="text-xs font-medium text-rose-400">
                  {emailError}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="login-password">Password</Label>
                <Link
                  to="/auth/request-password-reset"
                  className="text-xs font-medium text-cyan-400 transition-colors hover:text-cyan-300 hover:underline underline-offset-4"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  disabled={isPending}
                  autoComplete="current-password"
                  className="pl-10 pr-11"
                  required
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

            <Button type="submit" disabled={isPending} className="w-full gap-2">
              {isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </>
              )}
            </Button>
          </form>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-white/10" />
            <span className="mx-3 shrink-0 text-xs font-medium text-slate-400">
              or sign in without a password
            </span>
            <div className="flex-grow border-t border-white/10" />
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={handleMagicLink}
            disabled={isPending}
            className="w-full gap-2"
          >
            <Sparkles size={15} className="text-cyan-400" aria-hidden="true" />
            <span>{isPending ? 'Sending link...' : 'Email Me a Login Link'}</span>
          </Button>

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
            New here?{' '}
            <Link
              to="/auth/register"
              className="font-semibold text-cyan-400 transition-colors hover:text-cyan-300 hover:underline underline-offset-4"
            >
              Create an account
            </Link>
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  );
}
