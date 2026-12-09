import {
  Archive,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Download,
  ExternalLink,
  Github,
  Globe,
  Lock,
  Smartphone,
  Star,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  extractDownloadFilename,
  formatMetricLabel,
  formatProjectPeriod,
  isApkDownloadUrl,
  isSafeHttpUrl,
  resolveProjectDownloadUrl,
} from '@/lib/utils';
import {
  PROJECT_STATUS_LABELS,
  PROJECT_TYPE_LABELS,
  type Project,
  type ProjectStatus,
  type ProjectType,
} from '@/types/project.type';

interface ProjectCardProps {
  project: Project;
  onInspect?: (project: Project) => void;
}

const TYPE_STYLES: Record<
  ProjectType,
  {
    topBar: string;
    badgeVariant: 'inverted' | 'cyan' | 'violet';
    icon: typeof Building2;
  }
> = {
  company: {
    topBar: 'from-indigo-500 to-cyan-400',
    badgeVariant: 'inverted',
    icon: Building2,
  },
  personal: {
    topBar: 'from-cyan-400 to-emerald-400',
    badgeVariant: 'cyan',
    icon: Code2,
  },
  freelance: {
    topBar: 'from-violet-500 to-amber-400',
    badgeVariant: 'violet',
    icon: Briefcase,
  },
};

const STATUS_STYLES: Record<
  ProjectStatus,
  {
    badgeVariant: 'success' | 'warning' | 'cyan' | 'default';
    icon: typeof CheckCircle2;
  }
> = {
  completed: { badgeVariant: 'success', icon: CheckCircle2 },
  in_progress: { badgeVariant: 'warning', icon: Clock },
  planned: { badgeVariant: 'cyan', icon: Calendar },
  archived: { badgeVariant: 'default', icon: Archive },
};

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const typeStyle = TYPE_STYLES[project.projectType] ?? TYPE_STYLES.personal;
  const statusStyle = STATUS_STYLES[project.status] ?? STATUS_STYLES.completed;
  const TypeIcon = typeStyle.icon;
  const StatusIcon = statusStyle.icon;

  const periodLabel = formatProjectPeriod(project.startDate, project.endDate);
  const safeGithubUrl = isSafeHttpUrl(project.githubUrl) ? project.githubUrl : null;
  const isApkLiveLink = isApkDownloadUrl(project.liveUrl);
  const safeLiveUrl = isApkLiveLink
    ? resolveProjectDownloadUrl(project.liveUrl)
    : isSafeHttpUrl(project.liveUrl)
      ? project.liveUrl
      : null;
  const safeImageUrl = isSafeHttpUrl(project.imageUrl) ? project.imageUrl : null;
  const metricEntries = Object.entries(project.metrics ?? {}).slice(0, 4);

  return (
    <article className="h-full">
      <Card className="flex h-full flex-col transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/35">
        <div aria-hidden="true" className={`h-1 w-full bg-gradient-to-r ${typeStyle.topBar}`} />

        {safeImageUrl && (
          <div className="h-44 w-full overflow-hidden border-b border-white/10 bg-slate-950">
            <img
              src={safeImageUrl}
              alt={`${project.title} preview`}
              width={640}
              height={320}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <CardHeader className="space-y-3 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={typeStyle.badgeVariant}>
              <TypeIcon size={12} aria-hidden="true" />
              <span>{PROJECT_TYPE_LABELS[project.projectType]}</span>
            </Badge>

            <Badge variant={statusStyle.badgeVariant}>
              <StatusIcon size={12} aria-hidden="true" />
              <span>{PROJECT_STATUS_LABELS[project.status]}</span>
            </Badge>

            {project.isFeatured && (
              <Badge variant="warning">
                <Star size={11} aria-hidden="true" />
                <span>Featured</span>
              </Badge>
            )}
          </div>

          <div className="space-y-1">
            <CardTitle className="text-lg sm:text-xl">{project.title}</CardTitle>
            {periodLabel && (
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <Calendar size={12} className="text-cyan-400" aria-hidden="true" />
                <span>{periodLabel}</span>
              </p>
            )}
          </div>
        </CardHeader>

        <CardContent className="flex-1 space-y-5 pt-5">
          <p className="text-sm leading-relaxed text-slate-300">{project.description}</p>

          {metricEntries.length > 0 && (
            <dl className="grid grid-cols-2 gap-2.5">
              {metricEntries.map(([metricKey, metricValue]) => (
                <div
                  key={metricKey}
                  className="rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2.5"
                >
                  <dt className="truncate text-[11px] font-medium text-slate-400">
                    {formatMetricLabel(metricKey)}
                  </dt>
                  <dd className="mt-0.5 truncate font-display text-sm font-bold text-white">
                    {String(metricValue)}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {project.technologies.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-400">Tech Stack</p>
              <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => (
                  <li key={technology}>
                    <Badge variant="default" className="text-[11px]">
                      {technology}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.features.length > 0 && (
            <details className="group rounded-xl border border-white/10 bg-slate-950/60">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl">
                <span>Key Highlights ({project.features.length})</span>
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className="shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <ul className="space-y-1.5 border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-slate-300">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </CardContent>

        <CardFooter className="flex-wrap justify-between gap-2.5">
          {safeGithubUrl || safeLiveUrl ? (
            <div className="flex flex-wrap items-center gap-2.5">
              {safeLiveUrl &&
                (isApkLiveLink ? (
                  <Button asChild size="sm" className="gap-1.5">
                    <a
                      href={safeLiveUrl}
                      download={extractDownloadFilename(safeLiveUrl)}
                      rel="noopener noreferrer"
                    >
                      <Smartphone size={14} aria-hidden="true" />
                      <span>Download App (APK)</span>
                      <Download size={12} aria-hidden="true" />
                    </a>
                  </Button>
                ) : (
                  <Button asChild size="sm" className="gap-1.5">
                    <a href={safeLiveUrl} target="_blank" rel="noopener noreferrer">
                      <Globe size={14} aria-hidden="true" />
                      <span>Live Demo</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </Button>
                ))}

              {safeGithubUrl && (
                <Button asChild variant="outline" size="sm" className="gap-1.5">
                  <a href={safeGithubUrl} target="_blank" rel="noopener noreferrer">
                    <Github size={14} aria-hidden="true" />
                    <span>Source Code</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </Button>
              )}
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <Lock size={13} className="text-indigo-400" aria-hidden="true" />
              <span>Private enterprise case study</span>
            </span>
          )}

          {onInspect && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-label={`Case Study: ${project.title}`}
              onClick={() => onInspect(project)}
              className="gap-1.5"
            >
              <BookOpen size={14} aria-hidden="true" />
              <span>Case Study</span>
            </Button>
          )}
        </CardFooter>
      </Card>
    </article>
  );
}
