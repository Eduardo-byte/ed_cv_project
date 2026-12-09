import { useState, type MouseEvent } from 'react';
import { Briefcase, ChevronDown, ShieldCheck, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { CV_EXPERIENCE_ENTRIES } from '@/types/cv.type';

const TIMELINE_ACCENTS = [
  'border-l-cyan-400',
  'border-l-indigo-400',
  'border-l-emerald-400',
] as const;

export function ExperienceTimeline() {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    CV_EXPERIENCE_ENTRIES[0] ? [CV_EXPERIENCE_ENTRIES[0].id] : [],
  );

  const allExpanded =
    CV_EXPERIENCE_ENTRIES.length > 0 && openIds.length === CV_EXPERIENCE_ENTRIES.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
      return;
    }
    setOpenIds(CV_EXPERIENCE_ENTRIES.map((entry) => entry.id));
  };

  const handleToggleEntry = (event: MouseEvent<HTMLElement>, entryId: string) => {
    event.preventDefault();
    setOpenIds((previous) =>
      previous.includes(entryId)
        ? previous.filter((id) => id !== entryId)
        : [...previous, entryId],
    );
  };

  return (
    <Card className="lg:col-span-6">
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-3 space-y-0">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
            <Briefcase size={18} aria-hidden="true" />
          </div>
          <CardTitle>Experience Timeline</CardTitle>
        </div>

        <button
          type="button"
          aria-expanded={allExpanded}
          onClick={handleToggleAll}
          className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          {allExpanded ? 'Collapse all' : 'Expand all'}
        </button>
      </CardHeader>

      <CardContent className="space-y-3.5 pt-6">
        <div className="space-y-3">
          {CV_EXPERIENCE_ENTRIES.map((entry, idx) => {
            const isOpen = openIds.includes(entry.id);
            const accentClass = TIMELINE_ACCENTS[idx % TIMELINE_ACCENTS.length];

            return (
              <details
                key={entry.id}
                open={isOpen}
                className={cn(
                  'rounded-xl border border-white/10 border-l-4 bg-slate-950/65 transition-colors hover:border-white/20',
                  accentClass,
                )}
              >
                <summary
                  onClick={(event) => handleToggleEntry(event, entry.id)}
                  className="flex cursor-pointer list-none flex-col gap-2.5 rounded-xl p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                >
                  <span className="flex min-w-0 items-start gap-2.5">
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={cn(
                        'mt-0.5 shrink-0 text-cyan-300 motion-safe:transition-transform motion-safe:duration-200',
                        isOpen ? 'rotate-0' : '-rotate-90',
                      )}
                    />
                    <span className="min-w-0">
                      <span className="block font-display text-sm font-bold text-white">
                        {entry.role}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-400">
                        <strong className="font-semibold text-indigo-300">{entry.company}</strong>
                        {' · '}
                        {entry.location}
                      </span>
                    </span>
                  </span>

                  <Badge variant="default" className="ml-6 w-fit shrink-0 font-mono text-[11px] sm:ml-0">
                    {entry.period}
                  </Badge>
                </summary>

                <ul className="space-y-2 border-t border-white/8 px-4 pb-4 pt-3 text-xs leading-relaxed text-slate-300">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-200">
          <ShieldCheck size={15} className="shrink-0 text-emerald-400" aria-hidden="true" />
          <span>End-to-end delivery from PostgreSQL RLS to accessible React UI</span>
          <Sparkles size={14} className="ml-auto shrink-0 text-emerald-300" aria-hidden="true" />
        </div>
      </CardContent>
    </Card>
  );
}
