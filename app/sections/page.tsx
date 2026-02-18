import { getActiveSections } from '@/lib/db/section-queries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionCard } from '@/components/section-card';

export default async function SectionsPage() {
  const sections = await getActiveSections();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Section Codes</h1>
          <p className="text-muted-foreground text-lg">
            Share these links with students to join their respective sections
          </p>
        </div>

        {/* Instructions Card */}
        <Card className="border-primary/20 bg-white/80 backdrop-blur">
          <CardHeader>
            <CardTitle>How to Use Section Codes</CardTitle>
            <CardDescription>
              Each section has a unique join link that automatically assigns students to the correct section
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold text-primary shrink-0">
                1
              </div>
              <div>
                <p className="font-medium">Share the link</p>
                <p className="text-sm text-muted-foreground">
                  Send students the unique join link for their section
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold text-primary shrink-0">
                2
              </div>
              <div>
                <p className="font-medium">Students sign in</p>
                <p className="text-sm text-muted-foreground">
                  They'll receive a magic link via email (no password needed)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold text-primary shrink-0">
                3
              </div>
              <div>
                <p className="font-medium">Complete profile</p>
                <p className="text-sm text-muted-foreground">
                  Students add their LinkedIn URL and interests
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sections Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => (
            <SectionCard key={section.id} section={section} />
          ))}
        </div>

        {sections.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No active sections found. Create sections using the database or API.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
