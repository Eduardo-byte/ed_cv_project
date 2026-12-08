import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { handleRequestResetPassword } from '../../services/auth.js';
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
  email: string;
};

const INITIAL_FORM_VALUES: FormValues = {
  email: '',
};

export function RequestPasswordReset() {
  const [form, setForm] = useState<FormValues>(INITIAL_FORM_VALUES);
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
      await handleRequestResetPassword(form.email);

      const message = 'Reset link sent! Check your inbox for instructions.';
      toast.success(message);
      setStatus(message);
      setForm(INITIAL_FORM_VALUES);
    } catch (err) {
      const errorMessage =
        err instanceof RegisterError
          ? err.message
          : 'We could not send a reset email right now. Please try again.';
      toast.error(errorMessage);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your email address and we will send you a secure recovery link."
    >
      <Card className="relative w-full">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
        />

        <CardHeader className="pb-4">
          <CardTitle>Forgot your password?</CardTitle>
          <CardDescription>
            We will email you a one-time link to set a new password.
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
              <Label htmlFor="reset-request-email">Email Address</Label>
              <div className="relative">
                <Mail
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  id="reset-request-email"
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

            <Button type="submit" disabled={isLoading} aria-busy={isLoading} className="w-full gap-2">
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  <span>Sending link...</span>
                </>
              ) : (
                <>
                  <span>Send Reset Link</span>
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
          <Link
            to={PORTFOLIO_ROUTES.LOGIN}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 transition-colors hover:text-cyan-300 hover:underline underline-offset-4"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to Sign In</span>
          </Link>
        </CardFooter>
      </Card>
    </AuthLayout>
  );
}
