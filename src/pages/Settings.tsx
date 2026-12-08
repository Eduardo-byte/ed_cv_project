import { Settings as SettingsIcon, User as UserIcon, Users } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { PersonalInfoSection } from '@/components/settings/PersonalInfoSection';
import { TeamSection } from '@/components/settings/TeamSection';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { User } from '@/types/user.type';

interface SettingsProps {
  currentUser: User | null;
}

export function Settings({ currentUser }: SettingsProps) {
  const isAdmin = currentUser?.role === 'admin';

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <PageHeader
        icon={<SettingsIcon size={20} aria-hidden="true" />}
        title="Workspace Settings"
        subtitle="Manage your profile details, security credentials, and workspace team."
      />

      <Tabs defaultValue="personal" className="space-y-6">
        <TabsList>
          <TabsTrigger value="personal" className="gap-2">
            <UserIcon size={15} aria-hidden="true" />
            <span>Personal Info</span>
          </TabsTrigger>
          {isAdmin && (
            <TabsTrigger value="team" className="gap-2">
              <Users size={15} aria-hidden="true" />
              <span>Team Management</span>
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="personal">
          <PersonalInfoSection key={currentUser?.id ?? 'anonymous'} currentUser={currentUser} />
        </TabsContent>

        {isAdmin && (
          <TabsContent value="team">
            <TeamSection />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
