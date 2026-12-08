import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  Shield,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { deleteMember, inviteUser } from '../../../services/auth.js';
import { getAllUsers } from '../../../services/users.service.js';

type TeamRoleOption = 'Admin' | 'Viewer' | 'User';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
}

interface RawUserRecord {
  id?: string;
  name?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  email?: string;
  role?: string | null;
  status?: string | null;
}

export function TeamSection() {
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<TeamRoleOption>('User');
  const [isAdding, setIsAdding] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [members, setMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    let isCancelled = false;

    const fetchUsers = async () => {
      try {
        const users: RawUserRecord[] = await getAllUsers();
        if (isCancelled) return;

        const mapped: TeamMember[] = users.map((user, idx) => ({
          id: user.id ?? user.email ?? `member-${idx}`,
          name:
            `${user.firstName ?? user.name ?? ''} ${user.lastName ?? ''}`.trim() ||
            'Workspace Member',
          email: user.email ?? '',
          role: user.role ?? 'user',
          status: user.status ?? 'Active',
        }));
        setMembers(mapped);
      } catch (err) {
        if (isCancelled) return;
        const errorMessage =
          err instanceof Error ? err.message : 'We could not load team members right now.';
        toast.error(errorMessage);
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    };

    fetchUsers();
    return () => {
      isCancelled = true;
    };
  }, []);

  const handleAddMember = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = newEmail.trim();
    if (!trimmedEmail) return;

    setIsAdding(true);

    try {
      const response = await inviteUser(
        trimmedEmail,
        newRole.toLowerCase() as 'admin' | 'viewer' | 'user',
      );

      const namePart = trimmedEmail.split('@')[0] ?? 'Member';
      const capitalizedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);

      const newMember: TeamMember = {
        id: Date.now().toString(),
        name: capitalizedName,
        email: trimmedEmail,
        role: newRole,
        status: 'Pending',
      };

      setMembers((previous) => [...previous, newMember]);
      setNewEmail('');
      setNewRole('User');
      toast.success(response.message);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'We could not send that invitation right now.';
      toast.error(errorMessage);
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteMember = async (memberId: string) => {
    try {
      const response = await deleteMember(memberId);
      setMembers((previous) => previous.filter((member) => member.id !== memberId));
      toast.success(response.message ?? 'Team member removed.');
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'We could not remove that team member.';
      toast.error(errorMessage);
    }
  };

  return (
    <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-3">
      {/* Invite Collaborator Card */}
      <Card className="lg:col-span-1">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-indigo-500 to-violet-500"
        />
        <CardHeader className="flex-row items-center gap-3.5 space-y-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-500/15 text-indigo-300">
            <UserPlus size={18} aria-hidden="true" />
          </div>
          <div>
            <CardTitle>Invite Collaborator</CardTitle>
            <CardDescription>Send an email invite with the right role.</CardDescription>
          </div>
        </CardHeader>

        <form onSubmit={handleAddMember}>
          <CardContent className="space-y-4 pt-6">
            <div className="space-y-2">
              <Label htmlFor="member-email">Email Address</Label>
              <div className="relative">
                <Mail
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <Input
                  id="member-email"
                  type="email"
                  value={newEmail}
                  onChange={(event) => setNewEmail(event.target.value)}
                  placeholder="collaborator@example.com"
                  className="pl-10"
                  disabled={isAdding}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="member-role">
                <Shield size={13} aria-hidden="true" className="text-cyan-400" />
                <span>Access Role</span>
              </Label>
              <Select
                id="member-role"
                value={newRole}
                disabled={isAdding}
                onChange={(event) => setNewRole(event.target.value as TeamRoleOption)}
              >
                <option value="Admin">Admin (Full Control)</option>
                <option value="User">User (Read &amp; Write)</option>
                <option value="Viewer">Viewer (Read Only)</option>
              </Select>
            </div>
          </CardContent>

          <CardFooter>
            <Button type="submit" disabled={isAdding} size="sm" className="w-full gap-2">
              {isAdding ? (
                <>
                  <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                  <span>Sending invite...</span>
                </>
              ) : (
                <>
                  <span>Send Invitation</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {/* Team Directory Table Card */}
      <Card className="lg:col-span-2">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-cyan-400 to-emerald-400"
        />
        <CardHeader className="flex-row items-center justify-between gap-4 space-y-0">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
              <Users size={18} aria-hidden="true" />
            </div>
            <div>
              <CardTitle id="team-directory-heading">Workspace Team</CardTitle>
              <CardDescription>Active and pending members with dashboard access.</CardDescription>
            </div>
          </div>
          <Badge variant="default">{members.length} members</Badge>
        </CardHeader>

        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center gap-2.5 p-10 text-sm text-slate-400">
              <Loader2 size={16} className="animate-spin text-cyan-400" aria-hidden="true" />
              <span>Loading team members...</span>
            </div>
          ) : members.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              No team members found yet. Invite a collaborator using the form on the left.
            </div>
          ) : (
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="team-directory-heading"
              className="overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th scope="col" className="px-5 py-3.5">
                      Member
                    </th>
                    <th scope="col" className="px-5 py-3.5">
                      Role
                    </th>
                    <th scope="col" className="px-5 py-3.5">
                      Status
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {members.map((member) => {
                    const isActive = member.status.toLowerCase() === 'active';
                    return (
                      <tr key={member.id} className="transition-colors hover:bg-white/[0.03]">
                        <th scope="row" className="px-5 py-4 font-normal">
                          <div className="font-semibold text-white">{member.name}</div>
                          <div className="text-xs text-slate-400">{member.email}</div>
                        </th>
                        <td className="px-5 py-4">
                          <Badge
                            variant={
                              member.role.toLowerCase() === 'admin' ? 'inverted' : 'default'
                            }
                            className="capitalize"
                          >
                            {member.role}
                          </Badge>
                        </td>
                        <td className="px-5 py-4">
                          <Badge variant={isActive ? 'success' : 'warning'} className="gap-1.5">
                            {isActive ? (
                              <CheckCircle2 size={12} aria-hidden="true" />
                            ) : (
                              <Clock size={12} aria-hidden="true" />
                            )}
                            <span>{member.status}</span>
                          </Badge>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteMember(member.id)}
                            className="gap-1.5 text-rose-400 hover:bg-rose-500/15 hover:text-rose-300"
                          >
                            <Trash2 size={14} aria-hidden="true" />
                            <span>Remove</span>
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
