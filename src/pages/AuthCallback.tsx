import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import { AuthLayout } from '@/components/AuthLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PORTFOLIO_ROUTES } from '@/types/portfolio.type';

export function AuthCallback() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    let unsubscribe: (() => void) | undefined;

    async function handleAuthCallback() {
      try {
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;

        if (!session) {
          const {
            data: { subscription },
          } = supabase.auth.onAuthStateChange((event, nextSession) => {
            if (event === 'SIGNED_IN' && nextSession && isMounted) {
              subscription.unsubscribe();
              navigate(PORTFOLIO_ROUTES.DASHBOARD, { replace: true });
            }
          });
          unsubscribe = () => subscription.unsubscribe();
          return;
        }

        if (isMounted) navigate(PORTFOLIO_ROUTES.DASHBOARD, { replace: true });
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'We could not finish signing you in. Please try again.',
          );
        }
      }
    }

    handleAuthCallback();
    return () => {
      isMounted = false;
      unsubscribe?.();
    };
  }, [navigate]);

  return (
    <AuthLayout
      title="Signing you in"
      subtitle="Confirming your secure session before opening your workspace."
    >
      <Card className="relative w-full">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
        />

        <CardHeader className="pb-4">
          <CardTitle>Verifying your session</CardTitle>
          <CardDescription>This only takes a moment.</CardDescription>
        </CardHeader>

        <CardContent className="flex min-h-[180px] flex-col items-center justify-center space-y-4 text-center">
          {!error ? (
            <>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
              </div>
              <p className="text-sm text-slate-300">Connecting your account safely...</p>
            </>
          ) : (
            <>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-400/35 bg-rose-500/15 text-rose-400">
                <AlertCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <div
                role="alert"
                className="w-full rounded-xl border border-rose-400/40 bg-rose-500/10 p-3.5 text-xs text-rose-200"
              >
                {error}
              </div>
              <Button asChild variant="outline" size="sm" className="gap-2">
                <Link to={PORTFOLIO_ROUTES.LOGIN}>
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Return to Sign In</span>
                </Link>
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
