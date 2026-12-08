import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.js';
import { Button } from '@/components/ui/button.js';
import { cn } from '@/lib/utils.js';
import type { User } from '@/types/user.type.js';

interface TeamMemberCardProps {
  member: User;
  isSelected: boolean;
  onSelect: (memberId: string) => void;
}

export function TeamMemberCard({ member, isSelected, onSelect }: TeamMemberCardProps) {
  const displayName = member.lastName ? `${member.name} ${member.lastName}` : member.name;

  const handleSelect = () => {
    onSelect(member.id);
  };

  return (
    <Card className={cn('transition-colors', isSelected && 'border-black')}>
      <CardHeader>
        <CardTitle>{displayName}</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{member.role}</span>
        <Button variant="outline" size="sm" onClick={handleSelect}>
          {isSelected ? 'Selected' : 'Select'}
        </Button>
      </CardContent>
    </Card>
  );
}
