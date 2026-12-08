import * as React from "react";
import { X, Bell, Info, CheckCircle2, AlertTriangle } from 'lucide-react';

export interface AlertItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'info' | 'success' | 'warning';
  unread: boolean;
}

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  alerts: AlertItem[];
  onMarkAllAsRead: () => void;
}

export function Drawer({ isOpen, onClose, alerts, onMarkAllAsRead }: DrawerProps) {
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 transition-opacity duration-300
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={onClose}
      />

      <aside
        aria-label="Notifications"
        className={`fixed right-0 top-0 bottom-0 w-96 max-w-full bg-[#0B1120]/95 backdrop-blur-2xl border-l border-white/10 z-50 flex flex-col transition-transform duration-300 ease-out shadow-2xl
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-white/[0.02] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              <Bell size={16} aria-hidden="true" />
            </div>
            <span className="font-display text-sm font-bold text-white">
              Notifications
            </span>
          </div>
          <button
            type="button"
            aria-label="Close notifications"
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-grow p-5 overflow-y-auto space-y-3">
          {alerts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center space-y-2">
              <Bell size={22} className="mx-auto text-slate-500" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-200">All caught up</p>
              <p className="text-xs text-slate-400">
                You have no unread notifications right now.
              </p>
            </div>
          ) : (
            alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-xl border bg-slate-900/80 relative overflow-hidden transition-all
                  ${alert.unread ? 'border-cyan-400/40 bg-cyan-500/[0.06]' : 'border-white/10'}
                `}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    {alert.type === 'success' && <CheckCircle2 size={15} className="text-emerald-400 shrink-0" aria-hidden="true" />}
                    {alert.type === 'warning' && <AlertTriangle size={15} className="text-amber-400 shrink-0" aria-hidden="true" />}
                    {alert.type === 'info' && <Info size={15} className="text-cyan-400 shrink-0" aria-hidden="true" />}
                    <span className="text-sm font-semibold text-white">
                      {alert.title}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 shrink-0 mt-0.5">
                    {alert.time}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {alert.description}
                </p>

                {alert.unread && (
                  <div className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-cyan-400" />
                )}
              </div>
            ))
          )}
        </div>

        {alerts.some((alert) => alert.unread) && (
          <div className="p-4 border-t border-white/10 bg-white/[0.02] shrink-0">
            <button
              type="button"
              onClick={onMarkAllAsRead}
              className="w-full py-2.5 rounded-xl studio-btn-gradient text-white text-xs font-semibold transition-all shadow-lg shadow-indigo-500/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Mark all as read
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
