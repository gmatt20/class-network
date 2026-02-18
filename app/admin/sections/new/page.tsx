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
import { SectionFormClient } from './form-client';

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
        <SectionFormClient action={createSectionAction} />

        {/* Help Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">💡 Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Section codes are auto-generated UUIDs for security</p>
            <p>• Students use join links: <code className="bg-muted px-2 py-0.5 rounded">/join/[generated-code]</code></p>
            <p>• Inactive sections won't accept new students but keep existing data</p>
            <p>• You can share the join link from the admin dashboard after creation</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
