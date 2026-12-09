import { useEffect, useRef, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Lightbulb,
  Lock,
  MessageSquare,
  Smartphone,
  Star,
  X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  extractDownloadFilename,
  formatMetricLabel,
  formatProjectPeriod,
  isApkDownloadUrl,
  isSafeHttpUrl,
  resolveProjectDownloadUrl,
} from '@/lib/utils';
import { getCaseStudyDetails } from '@/types/caseStudy.type';
import { PORTFOLIO_ROUTES } from '@/types/portfolio.type';
import {
  PROJECT_STATUS_LABELS,
  PROJECT_TYPE_LABELS,
  type Project,
  type ProjectType,
} from '@/types/project.type';

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

const TYPE_ACCENTS: Record<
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

function isPointerOutsideElement(
  event: PointerEvent<HTMLDialogElement>,
  element: HTMLDialogElement,
): boolean {
  const bounds = element.getBoundingClientRect();
  return (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  );
}

export function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      return;
    }

    if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleNativeClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = '';
    }
    onClose();
  };

  // Light-dismiss fallback for browsers without native dialog closedby="any" (e.g. Safari)
  const handlePointerDown = (event: PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    pressedOutsideRef.current = isPointerOutsideElement(event, dialog);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pressedOutsideRef.current && isPointerOutsideElement(event, dialog)) {
      dialog.close();
    }
    pressedOutsideRef.current = false;
  };

  const typeStyle = project ? (TYPE_ACCENTS[project.projectType] ?? TYPE_ACCENTS.personal) : TYPE_ACCENTS.personal;
  const TypeIcon = typeStyle.icon;
  const caseStudy = project ? getCaseStudyDetails(project.title) : null;
  const periodLabel = project ? formatProjectPeriod(project.startDate, project.endDate) : null;
  const metricEntries = project ? Object.entries(project.metrics ?? {}) : [];
  const safeGithubUrl = project && isSafeHttpUrl(project.githubUrl) ? project.githubUrl : null;
  const isApkLiveLink = project ? isApkDownloadUrl(project.liveUrl) : false;
  const safeLiveUrl = project
    ? isApkLiveLink
      ? resolveProjectDownloadUrl(project.liveUrl)
      : isSafeHttpUrl(project.liveUrl)
        ? project.liveUrl
        : null
    : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-study-dialog-title"
      onClose={handleNativeClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-2xl flex-col overflow-hidden border-l border-white/15 bg-[#0B1120] p-0 text-slate-100 shadow-2xl open:flex"
    >
      {project && (
        <>
          <div
            aria-hidden="true"
            className={`h-1.5 w-full shrink-0 bg-gradient-to-r ${typeStyle.topBar}`}
          />

          {/* Sticky Drawer Header */}
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 bg-[#0F172A]/90 px-5 py-5 sm:px-7">
            <div className="min-w-0 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={typeStyle.badgeVariant}>
                  <TypeIcon size={12} aria-hidden="true" />
                  <span>{PROJECT_TYPE_LABELS[project.projectType]}</span>
                </Badge>
                <Badge variant="success">{PROJECT_STATUS_LABELS[project.status]}</Badge>
                {project.isFeatured && (
                  <Badge variant="warning">
                    <Star size={11} aria-hidden="true" />
                    <span>Featured</span>
                  </Badge>
                )}
              </div>

              <h1
                id="case-study-dialog-title"
                className="font-display text-xl font-bold leading-snug text-white sm:text-2xl"
              >
                {project.title}
              </h1>

              {periodLabel && (
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <Calendar size={12} className="text-cyan-400" aria-hidden="true" />
                  <span>{periodLabel}</span>
                </p>
              )}
            </div>

            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close case study"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
            {/* Overview & Quantified Metrics */}
            <section aria-labelledby="case-study-overview-heading" className="space-y-4">
              <h2
                id="case-study-overview-heading"
                className="font-display text-xs font-bold tracking-wider text-cyan-300 uppercase"
              >
                System Overview
              </h2>
              <p className="text-sm leading-relaxed text-slate-200">{project.description}</p>

              {metricEntries.length > 0 && (
                <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {metricEntries.map(([metricKey, metricValue]) => (
                    <div
                      key={metricKey}
                      className="rounded-xl border border-white/10 bg-slate-950/75 px-3.5 py-3"
                    >
                      <dt className="truncate text-[11px] font-medium text-slate-400">
                        {formatMetricLabel(metricKey)}
                      </dt>
                      <dd className="mt-0.5 truncate font-display text-sm font-bold text-cyan-300">
                        {String(metricValue)}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>

            {/* Enriched Problem, Architecture Pipeline & Key Decisions */}
            {caseStudy && (
              <>
                <section aria-labelledby="case-study-problem-heading" className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <Lightbulb size={15} className="text-amber-300" aria-hidden="true" />
                    <h2
                      id="case-study-problem-heading"
                      className="font-display text-xs font-bold tracking-wider text-cyan-300 uppercase"
                    >
                      Problem &amp; Business Context
                    </h2>
                  </div>
                  <div className="rounded-2xl border border-white/10 border-l-4 border-l-indigo-500 bg-slate-950/65 p-4 text-sm leading-relaxed text-slate-300">
                    {caseStudy.problemStatement}
                  </div>
                </section>

                <section aria-labelledby="case-study-architecture-heading" className="space-y-3.5">
                  <div className="flex items-center gap-2">
                    <Cpu size={15} className="text-cyan-300" aria-hidden="true" />
                    <h2
                      id="case-study-architecture-heading"
                      className="font-display text-xs font-bold tracking-wider text-cyan-300 uppercase"
                    >
                      Architecture Flow
                    </h2>
                  </div>

                  <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {caseStudy.architectureFlow.map((stage, idx) => (
                      <li
                        key={stage.layer}
                        className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/75 p-4"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-300">
                              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-indigo-500/20 text-indigo-200">
                                {idx + 1}
                              </span>
                              <span>{stage.layer}</span>
                            </span>
                            {idx < caseStudy.architectureFlow.length - 1 && (
                              <ArrowRight
                                size={13}
                                className="text-slate-500"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <p className="font-display text-sm font-bold text-white">
                            {stage.component}
                          </p>
                          <p className="text-xs leading-relaxed text-slate-400">{stage.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>

                <section aria-labelledby="case-study-decisions-heading" className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Layers size={15} className="text-emerald-300" aria-hidden="true" />
                    <h2
                      id="case-study-decisions-heading"
                      className="font-display text-xs font-bold tracking-wider text-cyan-300 uppercase"
                    >
                      Key Engineering Decisions
                    </h2>
                  </div>
                  <ul className="space-y-2.5 rounded-2xl border border-white/10 bg-slate-950/65 p-4 text-sm leading-relaxed text-slate-300">
                    {caseStudy.engineeringDecisions.map((decision) => (
                      <li key={decision} className="flex items-start gap-2.5">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </>
            )}

            {/* Complete Capabilities List */}
            {project.features.length > 0 && (
              <section aria-labelledby="case-study-capabilities-heading" className="space-y-3">
                <h2
                  id="case-study-capabilities-heading"
                  className="font-display text-xs font-bold tracking-wider text-cyan-300 uppercase"
                >
                  Key Capabilities ({project.features.length})
                </h2>
                <ul className="space-y-2 text-sm leading-relaxed text-slate-300">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Full Technology Stack */}
            {project.technologies.length > 0 && (
              <section aria-labelledby="case-study-stack-heading" className="space-y-3">
                <h2
                  id="case-study-stack-heading"
                  className="font-display text-xs font-bold tracking-wider text-cyan-300 uppercase"
                >
                  Technology Stack
                </h2>
                <ul className="flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => (
                    <li key={technology}>
                      <Badge variant="default" className="text-xs">
                        {technology}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Sticky Drawer Footer */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0F172A]/95 px-5 py-4 sm:px-7">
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
                <span>Private enterprise system (NDA-safe case study)</span>
              </span>
            )}

            <Button asChild variant="outline" size="sm" className="gap-1.5">
              <Link to={`${PORTFOLIO_ROUTES.HOME}#contact`} onClick={onClose}>
                <MessageSquare size={14} aria-hidden="true" />
                <span>Discuss a similar build</span>
              </Link>
            </Button>
          </div>
        </>
      )}
    </dialog>
  );
}
