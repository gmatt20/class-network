'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Plus, RefreshCw, Copy, Check } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

// Generate UUID v4 on the frontend
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

interface SectionFormClientProps {
  action: (formData: FormData) => Promise<void>;
}

export function SectionFormClient({ action }: SectionFormClientProps) {
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);

  // Generate initial UUID on mount
  useEffect(() => {
    setCode(generateUUID());
  }, []);

  const regenerateCode = () => {
    const newCode = generateUUID();
    setCode(newCode);
    toast.success('New section code generated');
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success('Code copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy code');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Section Details</CardTitle>
        <CardDescription>
          Fill in the information for the new section
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="space-y-6">
          {/* Section Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Section Name *</Label>
            <Input
              id="name"
              name="name"
              placeholder="Fall 2024 - MWF"
              required
            />
            <p className="text-xs text-muted-foreground">
              Display name for the section
            </p>
          </div>

          {/* Section Code (Auto-generated) */}
          <div className="space-y-2">
            <Label htmlFor="code">Section Code (Auto-generated)</Label>
            <div className="flex gap-2">
              <Input
                id="code"
                name="code"
                value={code}
                readOnly
                className="font-mono text-sm"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={regenerateCode}
                title="Generate new code"
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={copyCode}
                title="Copy code"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Unique UUID for secure join links
            </p>
          </div>

          {/* Instructor */}
          <div className="space-y-2">
            <Label htmlFor="instructor">Instructor Name *</Label>
            <Input
              id="instructor"
              name="instructor"
              placeholder="Dr. Smith"
              required
            />
          </div>

          {/* TA (Optional) */}
          <div className="space-y-2">
            <Label htmlFor="ta">Teaching Assistant</Label>
            <Input
              id="ta"
              name="ta"
              placeholder="Jane Doe (optional)"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Additional details about this section..."
              rows={3}
            />
          </div>

          {/* Active Toggle */}
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="space-y-0.5">
              <Label htmlFor="active" className="text-base">
                Active Section
              </Label>
              <p className="text-sm text-muted-foreground">
                Students can join active sections
              </p>
            </div>
            <Switch id="active" name="active" defaultChecked />
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Link href="/admin" className="flex-1">
              <Button type="button" variant="outline" className="w-full">
                Cancel
              </Button>
            </Link>
            <Button type="submit" className="flex-1">
              <Plus className="mr-2 h-4 w-4" />
              Create Section
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
