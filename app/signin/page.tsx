import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AdminAuthForm } from '@/components/admin-auth-form';
import { Shield, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6 flex items-center justify-center">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-6">
        {/* Sign In Card */}
        <Card className="flex flex-col justify-center">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-primary/10 p-3 rounded-full">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl">Admin Sign In</CardTitle>
                <CardDescription>
                  For instructors and administrators
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <AdminAuthForm />
          </CardContent>
        </Card>

        {/* Student Info Card */}
        <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-primary/20">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-primary/10 p-3 rounded-full">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl">Are you a student?</CardTitle>
                <CardDescription>
                  Use your section's join link
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Students should sign in through their section-specific join link provided by their instructor.
              </p>
              
              <div className="bg-white/50 backdrop-blur p-4 rounded-lg border border-primary/10">
                <p className="text-sm font-medium mb-2">Example join links:</p>
                <ul className="text-sm text-muted-foreground space-y-1 font-mono">
                  <li>• /join/fall-2024-mwf</li>
                  <li>• /join/section-a</li>
                  <li>• /join/spring-24</li>
                </ul>
              </div>

              <div className="pt-4">
                <Link href="/sections">
                  <Button variant="outline" className="w-full">
                    View Section Codes
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t">
              <p className="text-xs text-muted-foreground">
                💡 <strong>Don't have a join link?</strong> Contact your instructor to get your section's unique code.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
