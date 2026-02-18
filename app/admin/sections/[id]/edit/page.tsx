import { redirect } from 'next/navigation';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import { requireAdminOrInstructor } from '@/lib/auth-helpers';
import { getSectionById } from '@/lib/db/section-queries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import Link from 'next/link';
import { updateSectionAction, deleteSectionAction } from './actions';

export default async function EditSectionPage({
  params,
}: {
  params: { id: string };
}) {
  try {
    await requireAdminOrInstructor();
  } catch {
    redirect('/');
  }

  const section = await getSectionById(params.id);

  if (!section) {
    redirect('/admin');
  }

  const updateWithId = updateSectionAction.bind(null, params.id);
  const deleteWithId = deleteSectionAction.bind(null, params.id);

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
            <h1 className="text-3xl font-bold">Edit Section</h1>
            <p className="text-muted-foreground">
              Update section details
            </p>
          </div>
        </div>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>Section Details</CardTitle>
            <CardDescription>
              Modify the information for this section
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={updateWithId} className="space-y-6">
              {/* Section Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Section Name *</Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={section.name}
                  placeholder="Fall 2024 - MWF"
                  required
                />
              </div>

              {/* Section Code */}
              <div className="space-y-2">
                <Label htmlFor="code">Section Code *</Label>
                <Input
                  id="code"
                  name="code"
                  defaultValue={section.code}
                  placeholder="fall-2024-mwf"
                  required
                  pattern="[a-z0-9-]+"
                />
                <p className="text-xs text-muted-foreground">
                  ⚠️ Changing the code will break existing join links
                </p>
              </div>

              {/* Instructor */}
              <div className="space-y-2">
                <Label htmlFor="instructor">Instructor Name *</Label>
                <Input
                  id="instructor"
                  name="instructor"
                  defaultValue={section.instructor || ''}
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
                  defaultValue={section.ta || ''}
                  placeholder="Jane Doe (optional)"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  defaultValue={section.description || ''}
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
                <Switch 
                  id="active" 
                  name="active" 
                  defaultChecked={section.active} 
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-4">
                <Link href="/admin" className="flex-1">
                  <Button type="button" variant="outline" className="w-full">
                    Cancel
                  </Button>
                </Link>
                <Button type="submit" className="flex-1">
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">Danger Zone</CardTitle>
            <CardDescription>
              Irreversible actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={deleteWithId}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Delete Section</p>
                  <p className="text-sm text-muted-foreground">
                    Permanently remove this section and all associated data
                  </p>
                </div>
                <Button type="submit" variant="destructive" size="sm">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
