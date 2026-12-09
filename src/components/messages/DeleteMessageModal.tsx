import { useEffect, useRef } from 'react';
import { AlertTriangle, Loader2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ContactMessage } from '@/types/contact.type';

interface DeleteMessageModalProps {
  message: ContactMessage | null;
  isDeleting: boolean;
  onCancel: () => void;
  onConfirm: (message: ContactMessage) => Promise<void>;
}

export function DeleteMessageModal({
  message,
  isDeleting,
  onCancel,
  onConfirm,
}: DeleteMessageModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (message && !dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      return;
    }

    if (!message && dialog.open) {
      dialog.close();
    }
  }, [message]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-message-dialog-title"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        onCancel();
      }}
      className="m-auto w-[min(92vw,28rem)] overflow-hidden rounded-2xl border border-rose-400/30 bg-[#0B1120] p-0 text-slate-100 shadow-2xl"
    >
      {message && (
        <div className="space-y-5 p-6">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-400/35 bg-rose-500/15 text-rose-300">
              <AlertTriangle size={20} aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h1
                id="delete-message-dialog-title"
                className="font-display text-lg font-bold text-white"
              >
                Delete this message?
              </h1>
              <p className="text-sm leading-relaxed text-slate-300">
                You are about to permanently remove the inquiry from{' '}
                <strong className="font-semibold text-white">{message.name}</strong> (
                {message.subject}). This cannot be undone.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-2.5 border-t border-white/10 pt-4">
            <Button
              type="button"
              variant="outline"
              autoFocus
              disabled={isDeleting}
              onClick={onCancel}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={isDeleting}
              onClick={() => void onConfirm(message)}
              className="gap-1.5"
            >
              {isDeleting ? (
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
              ) : (
                <Trash2 size={14} aria-hidden="true" />
              )}
              <span>{isDeleting ? 'Deleting...' : 'Delete Message'}</span>
            </Button>
          </div>
        </div>
      )}
    </dialog>
  );
}
