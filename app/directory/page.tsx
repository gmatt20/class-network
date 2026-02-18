import { cookies } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { DirectoryView } from '@/components/directory-view';
import type { Profile } from '@/lib/types';

export const revalidate = 0; // Always fetch fresh data

async function getProfiles(): Promise<Profile[]> {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);
  
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('role', { ascending: true })
    .order('full_name', { ascending: true });

  if (error) {
    console.error('Error fetching profiles:', error);
    return [];
  }

  return data || [];
}

export default async function DirectoryPage() {
  const profiles = await getProfiles();

  return (
    <div className="min-h-screen p-6 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-2">LinkedIn Directory</h1>
        <p className="text-muted-foreground">
          Connect with your classmates and instructors
        </p>
      </header>

      <DirectoryView profiles={profiles} />
    </div>
  );
}
