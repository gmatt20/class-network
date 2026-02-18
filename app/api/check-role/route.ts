import { NextResponse } from 'next/server';
import { checkIsAdminOrInstructor } from '@/lib/auth-helpers';

export async function GET() {
  try {
    const isAdmin = await checkIsAdminOrInstructor();
    return NextResponse.json({ isAdmin });
  } catch (error) {
    return NextResponse.json({ isAdmin: false });
  }
}
