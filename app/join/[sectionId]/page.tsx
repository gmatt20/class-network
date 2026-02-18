'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Loader2, Users, Code2 } from 'lucide-react';

import { AuthForm } from '@/components/auth-form';
import { ProfileForm } from '@/components/profile-form';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function JoinSection() {
  const params = useParams();
  const router = useRouter();
  const sectionCode = params.sectionId as string;

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();

    const supabase = createClient();
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event: any, session: any) => {
        setIsAuthenticated(!!session);
        setIsLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const checkAuth = async () => {
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    setIsAuthenticated(!!session);
    setIsLoading(false);
  };

  const handleProfileSuccess = () => {
    router.push('/directory');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="w-full max-w-2xl space-y-6">
        {/* Section Info Card */}
        <Card className="border-primary/20 bg-white/80 backdrop-blur">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Code2 className="h-6 w-6" />
                  Section: {sectionCode}
                </CardTitle>
                <CardDescription className="text-base mt-1">
                  GCA LinkedIn Directory
                </CardDescription>
              </div>
              <div className="bg-primary/10 p-3 rounded-full">
                <Users className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Auth/Profile Form Card */}
        <div>
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold mb-2">
              {isAuthenticated ? 'Complete Your Profile' : 'Join the Directory'}
            </h1>
            <p className="text-muted-foreground">
              {isAuthenticated
                ? 'Add your information to connect with classmates'
                : 'Sign in with your email to get started'}
            </p>
          </div>

          {isAuthenticated ? (
            <ProfileForm
              sectionId={sectionCode}
              onSuccess={handleProfileSuccess}
            />
          ) : (
            <AuthForm onSuccess={checkAuth} />
          )}
        </div>
      </div>
    </div>
  );
}
