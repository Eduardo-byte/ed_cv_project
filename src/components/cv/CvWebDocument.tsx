import {
  Briefcase,
  Download,
  ExternalLink,
  FolderGit2,
  Globe,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Phone,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  extractDownloadFilename,
  isSafeHttpUrl,
  resolveProjectDownloadUrl,
} from '@/lib/utils';
import {
  CV_EXPERIENCE_ENTRIES,
  CV_FLAGSHIP_PROJECTS,
  CV_KPI_HIGHLIGHTS,
} from '@/types/cv.type';
import { PROFILE_INFO, SOCIAL_PROFILES } from '@/types/portfolio.type';
import { CvSidebar } from './CvSidebar';

export function CvWebDocument() {
  const safeGithubUrl = isSafeHttpUrl(SOCIAL_PROFILES.github) ? SOCIAL_PROFILES.github : null;
  const safeLinkedInUrl = isSafeHttpUrl(SOCIAL_PROFILES.linkedin) ? SOCIAL_PROFILES.linkedin : null;
  const safeUpworkUrl = isSafeHttpUrl(SOCIAL_PROFILES.upwork) ? SOCIAL_PROFILES.upwork : null;
  const safePortfolioUrl = isSafeHttpUrl(SOCIAL_PROFILES.portfolio)
    ? SOCIAL_PROFILES.portfolio
    : null;

  return (
    <article
      aria-label="Eduardo Brito Executive CV"
      className="overflow-hidden rounded-3xl border border-white/15 bg-[#0F172A]/85 shadow-[0_32px_80px_-24px_rgba(2,6,23,0.95)] backdrop-blur-xl print:rounded-none print:border-0 print:bg-white print:text-slate-900 print:shadow-none"
    >
      {/* Signature Gradient Top Accent */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
      />

      {/* Executive Identity Header */}
      <div className="border-b border-white/10 bg-slate-950/70 p-6 sm:p-8 md:p-10 print:border-slate-200 print:bg-slate-900 print:text-white">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:text-left">
          <div className="shrink-0">
            <div className="rounded-full bg-gradient-to-br from-indigo-500 via-cyan-400 to-emerald-400 p-1 shadow-[0_14px_34px_-12px_rgba(6,182,212,0.55)]">
              <div className="h-24 w-24 overflow-hidden rounded-full bg-slate-900 sm:h-28 sm:w-28">
                <img
                  src={PROFILE_INFO.photoUrl}
                  alt={PROFILE_INFO.fullName}
                  width={112}
                  height={112}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <Badge variant="success" className="gap-1.5 px-3 py-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>Available for Remote &amp; Contract</span>
              </Badge>
              <Badge variant="cyan" className="gap-1.5 px-3 py-0.5">
                <Sparkles size={12} aria-hidden="true" />
                <span>Full-Stack TypeScript · Microservices · AI</span>
              </Badge>
            </div>

            <div>
              <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {PROFILE_INFO.fullName}
              </p>
              <p className="mt-1 text-sm font-medium text-cyan-300 sm:text-base">
                {PROFILE_INFO.roleTitle} &middot; React 19, NestJS 11, PostgreSQL RLS &amp; AI
                Systems
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-300 md:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-cyan-400" aria-hidden="true" />
                <span>{PROFILE_INFO.location}</span>
              </span>
              <a
                href={SOCIAL_PROFILES.emailHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Mail size={13} className="text-cyan-400" aria-hidden="true" />
                <span>{PROFILE_INFO.email}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone size={13} className="text-cyan-400" aria-hidden="true" />
                <span>{PROFILE_INFO.phone}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 md:justify-start">
              {safePortfolioUrl && (
                <a
                  href={safePortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Globe size={13} aria-hidden="true" />
                  <span>Portfolio</span>
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              )}
              {safeGithubUrl && (
                <a
                  href={safeGithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <FolderGit2 size={13} aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              )}
              {safeLinkedInUrl && (
                <a
                  href={safeLinkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Linkedin size={13} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              )}
              {safeUpworkUrl && (
                <a
                  href={safeUpworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Briefcase size={13} aria-hidden="true" />
                  <span>Upwork</span>
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* 4-Tile KPI Strip */}
        <ul className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
          {CV_KPI_HIGHLIGHTS.map((highlight) => (
            <li
              key={highlight.label}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left"
            >
              <p className="font-display text-lg font-bold text-cyan-300">{highlight.metric}</p>
              <p className="mt-0.5 text-xs text-slate-400">{highlight.label}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Two-Column Executive CV Body */}
      <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:p-10 lg:grid-cols-12">
        <CvSidebar />

        <div className="space-y-8 lg:col-span-8">
          {/* Executive Profile */}
          <section aria-labelledby="cv-profile-heading" className="space-y-3">
            <h2
              id="cv-profile-heading"
              className="font-display text-sm font-bold tracking-wider text-cyan-300 uppercase print:text-indigo-700"
            >
              Executive Profile
            </h2>
            <div className="rounded-2xl border border-white/10 border-l-4 border-l-indigo-500 bg-slate-950/60 p-5 text-sm leading-relaxed text-slate-200 print:border-slate-200 print:bg-slate-50 print:text-slate-800">
              {PROFILE_INFO.tagline}
            </div>
          </section>

          {/* Employment History */}
          <section aria-labelledby="cv-experience-heading" className="space-y-4">
            <div className="flex items-center gap-2.5">
              <Briefcase size={16} className="text-cyan-400 print:text-indigo-700" aria-hidden="true" />
              <h2
                id="cv-experience-heading"
                className="font-display text-sm font-bold tracking-wider text-cyan-300 uppercase print:text-indigo-700"
              >
                Employment History
              </h2>
            </div>

            <ol className="relative space-y-6 border-l border-indigo-500/35 pl-6 print:border-slate-300">
              {CV_EXPERIENCE_ENTRIES.map((entry) => (
                <li key={entry.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[30px] top-1.5 h-3 w-3 rounded-full border-2 border-[#0F172A] bg-cyan-400 print:border-white print:bg-indigo-600"
                  />
                  <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 print:border-slate-200 print:bg-white">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold text-white print:text-slate-900">
                          {entry.role}
                        </h3>
                        <p className="text-xs font-semibold text-indigo-300 print:text-indigo-700">
                          {entry.company} &middot;{' '}
                          <span className="font-normal text-slate-400 print:text-slate-600">
                            {entry.location}
                          </span>
                        </p>
                      </div>
                      <Badge variant="default" className="font-mono text-[11px]">
                        {entry.period}
                      </Badge>
                    </div>

                    <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-slate-300 print:text-slate-700">
                      {entry.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400 print:bg-indigo-600"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Selected Flagship Projects */}
          <section aria-labelledby="cv-projects-heading" className="space-y-4">
            <h2
              id="cv-projects-heading"
              className="font-display text-sm font-bold tracking-wider text-cyan-300 uppercase print:text-indigo-700"
            >
              Selected Flagship Projects &amp; Case Studies
            </h2>

            <ul className="grid grid-cols-1 gap-4">
              {CV_FLAGSHIP_PROJECTS.map((project) => {
                const safeLinkUrl =
                  project.linkUrl && isSafeHttpUrl(project.linkUrl) ? project.linkUrl : null;
                const safeDownloadUrl = project.downloadUrl
                  ? resolveProjectDownloadUrl(project.downloadUrl)
                  : null;

                return (
                  <li
                    key={project.id}
                    className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 transition-colors hover:border-cyan-400/35 print:border-slate-200 print:bg-white"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-white print:text-slate-900">
                        {project.title}
                      </h3>
                      <Badge
                        variant={project.tag === 'Enterprise' ? 'cyan' : 'success'}
                        className="text-[11px]"
                      >
                        {project.tag}
                      </Badge>
                    </div>

                    <p className="mt-1.5 font-mono text-xs text-indigo-300 print:text-indigo-700">
                      {project.stack}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300 print:text-slate-700">
                      {project.summary}
                    </p>

                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-400 print:text-slate-600">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 print:bg-cyan-700"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3.5 flex flex-wrap items-center gap-4 border-t border-white/8 pt-3 print:border-slate-200">
                      {safeDownloadUrl && (
                        <a
                          href={safeDownloadUrl}
                          download={extractDownloadFilename(safeDownloadUrl)}
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 print:hidden"
                        >
                          <Smartphone size={12} aria-hidden="true" />
                          <span>{project.downloadLabel ?? 'Download App (APK)'}</span>
                          <Download size={11} aria-hidden="true" />
                        </a>
                      )}
                      {safeLinkUrl ? (
                        <a
                          href={safeLinkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 print:text-indigo-700"
                        >
                          <span>{project.linkLabel ?? safeLinkUrl}</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      ) : !safeDownloadUrl ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 print:text-slate-600">
                          <Lock size={12} aria-hidden="true" />
                          <span>Private enterprise case study (NDA-safe summary)</span>
                        </span>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
