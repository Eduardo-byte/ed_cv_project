import type { LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { SkillCategoryAccent } from '@/types/portfolio.type';

interface SkillCardProps {
  title: string;
  icon: LucideIcon;
  skills: string[];
  accent: SkillCategoryAccent;
}

const ACCENT_STYLES: Record<
  SkillCategoryAccent,
  {
    topBar: string;
    iconBox: string;
    cardHover: string;
    badgeVariant: 'cyan' | 'success' | 'warning' | 'violet';
  }
> = {
  primary: {
    topBar: 'from-cyan-400 to-indigo-500',
    iconBox: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-300',
    cardHover: 'hover:border-cyan-400/45',
    badgeVariant: 'cyan',
  },
  success: {
    topBar: 'from-emerald-400 to-teal-500',
    iconBox: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
    cardHover: 'hover:border-emerald-400/45',
    badgeVariant: 'success',
  },
  warning: {
    topBar: 'from-amber-400 to-orange-500',
    iconBox: 'border-amber-400/35 bg-amber-500/15 text-amber-300',
    cardHover: 'hover:border-amber-400/45',
    badgeVariant: 'warning',
  },
  secondary: {
    topBar: 'from-violet-400 to-fuchsia-500',
    iconBox: 'border-violet-400/35 bg-violet-500/15 text-violet-300',
    cardHover: 'hover:border-violet-400/45',
    badgeVariant: 'violet',
  },
};

export function SkillCard({ title, icon: Icon, skills, accent }: SkillCardProps) {
  const styles = ACCENT_STYLES[accent];

  return (
    <Card
      className={`h-full transition-all duration-200 hover:-translate-y-1 ${styles.cardHover}`}
    >
      <div aria-hidden="true" className={`h-1 w-full bg-gradient-to-r ${styles.topBar}`} />
      <CardHeader className="flex-row items-center gap-3 space-y-0 pb-4">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${styles.iconBox}`}
        >
          <Icon size={18} aria-hidden="true" />
        </div>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>

      <CardContent className="pt-4">
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge key={skill} variant={styles.badgeVariant} className="px-2.5 py-1 text-xs">
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
