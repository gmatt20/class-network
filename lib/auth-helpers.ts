import { cookies } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { getUserRole, isAdminOrInstructor } from '@/lib/db/role-queries';
import type { SystemRole } from '@/lib/db/schema';

/**
 * Get current authenticated user
 */
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);
  
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error || !user) {
    return null;
  }
  
  return user;
}

/**
 * Get current user's role
 */
export async function getCurrentUserRole(): Promise<SystemRole | null> {
  const user = await getCurrentUser();
  
  if (!user) {
    return null;
  }
  
  return getUserRole(user.id);
}

/**
 * Require authentication (throws if not authenticated)
 */
export async function requireAuth() {
  const user = await getCurrentUser();
  
  if (!user) {
    throw new Error('Authentication required');
  }
  
  return user;
}

/**
 * Require admin or instructor role
 */
export async function requireAdminOrInstructor() {
  const user = await requireAuth();
  const hasPermission = await isAdminOrInstructor(user.id);
  
  if (!hasPermission) {
    throw new Error('Insufficient permissions');
  }
  
  return user;
}

/**
 * Check if current user is admin or instructor
 */
export async function checkIsAdminOrInstructor(): Promise<boolean> {
  const user = await getCurrentUser();
  
  if (!user) {
    return false;
  }
  
  return isAdminOrInstructor(user.id);
}
