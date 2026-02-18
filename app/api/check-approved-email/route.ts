import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { sql } from 'drizzle-orm';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ approved: false, error: 'Email required' }, { status: 400 });
    }

    // Check if email exists in user_roles with admin or instructor role
    // We need to join with auth.users to check email
    const result = await db.execute(sql`
      SELECT ur.role 
      FROM user_roles ur
      JOIN auth.users au ON ur.user_id = au.id
      WHERE LOWER(au.email) = LOWER(${email})
      AND ur.role IN ('admin', 'instructor')
      LIMIT 1
    `);

    const approved = result.length > 0;

    return NextResponse.json({ approved });
  } catch (error) {
    console.error('Error checking approved email:', error);
    // If there's an error (like table doesn't exist yet), default to false
    return NextResponse.json({ approved: false });
  }
}
