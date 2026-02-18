import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  if (code) {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);
    
    await supabase.auth.exchangeCodeForSession(code);
  }

  // Redirect to the origin or a specific page
  return NextResponse.redirect(new URL('/', requestUrl.origin));
}
