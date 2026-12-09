import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Code2,
  Download,
  ExternalLink,
  FolderKanban,
  Github,
  Globe,
  Lock,
  RefreshCw,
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
import { PORTFOLIO_ROUTES } from '@/types/portfolio.type';
import {
  PROJECT_TYPE_LABELS,
  type Project,
  type ProjectStats,
  type ProjectType,
} from '@/types/project.type';

interface FeaturedProjectsSectionProps {
  projects: Project[];
  stats: ProjectStats | null;
  isLoading: boolean;
  errorMessage: string | null;
  onRetry: () => void;
  onInspectProject?: (project: Project) => void;
}

const MAX_PREVIEW_METRICS = 2;
const MAX_PREVIEW_TECHNOLOGIES = 4;
const SKELETON_CARD_IDS = ['skeleton-1', 'skeleton-2', 'skeleton-3'] as const;

const TYPE_CARD_STYLES: Record<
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

export function FeaturedProjectsSection({
  projects,
  stats,
  isLoading,
  errorMessage,
  onRetry,
  onInspectProject,
}: FeaturedProjectsSectionProps) {
  const viewAllLabel =
    stats && stats.total > 0 ? `View all ${stats.total} projects` : 'View all projects';

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="relative border-b border-white/10 px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan">Featured Work</Badge>
              {stats && stats.total > 0 && (
                <Badge variant="default" className="font-mono text-[11px]">
                  {stats.total} Live Systems &middot; {stats.completed} Completed
                </Badge>
              )}
            </div>

            <h2
              id="featured-projects-heading"
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Selected Flagship Systems
            </h2>

            <p className="max-w-2xl text-sm text-slate-400 sm:text-base">
              Real production systems shipped across AI agents, multi-tenant fleet routing,
              personal finance, and full-stack SaaS architecture.
            </p>
          </div>

          <Button asChild variant="outline" className="w-fit shrink-0 gap-2">
            <Link to={PORTFOLIO_ROUTES.PROJECTS}>
              <span>{viewAllLabel}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {isLoading && (
          <div
            aria-busy="true"
            aria-label="Loading featured projects"
            className="grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {SKELETON_CARD_IDS.map((skeletonId) => (
              <div
                key={skeletonId}
                className="flex h-[360px] animate-pulse flex-col justify-between rounded-2xl border border-white/10 bg-[#0F172A]/75 p-6"
              >
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <div className="h-5 w-20 rounded-full bg-white/10" />
                    <div className="h-5 w-16 rounded-full bg-white/10" />
                  </div>
                  <div className="h-6 w-4/5 rounded-lg bg-white/10" />
                  <div className="space-y-2">
                    <div className="h-3.5 w-full rounded bg-white/8" />
                    <div className="h-3.5 w-5/6 rounded bg-white/8" />
                    <div className="h-3.5 w-2/3 rounded bg-white/8" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="h-14 rounded-xl bg-white/8" />
                  <div className="h-14 rounded-xl bg-white/8" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && errorMessage && (
          <div
            role="alert"
            className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-rose-400/25 bg-[#0F172A]/80 p-8 text-center"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-400/35 bg-rose-500/15 text-rose-300">
              <AlertCircle size={20} aria-hidden="true" />
            </div>
            <div className="max-w-md space-y-1">
              <p className="font-display text-base font-semibold text-white">{errorMessage}</p>
              <p className="text-sm text-slate-400">
                Try loading the featured showcase again or browse the full projects page.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button type="button" variant="outline" size="sm" onClick={onRetry} className="gap-1.5">
                <RefreshCw size={14} aria-hidden="true" />
                <span>Try Again</span>
              </Button>
              <Button asChild size="sm" className="gap-1.5">
                <Link to={PORTFOLIO_ROUTES.PROJECTS}>
                  <span>Open Projects Page</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        )}

        {!isLoading && !errorMessage && projects.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#0F172A]/80 p-10 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
              <FolderKanban size={20} aria-hidden="true" />
            </div>
            <p className="font-display text-base font-semibold text-white">
              Featured projects will appear here soon.
            </p>
            <Button asChild variant="outline" size="sm" className="mt-1 gap-1.5">
              <Link to={PORTFOLIO_ROUTES.PROJECTS}>
                <span>Explore Projects Catalog</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        )}

        {!isLoading && !errorMessage && projects.length > 0 && (
          <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {projects.map((project) => {
              const typeStyle = TYPE_CARD_STYLES[project.projectType] ?? TYPE_CARD_STYLES.personal;
              const TypeIcon = typeStyle.icon;
              const periodLabel = formatProjectPeriod(project.startDate, project.endDate);
              const metricEntries = Object.entries(project.metrics ?? {}).slice(
                0,
                MAX_PREVIEW_METRICS,
              );
              const visibleTechnologies = project.technologies.slice(0, MAX_PREVIEW_TECHNOLOGIES);
              const hiddenTechCount = Math.max(
                0,
                project.technologies.length - MAX_PREVIEW_TECHNOLOGIES,
              );
              const safeGithubUrl = isSafeHttpUrl(project.githubUrl) ? project.githubUrl : null;
              const isApkLiveLink = isApkDownloadUrl(project.liveUrl);
              const safeLiveUrl = isApkLiveLink
                ? resolveProjectDownloadUrl(project.liveUrl)
                : isSafeHttpUrl(project.liveUrl)
                  ? project.liveUrl
                  : null;

              return (
                <li key={project.id} className="h-full">
                  <article className="h-full">
                    <Card className="flex h-full flex-col transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/35">
                      <div
                        aria-hidden="true"
                        className={`h-1 w-full bg-gradient-to-r ${typeStyle.topBar}`}
                      />

                      <CardHeader className="space-y-3 pb-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={typeStyle.badgeVariant}>
                            <TypeIcon size={12} aria-hidden="true" />
                            <span>{PROJECT_TYPE_LABELS[project.projectType]}</span>
                          </Badge>

                          <Badge variant="warning">
                            <Star size={11} aria-hidden="true" />
                            <span>Featured</span>
                          </Badge>
                        </div>

                        <div className="space-y-1">
                          <CardTitle className="text-lg leading-snug">{project.title}</CardTitle>
                          {periodLabel && (
                            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                              <Calendar size={12} className="text-cyan-400" aria-hidden="true" />
                              <span>{periodLabel}</span>
                            </p>
                          )}
                        </div>
                      </CardHeader>

                      <CardContent className="flex-1 space-y-4 pt-4">
                        <p className="line-clamp-3 text-sm leading-relaxed text-slate-300">
                          {project.description}
                        </p>

                        {metricEntries.length > 0 && (
                          <dl className="grid grid-cols-2 gap-2">
                            {metricEntries.map(([metricKey, metricValue]) => (
                              <div
                                key={metricKey}
                                className="rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2"
                              >
                                <dt className="truncate text-[11px] font-medium text-slate-400">
                                  {formatMetricLabel(metricKey)}
                                </dt>
                                <dd className="mt-0.5 truncate font-display text-xs font-bold text-white">
                                  {String(metricValue)}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}

                        {visibleTechnologies.length > 0 && (
                          <ul
                            aria-label={`${project.title} core stack`}
                            className="flex flex-wrap gap-1.5"
                          >
                            {visibleTechnologies.map((technology) => (
                              <li key={technology}>
                                <Badge variant="default" className="text-[11px]">
                                  {technology}
                                </Badge>
                              </li>
                            ))}
                            {hiddenTechCount > 0 && (
                              <li>
                                <Badge variant="cyan" className="text-[11px]">
                                  +{hiddenTechCount} more
                                </Badge>
                              </li>
                            )}
                          </ul>
                        )}
                      </CardContent>

                      <CardFooter className="flex-wrap justify-between gap-2">
                        {safeGithubUrl || safeLiveUrl ? (
                          <div className="flex flex-wrap items-center gap-2">
                            {safeLiveUrl &&
                              (isApkLiveLink ? (
                                <Button asChild size="sm" className="gap-1.5">
                                  <a
                                    href={safeLiveUrl}
                                    download={extractDownloadFilename(safeLiveUrl)}
                                    rel="noopener noreferrer"
                                  >
                                    <Smartphone size={13} aria-hidden="true" />
                                    <span>Download App (APK)</span>
                                    <Download size={11} aria-hidden="true" />
                                  </a>
                                </Button>
                              ) : (
                                <Button asChild size="sm" className="gap-1.5">
                                  <a href={safeLiveUrl} target="_blank" rel="noopener noreferrer">
                                    <Globe size={13} aria-hidden="true" />
                                    <span>Live Demo</span>
                                    <ExternalLink size={11} aria-hidden="true" />
                                  </a>
                                </Button>
                              ))}
                            {safeGithubUrl && (
                              <Button asChild variant="outline" size="sm" className="gap-1.5">
                                <a href={safeGithubUrl} target="_blank" rel="noopener noreferrer">
                                  <Github size={13} aria-hidden="true" />
                                  <span>Source</span>
                                  <ExternalLink size={11} aria-hidden="true" />
                                </a>
                              </Button>
                            )}
                          </div>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                            <Lock size={12} className="text-indigo-400" aria-hidden="true" />
                            <span>Private enterprise case study</span>
                          </span>
                        )}

                        {onInspectProject && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            aria-label={`Case Study: ${project.title}`}
                            onClick={() => onInspectProject(project)}
                            className="gap-1.5"
                          >
                            <BookOpen size={13} aria-hidden="true" />
                            <span>Case Study</span>
                          </Button>
                        )}
                      </CardFooter>
                    </Card>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
