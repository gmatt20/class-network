'use client';

import { Copy, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Profile } from '@/lib/types';

interface ProfileCardProps {
  profile: Profile;
  isStaff?: boolean;
}

export function ProfileCard({ profile, isStaff = false }: ProfileCardProps) {
  const copyInviteMessage = () => {
    const msg = `Hi ${profile.full_name}, I'm in the Internship class with you. Let's connect!`;
    navigator.clipboard.writeText(msg);
    toast.success('Message copied! Paste it in the LinkedIn invite.');
  };

  return (
    <Card className={isStaff ? 'border-primary/50 bg-primary/5' : ''}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold truncate">{profile.full_name}</h3>
            {isStaff && (
              <p className="text-sm text-muted-foreground capitalize mt-1">
                {profile.role}
              </p>
            )}
          </div>
          <div className="flex gap-2 shrink-0">
            <Button
              size="icon"
              variant="ghost"
              onClick={copyInviteMessage}
              title="Copy invite message"
            >
              <Copy className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              asChild
            >
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                title="Visit LinkedIn profile"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </CardHeader>
      {profile.interests.length > 0 && (
        <CardContent className="pt-0">
          <div className="flex flex-wrap gap-2">
            {profile.interests.map((interest) => (
              <span
                key={interest}
                className="px-2 py-1 rounded-md text-xs bg-muted text-muted-foreground"
              >
                {interest}
              </span>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
