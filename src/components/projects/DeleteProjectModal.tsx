import { useEffect, useRef } from 'react';
import { AlertTriangle, Loader2, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Project } from '@/types/project.type';

interface DeleteProjectModalProps {
  project: Project | null;
  isDeleting: boolean;
  onCancel: () => void;
  onConfirm: () => Promise<void>;
}

export function DeleteProjectModal({
  project,
  isDeleting,
  onCancel,
  onConfirm,
}: DeleteProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = Boolean(project);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
    } else if (dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-project-title"
      onClose={onCancel}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-2xl border border-rose-400/35 bg-[#0F172A] p-0 text-slate-100 shadow-2xl open:block"
    >
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-rose-500 to-amber-400"
      />

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-400/35 bg-rose-500/15 text-rose-400">
              <AlertTriangle size={18} aria-hidden="true" />
            </div>
            <div>
              <h1 id="delete-project-title" className="font-display text-base font-bold text-white">
                Delete Project?
              </h1>
              <p className="text-xs text-slate-400">This action cannot be undone.</p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close delete confirmation"
            onClick={onCancel}
            disabled={isDeleting}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm leading-relaxed text-slate-300">
          Are you sure you want to permanently remove{' '}
          <span className="font-semibold text-white">{project?.title}</span> from your live
          portfolio database?
        </p>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button type="button" variant="outline" autoFocus onClick={onCancel} disabled={isDeleting}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={isDeleting}
            onClick={() => void onConfirm()}
            className="gap-2"
          >
            {isDeleting ? (
              <>
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 size={14} aria-hidden="true" />
                <span>Delete Project</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
