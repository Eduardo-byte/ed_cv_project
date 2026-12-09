import { Activity, FlaskConical, Globe2, Layers, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CV_LANGUAGES } from '@/types/cv.type';

const ENGINEERING_PILLARS = [
  {
    id: 'security-rls',
    title: 'Security & RLS First',
    description:
      'Defense-in-depth PostgreSQL Row-Level Security, RS256/JWKS auth, and strict URL & CSP guards.',
    icon: ShieldCheck,
    accent: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
  },
  {
    id: 'layered-architecture',
    title: 'Layered TypeScript',
    description:
      'Clean vertical NestJS 11 slices and modular React 19 components backed by shared strict contracts.',
    icon: Layers,
    accent: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-300',
  },
  {
    id: 'automated-testing',
    title: 'Automated Testing',
    description:
      'Jest unit & E2E suites plus Vitest + React Testing Library checks shipped with every feature.',
    icon: FlaskConical,
    accent: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-300',
  },
  {
    id: 'pino-observability',
    title: 'Pino Observability',
    description:
      'Structured request/response lifecycle logs, correlation IDs, and automatic secret redaction.',
    icon: Activity,
    accent: 'border-violet-400/35 bg-violet-500/15 text-violet-300',
  },
] as const;

export function EngineeringStandardsStrip() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex-row items-center gap-3 space-y-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/15 text-violet-300">
            <Globe2 size={17} aria-hidden="true" />
          </div>
          <CardTitle className="text-base">Spoken Languages</CardTitle>
        </CardHeader>

        <CardContent className="pt-5">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {CV_LANGUAGES.map((language) => (
              <li
                key={language.name}
                className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-slate-950/60 px-4 py-3.5"
              >
                <span className="font-display text-sm font-bold text-white">{language.name}</span>
                <Badge variant="cyan" className="w-fit text-[11px]">
                  {language.level}
                </Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="default">How I Build</Badge>
          <h3 className="font-display text-lg font-bold text-white">Engineering Standards</h3>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ENGINEERING_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <li
                key={pillar.id}
                className="rounded-2xl border border-white/10 bg-[#0F172A]/80 p-5 transition-colors hover:border-cyan-400/35"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.accent}`}
                >
                  <Icon size={18} aria-hidden="true" />
                </div>
                <p className="mt-4 font-display text-sm font-bold text-white">{pillar.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
