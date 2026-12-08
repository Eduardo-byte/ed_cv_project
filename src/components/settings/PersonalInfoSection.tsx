import { useState } from 'react';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Loader2,
  Mail,
  User as UserIcon,
} from 'lucide-react';
import { toast } from 'sonner';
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
import type { ResetPassowrdPayload, UpdateNameEmailPayload } from '@/types/auth.type';
import type { User } from '@/types/user.type';
import { handleResetUserPassword, handleUpdateUserNameAndEmail } from '../../../services/auth.js';

interface PersonalInfoSectionProps {
  currentUser: User | null;
}

export function PersonalInfoSection({ currentUser }: PersonalInfoSectionProps) {
  const [firstName, setFirstName] = useState(currentUser?.name ?? '');
  const [lastName, setLastName] = useState(currentUser?.lastName ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isResettingPassword, setIsResettingPassword] = useState(false);

  const isViewer = currentUser?.role === 'viewer';

  const handleSaveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    setIsSavingProfile(true);

    try {
      const payload: UpdateNameEmailPayload = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
      };
      const response = await handleUpdateUserNameAndEmail(payload);
      toast.success(response.message);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'We could not save your profile changes.';
      toast.error(errorMessage);
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleResetPassword = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error('Your new password and confirmation do not match.');
      return;
    }

    setIsResettingPassword(true);

    try {
      const payload: ResetPassowrdPayload = { newPassword };
      const response = await handleResetUserPassword(payload);
      toast.success(response.message);
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'We could not update your password right now.';
      toast.error(errorMessage);
    } finally {
      setIsResettingPassword(false);
    }
  };

  return (
    <div className="space-y-6">
      {isViewer && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
        >
          <Info size={16} className="shrink-0 text-amber-400" aria-hidden="true" />
          <span>Your account has read-only viewer access, so profile editing is turned off.</span>
        </div>
      )}

      <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-2">
        {/* Profile Card */}
        <Card>
          <div
            aria-hidden="true"
            className="h-1 w-full bg-gradient-to-r from-indigo-500 to-cyan-400"
          />
          <CardHeader className="flex-row items-center gap-3.5 space-y-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-500/15 text-indigo-300">
              <UserIcon size={18} aria-hidden="true" />
            </div>
            <div>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your display name and login email address.</CardDescription>
            </div>
          </CardHeader>

          <form onSubmit={handleSaveProfile}>
            <CardContent className="space-y-4 pt-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="profile-first-name">First Name</Label>
                  <Input
                    disabled={isViewer || isSavingProfile}
                    id="profile-first-name"
                    type="text"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    placeholder="First name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profile-last-name">Last Name</Label>
                  <Input
                    disabled={isViewer || isSavingProfile}
                    id="profile-last-name"
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    placeholder="Last name"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="profile-email">Email Address</Label>
                <div className="relative">
                  <Mail
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <Input
                    disabled={isViewer || isSavingProfile}
                    id="profile-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="justify-end">
              <Button
                type="submit"
                disabled={isSavingProfile || isViewer}
                size="sm"
                className="gap-2"
              >
                {isSavingProfile ? (
                  <>
                    <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <span>Save Profile Changes</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>

        {/* Password Security Card */}
        <Card>
          <div
            aria-hidden="true"
            className="h-1 w-full bg-gradient-to-r from-cyan-400 to-emerald-400"
          />
          <CardHeader className="flex-row items-center gap-3.5 space-y-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
              <KeyRound size={18} aria-hidden="true" />
            </div>
            <div>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>Keep your workspace protected with a strong password.</CardDescription>
            </div>
          </CardHeader>

          <form onSubmit={handleResetPassword}>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-2">
                <Label htmlFor="settings-new-password">New Password</Label>
                <div className="relative">
                  <Input
                    disabled={isViewer || isResettingPassword}
                    id="settings-new-password"
                    type={showNewPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                    placeholder="Enter a new password"
                    className="pr-11"
                    minLength={8}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((previous) => !previous)}
                    aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    {showNewPassword ? (
                      <EyeOff size={15} aria-hidden="true" />
                    ) : (
                      <Eye size={15} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="settings-confirm-password">Confirm New Password</Label>
                <div className="relative">
                  <Input
                    disabled={isViewer || isResettingPassword}
                    id="settings-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="Re-enter your new password"
                    className="pr-11"
                    minLength={8}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((previous) => !previous)}
                    aria-label={
                      showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={15} aria-hidden="true" />
                    ) : (
                      <Eye size={15} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </CardContent>

            <CardFooter className="justify-end">
              <Button
                type="submit"
                disabled={isResettingPassword || isViewer}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                {isResettingPassword ? (
                  <>
                    <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <span>Update Password</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
