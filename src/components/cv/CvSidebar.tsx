import { Award, CheckCircle2, Globe2, Layers } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  CV_CORE_PROFICIENCIES,
  CV_ENGINEERING_STANDARDS,
  CV_LANGUAGES,
  CV_SKILL_GROUPS,
} from '@/types/cv.type';

const PROFICIENCY_WIDTH_CLASSES: Record<number, string> = {
  96: 'w-[96%]',
  92: 'w-[92%]',
  90: 'w-[90%]',
  88: 'w-[88%]',
  85: 'w-[85%]',
};

function getProficiencyWidthClass(percent: number): string {
  return PROFICIENCY_WIDTH_CLASSES[percent] ?? 'w-4/5';
}

export function CvSidebar() {
  return (
    <aside aria-label="Skills, languages, and standards" className="space-y-6 lg:col-span-4">
      <section className="rounded-2xl border border-white/10 bg-slate-950/65 p-5 print:border-slate-200 print:bg-slate-50">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-400/35 bg-indigo-500/15 text-indigo-300 print:border-indigo-200 print:bg-indigo-50 print:text-indigo-700">
            <Layers size={15} aria-hidden="true" />
          </span>
          <h2 className="font-display text-sm font-bold tracking-wider text-white uppercase print:text-slate-900">
            Technical Stack
          </h2>
        </div>

        <div className="space-y-4">
          {CV_SKILL_GROUPS.map((group) => (
            <div key={group.category} className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-cyan-300 uppercase print:text-indigo-700">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <li key={skill}>
                    <Badge
                      variant="default"
                      className="rounded-md border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-100 print:border-indigo-200 print:bg-indigo-50 print:text-indigo-900"
                    >
                      {skill}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-slate-950/65 p-5 print:border-slate-200 print:bg-slate-50">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-500/15 text-cyan-300 print:border-cyan-200 print:bg-cyan-50 print:text-cyan-700">
            <Award size={15} aria-hidden="true" />
          </span>
          <h2 className="font-display text-sm font-bold tracking-wider text-white uppercase print:text-slate-900">
            Core Strengths
          </h2>
        </div>

        <ul className="space-y-3.5">
          {CV_CORE_PROFICIENCIES.map((proficiency) => (
            <li key={proficiency.label} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-slate-200 print:text-slate-800">
                  {proficiency.label}
                </span>
                <span className="font-mono text-[11px] font-semibold text-cyan-300 print:text-indigo-700">
                  {proficiency.percent}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={proficiency.label}
                aria-valuenow={proficiency.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2 w-full overflow-hidden rounded-full bg-white/10 print:bg-slate-200"
              >
                <div
                  className={`h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 ${getProficiencyWidthClass(proficiency.percent)}`}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-white/10 bg-slate-950/65 p-5 print:border-slate-200 print:bg-slate-50">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/35 bg-violet-500/15 text-violet-300 print:border-violet-200 print:bg-violet-50 print:text-violet-700">
            <Globe2 size={15} aria-hidden="true" />
          </span>
          <h2 className="font-display text-sm font-bold tracking-wider text-white uppercase print:text-slate-900">
            Languages
          </h2>
        </div>

        <ul className="space-y-2">
          {CV_LANGUAGES.map((language) => (
            <li
              key={language.name}
              className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-xs print:border-slate-200 print:bg-white"
            >
              <span className="font-semibold text-white print:text-slate-900">{language.name}</span>
              <Badge variant="cyan" className="text-[11px]">
                {language.level}
              </Badge>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-white/10 bg-slate-950/65 p-5 print:border-slate-200 print:bg-slate-50">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/35 bg-emerald-500/15 text-emerald-300 print:border-emerald-200 print:bg-emerald-50 print:text-emerald-700">
            <CheckCircle2 size={15} aria-hidden="true" />
          </span>
          <h2 className="font-display text-sm font-bold tracking-wider text-white uppercase print:text-slate-900">
            Engineering Standards
          </h2>
        </div>

        <ul className="space-y-2.5 text-xs leading-relaxed text-slate-300 print:text-slate-700">
          {CV_ENGINEERING_STANDARDS.map((standard) => (
            <li key={standard} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 print:bg-indigo-600"
              />
              <span>{standard}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
