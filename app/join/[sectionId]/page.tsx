'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

import { AuthForm } from '@/components/auth-form';
import { ProfileForm } from '@/components/profile-form';
import { createClient } from '@/lib/supabase/client';

export default function JoinSection() {
  const params = useParams();
  const router = useRouter();
  const sectionId = params.sectionId as string;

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
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Join Section {sectionId}</h1>
          <p className="text-muted-foreground">
            {isAuthenticated
              ? 'Complete your profile to join the directory'
              : 'Sign in to get started'}
          </p>
        </div>

        {isAuthenticated ? (
          <ProfileForm
            sectionId={sectionId}
            onSuccess={handleProfileSuccess}
          />
        ) : (
          <AuthForm onSuccess={checkAuth} />
        )}
      </div>
    </div>
  );
}
