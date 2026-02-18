import { eq } from 'drizzle-orm';
import { db } from './index';
import { userRoles, type UserRole, type SystemRole } from './schema';

// ================================================
// ROLE QUERIES
// ================================================

/**
 * Get user role by ID
 */
export async function getUserRole(userId: string): Promise<SystemRole | null> {
  const result = await db
    .select()
    .from(userRoles)
    .where(eq(userRoles.userId, userId))
    .limit(1);
  
  return result[0]?.role || null;
}

/**
 * Check if user has a specific role
 */
export async function hasRole(userId: string, role: SystemRole): Promise<boolean> {
  const userRole = await getUserRole(userId);
  return userRole === role;
}

/**
 * Check if user is admin or instructor
 */
export async function isAdminOrInstructor(userId: string): Promise<boolean> {
  const role = await getUserRole(userId);
  return role === 'admin' || role === 'instructor';
}

/**
 * Check if user is instructor, TA, or admin
 */
export async function isStaff(userId: string): Promise<boolean> {
  const role = await getUserRole(userId);
  return role === 'admin' || role === 'instructor' || role === 'ta';
}

/**
 * Get all users with a specific role
 */
export async function getUsersByRole(role: SystemRole): Promise<UserRole[]> {
  return db
    .select()
    .from(userRoles)
    .where(eq(userRoles.role, role));
}

// ================================================
// ROLE MUTATIONS
// ================================================

/**
 * Assign role to user
 */
export async function assignRole(userId: string, role: SystemRole): Promise<UserRole> {
  const result = await db
    .insert(userRoles)
    .values({
      userId,
      role,
    })
    .onConflictDoUpdate({
      target: userRoles.userId,
      set: {
        role,
        updatedAt: new Date(),
      },
    })
    .returning();

  return result[0];
}

/**
 * Remove user role (defaults to student)
 */
export async function removeRole(userId: string): Promise<UserRole> {
  return assignRole(userId, 'student');
}

/**
 * Get or create user role (defaults to student if not exists)
 */
export async function getOrCreateUserRole(userId: string): Promise<SystemRole> {
  let role = await getUserRole(userId);
  
  if (!role) {
    // Create default student role
    await assignRole(userId, 'student');
    role = 'student';
  }
  
  return role;
}
