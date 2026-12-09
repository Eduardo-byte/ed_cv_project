import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Code2, Download, FileText, MapPin, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { downloadGeneratedCV } from '@/lib/cvPdf';
import { PORTFOLIO_ROUTES, PROFILE_INFO } from '@/types/portfolio.type';
import { SocialLinks } from './SocialLinks';

const QUICK_HIGHLIGHTS = [
  {
    label: 'Experience',
    value: '5+ Years Production',
    icon: Briefcase,
    accent: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
  },
  {
    label: 'Core Architecture',
    value: 'React 19 · NestJS 11 · Postgres',
    icon: Code2,
    accent: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
  },
  {
    label: 'Base Location',
    value: 'Greater Bournemouth, UK',
    icon: MapPin,
    accent: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
  },
] as const;

export function HeroSection() {
  const handleDownloadCV = async () => {
    try {
      await downloadGeneratedCV();
      toast.success('Your CV PDF download has started.');
    } catch {
      toast.error('We could not generate your CV right now. Please try again.');
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 px-4 py-16 sm:px-6 md:py-24"
    >
      {/* Atmospheric aurora glow + masked architectural grid */}
      <div
        aria-hidden="true"
        className="studio-orb-float pointer-events-none absolute -top-28 left-1/4 h-80 w-80 rounded-full bg-indigo-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="studio-orb-pulse pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_50%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-5xl">
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0F172A]/80 p-6 backdrop-blur-xl shadow-[0_32px_80px_-24px_rgba(2,6,23,0.95),inset_0_1px_0_0_rgba(255,255,255,0.08)] sm:p-10 md:p-12">
          <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:text-left">
            {/* Portrait frame with gradient halo */}
            <div className="shrink-0">
              <div className="rounded-2xl bg-gradient-to-br from-indigo-500 via-cyan-400 to-emerald-400 p-1 shadow-[0_18px_40px_-14px_rgba(6,182,212,0.55)]">
                <div className="h-36 w-36 overflow-hidden rounded-[14px] bg-slate-900 sm:h-40 sm:w-40">
                  <img
                    src={PROFILE_INFO.photoUrl}
                    alt={PROFILE_INFO.fullName}
                    width={160}
                    height={160}
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="min-w-0 flex-1 space-y-5">
              <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <Badge variant="success" className="gap-1.5 px-3 py-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>Available for Remote &amp; Contract</span>
                </Badge>
                <Badge variant="cyan" className="gap-1.5 px-3 py-1">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>{PROFILE_INFO.roleTitle}</span>
                </Badge>
              </div>

              <div className="space-y-2">
                <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                  {PROFILE_INFO.fullName}
                </h1>
                <p className="font-display text-lg font-semibold sm:text-xl">
                  <span className="studio-gradient-text">
                    Full-Stack TypeScript, Microservices &amp; AI Systems Engineer
                  </span>
                </p>
              </div>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300">
                {PROFILE_INFO.tagline}
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start">
                <Button asChild size="lg" className="gap-2">
                  <Link to={PORTFOLIO_ROUTES.PROJECTS}>
                    <span>View Projects</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </Button>

                <Button asChild variant="outline" size="lg" className="gap-2">
                  <Link to={PORTFOLIO_ROUTES.CV}>
                    <FileText size={16} aria-hidden="true" />
                    <span>Preview CV</span>
                  </Link>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleDownloadCV}
                  className="gap-2"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download CV</span>
                </Button>
              </div>

              <div className="pt-1">
                <SocialLinks
                  layout="horizontal"
                  showLabels={false}
                  className="md:justify-start"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
            {QUICK_HIGHLIGHTS.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <div
                  key={highlight.label}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-left transition-colors hover:border-white/20"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${highlight.accent}`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">{highlight.label}</p>
                    <p className="truncate font-display text-sm font-semibold text-white">
                      {highlight.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
