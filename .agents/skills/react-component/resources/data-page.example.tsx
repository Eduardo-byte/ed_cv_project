import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { getAllUsers } from '../../services/users.service.js';
import { TeamMemberCard } from '@/components/settings/TeamMemberCard.js';
import type { User } from '@/types/user.type.js';

/**
 * Reference pattern for a data-driven page: fetch through the service
 * layer, guard against stale updates, and render loading / error / empty
 * states explicitly before the happy path.
 */
export function Team() {
  const [members, setMembers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getAllUsers()
      .then((users) => {
        if (!cancelled) setMembers(users);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message = err instanceof Error ? err.message : 'Failed to load team.';
        setError(message);
        toast.error(message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading team…</p>;
  }

  if (error) {
    return <p className="text-sm text-destructive">{error}</p>;
  }

  if (members.length === 0) {
    return <p className="text-sm text-muted-foreground">No team members yet.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {members.map((member) => (
        <TeamMemberCard
          key={member.id}
          member={member}
          isSelected={member.id === selectedId}
          onSelect={setSelectedId}
        />
      ))}
    </div>
  );
}
