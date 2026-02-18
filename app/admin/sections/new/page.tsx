import { redirect } from 'next/navigation';
import { ArrowLeft, Plus } from 'lucide-react';
import { requireAdminOrInstructor } from '@/lib/auth-helpers';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import Link from 'next/link';
import { createSectionAction } from './actions';

export default async function NewSectionPage() {
  try {
    await requireAdminOrInstructor();
  } catch {
    redirect('/');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/admin">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Create New Section</h1>
            <p className="text-muted-foreground">
              Add a new section for students to join
            </p>
          </div>
        </div>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>Section Details</CardTitle>
            <CardDescription>
              Fill in the information for the new section
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={createSectionAction} className="space-y-6">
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

              {/* Section Code */}
              <div className="space-y-2">
                <Label htmlFor="code">Section Code *</Label>
                <Input
                  id="code"
                  name="code"
                  placeholder="fall-2024-mwf"
                  required
                  pattern="[a-z0-9-]+"
                />
                <p className="text-xs text-muted-foreground">
                  Unique code for join links (lowercase, numbers, hyphens only)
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

        {/* Help Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">💡 Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Section codes are used in join URLs: <code className="bg-muted px-2 py-0.5 rounded">/join/your-code</code></p>
            <p>• Keep codes short and memorable (e.g., "spring-24", "section-a")</p>
            <p>• Inactive sections won't accept new students but keep existing data</p>
            <p>• You can share the join link from the admin dashboard after creation</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
