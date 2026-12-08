import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  FolderKanban,
  Settings,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { toast } from 'sonner';
import { AnalyticsMetrics } from '@/components/dashboard/AnalyticsMetrics';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PORTFOLIO_ROUTES } from '@/types/portfolio.type';
import type { ProjectStats } from '@/types/project.type';
import type { User } from '@/types/user.type';
import { getProjectStats } from '../../services/projects.service';

interface DashboardProps {
  currentUser: User | null;
}

export function Dashboard({ currentUser }: DashboardProps) {
  const [stats, setStats] = useState<ProjectStats | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    getProjectStats()
      .then((data) => {
        if (!isCancelled) setStats(data);
      })
      .catch((err) => {
        if (isCancelled) return;
        const message =
          err instanceof Error ? err.message : 'We could not load live project stats.';
        toast.error(message);
      })
      .finally(() => {
        if (!isCancelled) setIsLoadingStats(false);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const fullName =
    `${currentUser?.name ?? ''} ${currentUser?.lastName ?? ''}`.trim() ||
    currentUser?.email?.split('@')[0] ||
    'Admin';

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-indigo-950/80 via-[#0F172A]/95 to-cyan-950/60 p-6 shadow-2xl sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success" className="gap-1.5">
                <ShieldCheck size={12} aria-hidden="true" />
                <span>Authenticated Session</span>
              </Badge>
              <Badge variant="cyan" className="gap-1.5 uppercase">
                <Terminal size={12} aria-hidden="true" />
                <span>Role: {currentUser?.role ?? 'user'}</span>
              </Badge>
            </div>

            <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome back, <span className="studio-gradient-text">{fullName}</span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-slate-300">
              Monitor live portfolio stats, publish or feature case studies, and manage your
              workspace settings from one place.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="sm" className="gap-2">
              <Link to={PORTFOLIO_ROUTES.DASHBOARD_PROJECTS}>
                <FolderKanban size={14} aria-hidden="true" />
                <span>Manage Projects</span>
              </Link>
            </Button>

            <Button asChild variant="outline" size="sm" className="gap-2">
              <Link to={PORTFOLIO_ROUTES.HOME}>
                <span>View Public Portfolio</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </Button>

            <Button asChild variant="outline" size="sm" className="gap-2">
              <Link to={PORTFOLIO_ROUTES.DASHBOARD_SETTINGS}>
                <Settings size={14} aria-hidden="true" />
                <span>Workspace Settings</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Live Portfolio Metrics */}
      <section aria-labelledby="dashboard-metrics-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="dashboard-metrics-heading"
            className="font-display text-lg font-bold tracking-tight text-white"
          >
            Portfolio Metrics
          </h2>
          <Badge variant="default">Live Supabase Data</Badge>
        </div>
        <AnalyticsMetrics stats={stats} isLoading={isLoadingStats} />
      </section>

      {/* Workspace Status Card */}
      <Card>
        <CardHeader className="flex-row items-center justify-between gap-4 space-y-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
              <Sparkles size={18} aria-hidden="true" />
            </div>
            <div>
              <CardTitle>Portfolio Operations Ready</CardTitle>
              <CardDescription>
                Your public CV site, Projects catalog, and NestJS API microservice are live.
              </CardDescription>
            </div>
          </div>
          <Badge variant="success">Online</Badge>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-5 text-sm text-slate-300">
          <p className="max-w-2xl">
            Add new portfolio projects, toggle featured spotlights, or update project timelines
            directly inside the Projects Manager. Changes reflect on the public showcase
            immediately.
          </p>
          <Button asChild variant="outline" size="sm" className="gap-1.5">
            <Link to={PORTFOLIO_ROUTES.DASHBOARD_PROJECTS}>
              <span>Open Projects Manager</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
