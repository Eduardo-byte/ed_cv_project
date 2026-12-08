import { Code, Cpu, Database, Globe } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { SKILL_CATEGORIES } from '@/types/portfolio.type';
import { SkillCard } from './SkillCard';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  frontend: Globe,
  backend: Code,
  database: Database,
  'ai-integrations': Cpu,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-b border-white/10 bg-[#0B1120]/60 px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2.5">
            <Badge variant="inverted">Technical Stack</Badge>
            <h2
              id="skills-heading"
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Skills &amp; Technologies
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              The core languages, frameworks, and cloud infrastructure I rely on every day to ship
              resilient production platforms.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category) => (
            <SkillCard
              key={category.id}
              title={category.title}
              icon={CATEGORY_ICONS[category.id] ?? Code}
              skills={category.skills}
              accent={category.accent}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
