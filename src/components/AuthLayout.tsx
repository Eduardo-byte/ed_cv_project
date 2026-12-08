import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Database, Layers, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { PORTFOLIO_ROUTES, PROFILE_INFO } from '@/types/portfolio.type';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const STUDIO_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Zero-Trust Access Control',
    description: 'Supabase PKCE auth backed by NestJS JWKS verification and PostgreSQL RLS.',
    accent: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
  },
  {
    icon: Database,
    title: 'Live Portfolio Catalog',
    description: 'Manage featured work, tech stacks, and metrics synced directly with production.',
    accent: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
  },
  {
    icon: Layers,
    title: 'Full-Stack Architecture',
    description: 'React 19, TypeScript, NestJS 11 microservices, and structured API telemetry.',
    accent: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
  },
] as const;

const STACK_TAGS = ['React 19', 'TypeScript', 'NestJS 11', 'Supabase RLS'] as const;

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#070B14] text-slate-100 lg:grid lg:grid-cols-12">
      {/* Ambient background glow orbs */}
      <div
        aria-hidden="true"
        className="studio-orb-float pointer-events-none fixed -top-32 -left-24 h-96 w-96 rounded-full bg-indigo-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="studio-orb-pulse pointer-events-none fixed -bottom-32 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none fixed inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,#000_55%,transparent_100%)]"
      />

      {/* Left Brand Showcase Panel (Desktop) */}
      <aside className="relative z-10 hidden flex-col justify-between border-r border-white/10 bg-[#0B1120]/80 p-10 backdrop-blur-xl lg:col-span-5 lg:flex xl:p-14">
        <div className="space-y-8">
          <div className="flex items-center justify-between gap-4">
            <Link
              to={PORTFOLIO_ROUTES.HOME}
              className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span className="studio-btn-gradient flex h-10 w-10 items-center justify-center rounded-xl font-display text-sm font-bold text-white shadow-lg shadow-indigo-500/30">
                EB
              </span>
              <div>
                <p className="font-display text-sm font-bold text-white">
                  {PROFILE_INFO.fullName}
                </p>
                <p className="text-xs text-slate-400">Portfolio Studio</p>
              </div>
            </Link>

            <Link
              to={PORTFOLIO_ROUTES.HOME}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              <span>Portfolio</span>
            </Link>
          </div>

          <div className="space-y-4 pt-6">
            <Badge variant="cyan">Workspace Command Center</Badge>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white xl:text-4xl">
              Craft, publish, and manage your{' '}
              <span className="studio-gradient-text">engineering showcase</span>.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              Sign in to manage featured projects, monitor workspace notifications, and keep your
              public CV portfolio up to date.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {STUDIO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-slate-900/60 p-4 backdrop-blur-md"
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${pillar.accent}`}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-display text-sm font-semibold text-white">{pillar.title}</p>
                    <p className="text-xs leading-relaxed text-slate-400">{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 pt-8">
          <div className="flex flex-wrap gap-2">
            {STACK_TAGS.map((tag) => (
              <Badge key={tag} variant="default">
                {tag}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-slate-500">
            {PROFILE_INFO.fullName} · {PROFILE_INFO.location}
          </p>
        </div>
      </aside>

      {/* Right Auth Form Panel */}
      <main className="relative z-10 flex min-h-screen flex-col justify-between px-4 py-6 sm:px-8 lg:col-span-7 lg:justify-center lg:px-12 lg:py-12">
        {/* Mobile Top Bar */}
        <div className="flex items-center justify-between pb-6 lg:hidden">
          <Link
            to={PORTFOLIO_ROUTES.HOME}
            className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
          >
            <span className="studio-btn-gradient flex h-9 w-9 items-center justify-center rounded-xl font-display text-xs font-bold text-white shadow-md shadow-indigo-500/30">
              EB
            </span>
            <span className="font-display text-sm font-bold text-white">
              {PROFILE_INFO.fullName}
            </span>
          </Link>

          <Link
            to={PORTFOLIO_ROUTES.HOME}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to site</span>
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center">
          <div className="mb-7 space-y-2 text-center lg:text-left">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h1>
            <p className="text-sm text-slate-400 sm:text-base">{subtitle}</p>
          </div>

          {children}
        </div>

        <div className="pt-8 text-center text-xs text-slate-500 lg:hidden">
          {PROFILE_INFO.fullName} · Portfolio Studio
        </div>
      </main>
    </div>
  );
}
