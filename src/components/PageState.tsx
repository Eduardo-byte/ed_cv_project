import type { ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  label: string;
}

/** Inline loading placeholder styled for the Obsidian Studio workspace. */
export function LoadingState({ label }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 p-12 text-center"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
        <Loader2 size={20} className="animate-spin" aria-hidden="true" />
      </div>
      <p className="text-sm font-medium text-slate-300">{label}</p>
    </div>
  );
}

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description?: string;
  /** Call-to-action buttons/links under the message. */
  children?: ReactNode;
}

/** Centered message panel for empty lists, not-found items, and result screens. */
export function EmptyState({ icon, title, description, children }: EmptyStateProps) {
  return (
    <div className="mx-auto max-w-xl space-y-4 rounded-2xl border border-white/10 bg-[#0F172A]/85 p-10 text-center backdrop-blur-xl shadow-2xl">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
        {icon}
      </div>
      <h2 className="font-display text-xl font-bold tracking-tight text-white">{title}</h2>
      {description && (
        <p className="text-sm leading-relaxed text-slate-400">
          {description}
        </p>
      )}
      {children && <div className="flex flex-wrap justify-center gap-3 pt-2">{children}</div>}
    </div>
  );
}
