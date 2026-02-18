'use client';

import { useState } from 'react';
import { Copy, Check, ExternalLink, Users, Calendar, UserCheck, Edit } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Section } from '@/lib/db/schema';
import { toast } from 'sonner';
import Link from 'next/link';

interface SectionCardProps {
  section: Section;
  showEditButton?: boolean;
}

export function SectionCard({ section, showEditButton = false }: SectionCardProps) {
  const [copied, setCopied] = useState(false);
  
  const joinUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/join/${section.code}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(joinUrl);
      setCopied(true);
      toast.success('Link copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy link');
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow bg-white/80 backdrop-blur">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl">{section.name}</CardTitle>
            <CardDescription className="mt-1">
              Section Code: <code className="bg-muted px-2 py-0.5 rounded text-xs">{section.code}</code>
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {showEditButton && (
              <Link href={`/admin/sections/${section.id}/edit`}>
                <Button variant="ghost" size="icon" title="Edit section">
                  <Edit className="h-4 w-4" />
                </Button>
              </Link>
            )}
            <div className="bg-primary/10 p-2 rounded-full">
              <Users className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Section Details */}
        <div className="space-y-2 text-sm">
          {section.description && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4 shrink-0" />
              <span>{section.description}</span>
            </div>
          )}
          {section.instructor && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <UserCheck className="h-4 w-4 shrink-0" />
              <span>{section.instructor}</span>
            </div>
          )}
          {section.ta && (
            <div className="flex items-center gap-2 text-muted-foreground ml-6">
              <span>TA: {section.ta}</span>
            </div>
          )}
          {!section.active && (
            <div className="text-orange-600 font-medium text-sm">
              ⚠️ Inactive
            </div>
          )}
        </div>

        {/* Join URL */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">Join Link</label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={joinUrl}
              readOnly
              className="flex-1 px-3 py-2 text-sm bg-muted rounded-md border border-border truncate"
            />
            <Button
              size="icon"
              variant="outline"
              onClick={copyToClipboard}
              title="Copy link"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            variant="default"
            className="flex-1"
            onClick={copyToClipboard}
          >
            <Copy className="mr-2 h-4 w-4" />
            Copy Link
          </Button>
          <Button
            variant="outline"
            size="icon"
            asChild
          >
            <a href={joinUrl} target="_blank" rel="noopener noreferrer" title="Open in new tab">
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
