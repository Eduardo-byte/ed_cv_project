import { Briefcase, ExternalLink, Linkedin, MapPin, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { isSafeHttpUrl } from '@/lib/utils';
import { ABOUT_PARAGRAPHS, PROFILE_INFO, SOCIAL_PROFILES } from '@/types/portfolio.type';

const EXPERIENCE_HIGHLIGHTS = [
  {
    company: 'Olivia Network AI',
    role: 'Enterprise Full-Stack Platforms & Microservices',
    accent: 'border-l-cyan-400',
    badge: 'Current',
  },
  {
    company: 'Profit Quant',
    role: 'Fintech & Quantitative Web Systems',
    accent: 'border-l-indigo-400',
    badge: 'Fintech',
  },
  {
    company: 'WiseGuys Protection Ltd',
    role: 'Security Operations & Web Platforms',
    accent: 'border-l-emerald-400',
    badge: 'Security',
  },
  {
    company: 'Independent Engineering',
    role: 'Local-First AI, Forecasting & Real-Time Apps',
    accent: 'border-l-violet-400',
    badge: 'R&D',
  },
] as const;

export function AboutSection() {
  const safeLinkedInUrl = isSafeHttpUrl(SOCIAL_PROFILES.linkedin)
    ? SOCIAL_PROFILES.linkedin
    : null;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-b border-white/10 px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="space-y-2.5">
          <Badge variant="cyan">Background</Badge>
          <h2
            id="about-heading"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            About Me
          </h2>
          <p className="max-w-2xl text-sm text-slate-400 sm:text-base">
            Focused on clean system boundaries, rock-solid database security, and fast interfaces
            people genuinely enjoy using.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <div
              aria-hidden="true"
              className="h-1 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
            />
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-500/15 text-indigo-300">
                <UserCheck size={18} aria-hidden="true" />
              </div>
              <CardTitle>Engineering Overview</CardTitle>
            </CardHeader>

            <CardContent className="space-y-6 pt-6">
              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                {ABOUT_PARAGRAPHS.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-6 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
                  <MapPin size={15} className="text-cyan-400" aria-hidden="true" />
                  <span>{PROFILE_INFO.location}</span>
                </span>

                {safeLinkedInUrl && (
                  <a
                    href={safeLinkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-1.5 font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Linkedin size={15} aria-hidden="true" />
                    <span>LinkedIn Profile</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
                <Briefcase size={18} aria-hidden="true" />
              </div>
              <CardTitle>Career Trajectory</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3.5 pt-6">
              {EXPERIENCE_HIGHLIGHTS.map((item) => (
                <div
                  key={item.company}
                  className={`rounded-xl border border-white/10 border-l-4 ${item.accent} bg-slate-950/60 p-4`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-bold text-white">{item.company}</p>
                    <Badge variant="default" className="text-[11px]">
                      {item.badge}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.role}</p>
                </div>
              ))}

              <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-200">
                <ShieldCheck size={15} className="shrink-0 text-emerald-400" aria-hidden="true" />
                <span>End-to-end delivery from PostgreSQL RLS to accessible React UI</span>
                <Sparkles size={14} className="ml-auto shrink-0 text-emerald-300" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
