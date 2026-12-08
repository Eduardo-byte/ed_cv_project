import { Activity, CheckCircle2, Clock, FolderGit2, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ProjectStats } from '@/types/project.type';

interface AnalyticsMetricsProps {
  stats: ProjectStats | null;
  isLoading?: boolean;
}

export function AnalyticsMetrics({ stats, isLoading = false }: AnalyticsMetricsProps) {
  const formatCount = (value: number | undefined): string => {
    if (isLoading && !stats) return '—';
    return String(value ?? 0);
  };

  const metrics = [
    {
      title: 'Total Projects',
      value: formatCount(stats?.total),
      description: stats
        ? `${stats.company} company · ${stats.personal} personal · ${stats.freelance} freelance`
        : 'Synced from Supabase catalog',
      icon: FolderGit2,
      tag: 'Catalog',
      badgeVariant: 'cyan' as const,
      iconBox: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-300',
      topBar: 'from-cyan-400 to-indigo-500',
    },
    {
      title: 'Completed',
      value: formatCount(stats?.completed),
      description: stats
        ? `${stats.planned} planned · ${stats.archived} archived`
        : 'Delivered production projects',
      icon: CheckCircle2,
      tag: 'Shipped',
      badgeVariant: 'success' as const,
      iconBox: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
      topBar: 'from-emerald-400 to-teal-500',
    },
    {
      title: 'In Progress',
      value: formatCount(stats?.inProgress),
      description: 'Active engineering builds',
      icon: Clock,
      tag: 'Active',
      badgeVariant: 'warning' as const,
      iconBox: 'border-amber-400/35 bg-amber-500/15 text-amber-300',
      topBar: 'from-amber-400 to-orange-500',
    },
    {
      title: 'Featured',
      value: formatCount(stats?.featured),
      description: 'Highlighted on public showcase',
      icon: Star,
      tag: 'Spotlight',
      badgeVariant: 'inverted' as const,
      iconBox: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-300',
      topBar: 'from-indigo-400 to-violet-500',
    },
  ];

  return (
    <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card
            key={metric.title}
            className="transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20"
          >
            <div aria-hidden="true" className={`h-1 w-full bg-gradient-to-r ${metric.topBar}`} />
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border ${metric.iconBox}`}
                >
                  <Icon size={17} aria-hidden="true" />
                </div>
                <div>
                  <CardTitle className="text-sm">{metric.title}</CardTitle>
                  <CardDescription className="text-xs">Live database stat</CardDescription>
                </div>
              </div>
              <Badge variant={metric.badgeVariant}>{metric.tag}</Badge>
            </CardHeader>

            <CardContent className="pt-4">
              <p className="font-display text-3xl font-bold leading-none text-white">
                {metric.value}
              </p>
              <p className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-400">
                <Activity size={13} className="shrink-0 text-cyan-400" aria-hidden="true" />
                <span className="truncate">{metric.description}</span>
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
