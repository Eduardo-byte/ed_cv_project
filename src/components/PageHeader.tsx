import type { ReactNode } from 'react';

interface PageHeaderProps {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  /** Right-aligned page actions (buttons, filters). */
  children?: ReactNode;
}

/** Page title block shared by every workspace page for consistent hierarchy. */
export function PageHeader({ icon, title, subtitle, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/35 bg-indigo-500/15 text-indigo-300 shadow-lg shadow-indigo-500/15">
          {icon}
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-sm text-slate-400">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {children && <div className="flex items-center gap-3">{children}</div>}
    </div>
  );
}
