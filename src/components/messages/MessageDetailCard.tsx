import { CheckCircle2, Clock, Mail, Reply, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { ContactDeliveryProvider, ContactMessage } from '@/types/contact.type';

interface MessageDetailCardProps {
  message: ContactMessage;
  onDeleteRequest: (message: ContactMessage) => void;
}

const PROVIDER_LABELS: Record<ContactDeliveryProvider, string> = {
  resend: 'Email sent via Resend',
  smtp: 'Email sent via SMTP',
  supabase_only: 'Saved in Inbox only',
  none: 'Saved in Inbox',
};

function formatMessageTimestamp(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function buildSafeReplyHref(email: string, subject: string): string | null {
  const trimmed = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return null;
  }
  const replySubject = subject.toLowerCase().startsWith('re:') ? subject : `Re: ${subject}`;
  return `mailto:${encodeURIComponent(trimmed)}?subject=${encodeURIComponent(replySubject)}`;
}

export function MessageDetailCard({ message, onDeleteRequest }: MessageDetailCardProps) {
  const safeReplyHref = buildSafeReplyHref(message.email, message.subject);
  const deliveryLabel = PROVIDER_LABELS[message.deliveryProvider] ?? PROVIDER_LABELS.none;

  return (
    <Card className="flex h-full flex-col">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
      />

      <CardHeader className="space-y-3 border-b border-white/10 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant={message.emailDelivered ? 'success' : 'warning'} className="gap-1.5">
            {message.emailDelivered ? (
              <CheckCircle2 size={12} aria-hidden="true" />
            ) : (
              <Clock size={12} aria-hidden="true" />
            )}
            <span>{deliveryLabel}</span>
          </Badge>

          <span className="font-mono text-xs text-slate-400">
            {formatMessageTimestamp(message.createdAt)}
          </span>
        </div>

        <div className="space-y-1">
          <CardTitle className="text-xl leading-snug text-white">{message.subject}</CardTitle>
          <p className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
            <span className="font-semibold text-cyan-300">{message.name}</span>
            <span className="text-slate-500">&middot;</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
              <Mail size={13} className="text-indigo-300" aria-hidden="true" />
              <span>{message.email}</span>
            </span>
          </p>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pt-6">
        <div className="rounded-2xl border border-white/10 bg-slate-950/65 p-5">
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-200">
            {message.message}
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex-wrap justify-between gap-3">
        {safeReplyHref ? (
          <Button asChild size="sm" className="gap-1.5">
            <a href={safeReplyHref}>
              <Reply size={14} aria-hidden="true" />
              <span>Reply via Email</span>
            </a>
          </Button>
        ) : (
          <span className="text-xs text-slate-400">No reply address available.</span>
        )}

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onDeleteRequest(message)}
          className="gap-1.5 border-rose-400/35 text-rose-200 hover:border-rose-400/70 hover:bg-rose-500/15 hover:text-white"
        >
          <Trash2 size={14} aria-hidden="true" />
          <span>Delete</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
