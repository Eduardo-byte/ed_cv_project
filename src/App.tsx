import { useEffect, useLayoutEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Login } from './pages/Login.js';
import { Register } from './pages/Register.js';
import { AuthCallback } from './pages/AuthCallback.js';
import { Dashboard } from './pages/Dashboard.js';
import { Toaster } from './components/ui/sonner.js';
import './App.css';
import { ResetPassword } from './pages/ResetPassword.js';
import { RequestPasswordReset } from './pages/RequestPasswordReset.js';
import { DashboardLayout } from './components/DashboardLayout.js';
import { Settings } from './pages/Settings.js';
import { Home } from './pages/Home.js';
import { Projects } from './pages/Projects.js';
import { CVPreview } from './pages/CVPreview.js';
import { DashboardProjects } from './pages/DashboardProjects.js';
import { DashboardMessages } from './pages/DashboardMessages.js';
import { supabase } from './lib/supabaseClient.js';
import { getMe } from '../services/users.service.js';
import type { Session } from '@supabase/supabase-js';
import type { User } from './types/user.type.js';

async function buildCurrentUser(session: Session | null): Promise<User | null> {
  if (!session?.user) {
    return null;
  }

  // The role must come from the backend (users table): user_metadata is
  // editable by the client itself, so it can never drive role-based UI.
  let role = 'user';
  let firstName = String(session.user.user_metadata.first_name ?? '').trim();
  let lastName = String(session.user.user_metadata.last_name ?? '').trim();
  try {
    const me = await getMe();
    role = me.role ?? role;
    if (me.name && me.name !== 'NA') firstName = me.name;
    if (me.lastName && me.lastName !== 'NA') lastName = me.lastName;
  } catch {
    // Least privilege when the profile can't be confirmed.
  }

  return {
    id: session.user.id,
    name: firstName,
    lastName,
    email: session.user.email ?? '',
    role,
  };
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const resolveUser = async (session: Session | null) => {
      setSession(session);
      const user = await buildCurrentUser(session);
      if (!cancelled) setCurrentUser(user);
    };

    supabase.auth
      .getSession()
      .then(({ data: { session } }) => resolveUser(session))
      .catch((error) => {
        const errorMessage = error instanceof Error ? error.message : 'Failed to get session.';
        toast.error(errorMessage);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      resolveUser(session);
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);

  // Also hold while a session exists but the authoritative role is still being resolved.
  if (loading || (session && !currentUser)) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center gap-3 bg-[#070B14] text-slate-100">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
          <Loader2 size={22} className="animate-spin" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-semibold tracking-tight text-slate-300">
          Preparing your workspace...
        </p>
      </div>
    );
  }

  return (
    <>
      <ScrollToTop />
      <Toaster />
      <Routes>
        <Route
          path="/dashboard"
          element={
            session ? (
              <DashboardLayout currentUser={currentUser} />
            ) : (
              <Navigate to="/auth/login" />
            )
          }
        >
          <Route index element={<Dashboard currentUser={currentUser} />} />
          <Route path="projects" element={<DashboardProjects currentUser={currentUser} />} />
          <Route path="messages" element={<DashboardMessages currentUser={currentUser} />} />
          <Route path="settings" element={<Settings currentUser={currentUser} />} />
        </Route>

        <Route path="/" element={<Home isAuthenticated={Boolean(session)} />} />
        <Route path="/projects" element={<Projects isAuthenticated={Boolean(session)} />} />
        <Route path="/cv" element={<CVPreview isAuthenticated={Boolean(session)} />} />

        <Route path="/auth/login" element={session ? <Navigate to="/dashboard" /> : <Login />} />
        <Route
          path="/auth/register"
          element={session ? <Navigate to="/dashboard" /> : <Register />}
        />
        <Route path="/auth/reset-password" element={<ResetPassword />} />
        <Route
          path="/auth/request-password-reset"
          element={session ? <Navigate to="/dashboard" /> : <RequestPasswordReset />}
        />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;