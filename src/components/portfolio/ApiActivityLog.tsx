import { Activity, CheckCircle2, ChevronDown, Terminal, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export interface ApiActivityEntry {
  id: string;
  method: 'GET';
  endpoint: string;
  status: 'ok' | 'error';
  durationMs: number;
  summary: string;
  timestamp: string;
}

interface ApiActivityLogProps {
  entries: readonly ApiActivityEntry[];
}

export function ApiActivityLog({ entries }: ApiActivityLogProps) {
  const latest = entries[0];

  return (
    <details className="group rounded-2xl border border-white/10 bg-[#0F172A]/80 backdrop-blur-xl">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
            <Terminal size={15} aria-hidden="true" />
          </div>
          <span>Live NestJS API Activity</span>
          <Badge variant="cyan" className="font-mono text-[11px]">
            {entries.length} {entries.length === 1 ? 'request' : 'requests'}
          </Badge>
        </div>

        <div className="flex items-center gap-3">
          {latest && (
            <span className="hidden items-center gap-1.5 font-mono text-xs text-slate-400 sm:inline-flex">
              <Activity size={13} className="text-emerald-400" aria-hidden="true" />
              <span>
                {latest.endpoint} · {latest.durationMs}ms
              </span>
            </span>
          )}
          <ChevronDown
            size={16}
            aria-hidden="true"
            className="text-slate-400 transition-transform duration-200 group-open:rotate-180"
          />
        </div>
      </summary>

      <div className="border-t border-white/10 px-5 py-4">
        {entries.length === 0 ? (
          <p className="text-xs text-slate-400">Waiting for initial API response...</p>
        ) : (
          <ul className="space-y-2">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/75 px-3.5 py-2.5 font-mono text-xs"
              >
                <div className="flex items-center gap-2.5">
                  {entry.status === 'ok' ? (
                    <CheckCircle2 size={14} className="shrink-0 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <XCircle size={14} className="shrink-0 text-rose-400" aria-hidden="true" />
                  )}
                  <Badge variant={entry.status === 'ok' ? 'success' : 'danger'} className="text-[10px]">
                    {entry.method}
                  </Badge>
                  <code className="text-slate-200">{entry.endpoint}</code>
                </div>

                <div className="flex items-center gap-3 text-slate-400">
                  <span className="text-slate-300">{entry.summary}</span>
                  <span>{entry.durationMs}ms</span>
                  <span>{entry.timestamp}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}
