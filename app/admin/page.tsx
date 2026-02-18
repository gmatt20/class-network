import { redirect } from 'next/navigation';
import { Shield, Users, Code2, Plus } from 'lucide-react';
import { requireAdminOrInstructor } from '@/lib/auth-helpers';
import { getAllSections } from '@/lib/db/section-queries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SectionCard } from '@/components/section-card';
import Link from 'next/link';

export default async function AdminPage() {
  try {
    // Require admin or instructor role
    await requireAdminOrInstructor();
    
    const sections = await getAllSections();
    const activeSections = sections.filter(s => s.active);
    const inactiveSections = sections.filter(s => !s.active);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-3 rounded-full">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl font-bold">Admin Dashboard</h1>
                <p className="text-muted-foreground">
                  Manage sections and student enrollment
                </p>
              </div>
            </div>
            <Link href="/admin/sections/new">
              <Button size="lg">
                <Plus className="mr-2 h-5 w-5" />
                Create Section
              </Button>
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Sections
                </CardTitle>
                <Code2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{sections.length}</div>
                <p className="text-xs text-muted-foreground">
                  {activeSections.length} active
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Active Sections
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{activeSections.length}</div>
                <p className="text-xs text-muted-foreground">
                  Accepting students
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/sections">
                  <Button variant="outline" className="w-full text-sm">
                    View Section Links
                  </Button>
                </Link>
                <Link href="/directory">
                  <Button variant="outline" className="w-full text-sm">
                    View Directory
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Active Sections */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Active Sections</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeSections.map((section) => (
                <SectionCard key={section.id} section={section} showEditButton={true} />
              ))}
            </div>
            {activeSections.length === 0 && (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  No active sections. Run the seed SQL to create initial sections.
                </CardContent>
              </Card>
            )}
          </div>

          {/* Inactive Sections */}
          {inactiveSections.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4 text-muted-foreground">
                Inactive Sections
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-60">
                {inactiveSections.map((section) => (
                  <SectionCard key={section.id} section={section} showEditButton={true} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    // User is not authenticated or doesn't have permission
    redirect('/');
  }
}
