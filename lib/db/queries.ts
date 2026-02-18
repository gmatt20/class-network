import { eq, ilike, or, sql, desc, asc, count } from 'drizzle-orm';
import { db } from './index';
import { profiles, type Profile, type SectionStats, type PopularInterest } from './schema';

// ================================================
// PROFILE QUERIES
// ================================================

/**
 * Get all profiles ordered by role and name
 */
export async function getAllProfiles(): Promise<Profile[]> {
  return db
    .select()
    .from(profiles)
    .orderBy(
      sql`CASE ${profiles.role}
        WHEN 'instructor' THEN 1
        WHEN 'ta' THEN 2
        WHEN 'student' THEN 3
      END`,
      asc(profiles.fullName)
    );
}

/**
 * Get profile by user ID
 */
export async function getProfileById(userId: string): Promise<Profile | null> {
  const result = await db
    .select()
    .from(profiles)
    .where(eq(profiles.id, userId))
    .limit(1);
  
  return result[0] || null;
}

/**
 * Get profiles by section code
 */
export async function getProfilesBySection(sectionCode: string): Promise<Profile[]> {
  return db
    .select()
    .from(profiles)
    .where(eq(profiles.sectionCode, sectionCode))
    .orderBy(
      sql`CASE ${profiles.role}
        WHEN 'instructor' THEN 1
        WHEN 'ta' THEN 2
        WHEN 'student' THEN 3
      END`,
      asc(profiles.fullName)
    );
}

/**
 * Get all staff (instructors and TAs)
 */
export async function getStaffProfiles(): Promise<Profile[]> {
  return db
    .select()
    .from(profiles)
    .where(sql`${profiles.role} IN ('instructor', 'ta')`)
    .orderBy(
      sql`CASE ${profiles.role}
        WHEN 'instructor' THEN 1
        WHEN 'ta' THEN 2
      END`,
      asc(profiles.fullName)
    );
}

/**
 * Search profiles by name or interests
 */
export async function searchProfiles(searchTerm: string): Promise<Profile[]> {
  const searchPattern = `%${searchTerm}%`;
  
  return db
    .select()
    .from(profiles)
    .where(
      or(
        ilike(profiles.fullName, searchPattern),
        sql`array_to_string(${profiles.interests}, ',') ILIKE ${searchPattern}`
      )
    )
    .orderBy(asc(profiles.fullName));
}

/**
 * Get recently updated profiles
 */
export async function getRecentProfiles(limit: number = 50): Promise<Profile[]> {
  return db
    .select()
    .from(profiles)
    .orderBy(desc(profiles.updatedAt))
    .limit(limit);
}

// ================================================
// PROFILE MUTATIONS
// ================================================

/**
 * Create or update a profile
 */
export async function upsertProfile(data: {
  id: string;
  fullName: string;
  linkedinUrl: string;
  interests: string[];
  sectionCode: string;
  role?: 'instructor' | 'ta' | 'student';
  avatarUrl?: string;
}): Promise<Profile> {
  const result = await db
    .insert(profiles)
    .values({
      id: data.id,
      fullName: data.fullName,
      linkedinUrl: data.linkedinUrl,
      interests: data.interests,
      sectionCode: data.sectionCode,
      role: data.role || 'student',
      avatarUrl: data.avatarUrl,
    })
    .onConflictDoUpdate({
      target: profiles.id,
      set: {
        fullName: data.fullName,
        linkedinUrl: data.linkedinUrl,
        interests: data.interests,
        sectionCode: data.sectionCode,
        avatarUrl: data.avatarUrl,
        updatedAt: sql`NOW()`,
      },
    })
    .returning();

  return result[0];
}

/**
 * Update profile by ID
 */
export async function updateProfile(
  userId: string,
  data: Partial<{
    fullName: string;
    linkedinUrl: string;
    interests: string[];
    sectionCode: string;
    avatarUrl: string;
  }>
): Promise<Profile | null> {
  const result = await db
    .update(profiles)
    .set({
      ...data,
      updatedAt: sql`NOW()`,
    })
    .where(eq(profiles.id, userId))
    .returning();

  return result[0] || null;
}

/**
 * Delete profile by ID
 */
export async function deleteProfile(userId: string): Promise<boolean> {
  const result = await db
    .delete(profiles)
    .where(eq(profiles.id, userId))
    .returning();

  return result.length > 0;
}

// ================================================
// ANALYTICS QUERIES
// ================================================

/**
 * Get profile statistics by section
 */
export async function getSectionStats(): Promise<SectionStats[]> {
  const results = await db
    .select({
      sectionCode: profiles.sectionCode,
      totalProfiles: count(),
      studentCount: sql<number>`COUNT(*) FILTER (WHERE ${profiles.role} = 'student')`,
      instructorCount: sql<number>`COUNT(*) FILTER (WHERE ${profiles.role} = 'instructor')`,
      taCount: sql<number>`COUNT(*) FILTER (WHERE ${profiles.role} = 'ta')`,
    })
    .from(profiles)
    .groupBy(profiles.sectionCode)
    .orderBy(asc(profiles.sectionCode));

  return results.map(r => ({
    sectionCode: r.sectionCode,
    totalProfiles: Number(r.totalProfiles),
    studentCount: Number(r.studentCount),
    instructorCount: Number(r.instructorCount),
    taCount: Number(r.taCount),
  }));
}

/**
 * Get most popular interests
 */
export async function getPopularInterests(limit: number = 10): Promise<PopularInterest[]> {
  const results = await db.execute<{ interest: string; count: string }>(sql`
    SELECT 
      unnest(${profiles.interests}) as interest,
      COUNT(*) as count
    FROM ${profiles}
    WHERE array_length(${profiles.interests}, 1) > 0
    GROUP BY interest
    ORDER BY count DESC, interest ASC
    LIMIT ${limit}
  `);

  return results.map(r => ({
    interest: r.interest,
    count: Number(r.count),
  }));
}

/**
 * Check if profile exists
 */
export async function profileExists(userId: string): Promise<boolean> {
  const result = await db
    .select({ id: profiles.id })
    .from(profiles)
    .where(eq(profiles.id, userId))
    .limit(1);

  return result.length > 0;
}

/**
 * Get profile completion percentage
 */
export async function getProfileCompletion(userId: string): Promise<number> {
  const profile = await getProfileById(userId);
  
  if (!profile) return 0;

  let score = 0;
  const totalFields = 4;

  if (profile.fullName && profile.fullName.length > 0) score++;
  if (profile.linkedinUrl && profile.linkedinUrl.length > 0) score++;
  if (profile.interests && profile.interests.length > 0) score++;
  if (profile.sectionCode && profile.sectionCode.length > 0) score++;

  return Math.round((score / totalFields) * 100);
}

/**
 * Get total profile count
 */
export async function getTotalProfileCount(): Promise<number> {
  const result = await db
    .select({ count: count() })
    .from(profiles);

  return Number(result[0].count);
}
