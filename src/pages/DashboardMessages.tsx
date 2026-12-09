import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Inbox,
  Lock,
  Mail,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { DeleteMessageModal } from '@/components/messages/DeleteMessageModal';
import { MessageDetailCard } from '@/components/messages/MessageDetailCard';
import { PageHeader } from '@/components/PageHeader';
import { EmptyState, LoadingState } from '@/components/PageState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { ContactMessage } from '@/types/contact.type';
import type { User } from '@/types/user.type';
import { deleteContactMessage, getContactMessages } from '../../services/contact.service';

interface DashboardMessagesProps {
  currentUser: User | null;
}

function formatCompactDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
  });
}

export function DashboardMessages({ currentUser }: DashboardMessagesProps) {
  const isAdmin = currentUser?.role === 'admin';
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(isAdmin);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);
  const [deletingMessage, setDeletingMessage] = useState<ContactMessage | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const activeRequestRef = useRef(0);

  const fetchInbox = useCallback(async (requestId: number, notifyOnError: boolean) => {
    try {
      const inbox = await getContactMessages();
      if (activeRequestRef.current !== requestId) return;

      setMessages(inbox);
      setErrorMessage(null);
      setSelectedMessageId((previousId) =>
        previousId && inbox.some((item) => item.id === previousId)
          ? previousId
          : (inbox[0]?.id ?? null),
      );
    } catch (err) {
      if (activeRequestRef.current !== requestId) return;

      const message =
        err instanceof Error ? err.message : 'We could not load your contact messages right now.';
      setErrorMessage(message);
      if (notifyOnError) {
        toast.error(message);
      }
    } finally {
      if (activeRequestRef.current === requestId) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    const requestId = activeRequestRef.current + 1;
    activeRequestRef.current = requestId;
    void fetchInbox(requestId, false);
    return () => {
      activeRequestRef.current += 1;
    };
  }, [fetchInbox, isAdmin]);

  const handleRefresh = useCallback(() => {
    const requestId = activeRequestRef.current + 1;
    activeRequestRef.current = requestId;
    setIsLoading(true);
    setErrorMessage(null);
    void fetchInbox(requestId, true);
  }, [fetchInbox]);

  const filteredMessages = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    if (!normalized) return messages;
    return messages.filter((item) =>
      [item.name, item.email, item.subject, item.message]
        .join(' ')
        .toLowerCase()
        .includes(normalized),
    );
  }, [messages, searchQuery]);

  const activeMessage = useMemo(() => {
    if (filteredMessages.length === 0) return null;
    return (
      filteredMessages.find((item) => item.id === selectedMessageId) ?? filteredMessages[0]
    );
  }, [filteredMessages, selectedMessageId]);

  const handleConfirmDelete = async (target: ContactMessage) => {
    setIsDeleting(true);
    try {
      await deleteContactMessage(target.id);
      setMessages((previous) => {
        const remaining = previous.filter((item) => item.id !== target.id);
        setSelectedMessageId((currentId) =>
          currentId === target.id ? (remaining[0]?.id ?? null) : currentId,
        );
        return remaining;
      });
      setDeletingMessage(null);
      toast.success('Message deleted.');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'We could not delete that message right now.';
      toast.error(message);
    } finally {
      setIsDeleting(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <PageHeader
          icon={<Inbox size={20} aria-hidden="true" />}
          title="Contact Inbox"
          subtitle="Review and reply to visitor inquiries sent through your portfolio contact form."
        />
        <EmptyState
          icon={<Lock size={24} className="text-amber-300" aria-hidden="true" />}
          title="Admin access required"
          description="Only workspace administrators can view or delete visitor contact messages."
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        icon={<Inbox size={20} aria-hidden="true" />}
        title="Contact Inbox"
        subtitle="Read, search, reply to, and manage inquiries submitted on your portfolio."
      >
        <Badge variant="cyan" className="font-mono">
          {messages.length} {messages.length === 1 ? 'Message' : 'Messages'}
        </Badge>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={isLoading}
          className="gap-1.5"
        >
          <RefreshCw
            size={14}
            aria-hidden="true"
            className={isLoading ? 'animate-spin' : undefined}
          />
          <span>Refresh</span>
        </Button>
      </PageHeader>

      <div className="relative max-w-md">
        <Search
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <Input
          type="search"
          aria-label="Search contact messages"
          placeholder="Search by name, email, subject, or message..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="pl-10 pr-10"
        />
        {searchQuery && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setSearchQuery('')}
            className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <X size={14} aria-hidden="true" />
          </button>
        )}
      </div>

      {isLoading ? (
        <LoadingState label="Loading your contact inbox..." />
      ) : errorMessage ? (
        <EmptyState
          icon={<AlertCircle size={24} className="text-rose-400" aria-hidden="true" />}
          title="We could not load your inbox"
          description={errorMessage}
        >
          <Button type="button" onClick={handleRefresh} className="gap-2">
            <RefreshCw size={15} aria-hidden="true" />
            <span>Try Again</span>
          </Button>
        </EmptyState>
      ) : filteredMessages.length === 0 ? (
        <EmptyState
          icon={<Inbox size={24} className="text-cyan-300" aria-hidden="true" />}
          title={searchQuery ? 'No matching messages' : 'Your inbox is empty'}
          description={
            searchQuery
              ? 'Try another search term or clear your filter to see every inquiry.'
              : 'New submissions from your portfolio contact form will show up here automatically.'
          }
        >
          {searchQuery && (
            <Button type="button" variant="outline" onClick={() => setSearchQuery('')}>
              Clear Search
            </Button>
          )}
        </EmptyState>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-5">
            <ul aria-label="Contact messages list" className="space-y-2.5">
              {filteredMessages.map((item) => {
                const isSelected = activeMessage?.id === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-current={isSelected ? 'true' : undefined}
                      onClick={() => setSelectedMessageId(item.id)}
                      className={cn(
                        'w-full cursor-pointer rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
                        isSelected
                          ? 'border-cyan-400/60 bg-cyan-500/10 shadow-lg shadow-cyan-500/10'
                          : 'border-white/10 bg-[#0F172A]/80 hover:border-white/25 hover:bg-slate-900/90',
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate font-display text-sm font-bold text-white">
                          {item.name}
                        </p>
                        <span className="shrink-0 font-mono text-[11px] text-slate-400">
                          {formatCompactDate(item.createdAt)}
                        </span>
                      </div>

                      <p className="mt-0.5 truncate text-xs font-semibold text-cyan-300">
                        {item.subject}
                      </p>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                        {item.message}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-slate-400">
                        <span className="inline-flex min-w-0 items-center gap-1 truncate font-mono">
                          <Mail size={11} className="shrink-0 text-indigo-300" aria-hidden="true" />
                          <span className="truncate">{item.email}</span>
                        </span>
                        <Badge
                          variant={item.emailDelivered ? 'success' : 'warning'}
                          className="shrink-0 text-[10px]"
                        >
                          {item.emailDelivered ? 'Emailed' : 'Saved'}
                        </Badge>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-7">
            {activeMessage && (
              <MessageDetailCard
                message={activeMessage}
                onDeleteRequest={setDeletingMessage}
              />
            )}
          </div>
        </div>
      )}

      <DeleteMessageModal
        message={deletingMessage}
        isDeleting={isDeleting}
        onCancel={() => setDeletingMessage(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
