import { eq, and, desc, asc } from 'drizzle-orm';
import { db } from './index';
import { sections, type Section } from './schema';

// ================================================
// SECTION QUERIES
// ================================================

/**
 * Get all active sections
 */
export async function getActiveSections(): Promise<Section[]> {
  return db
    .select()
    .from(sections)
    .where(eq(sections.active, true))
    .orderBy(asc(sections.name));
}

/**
 * Get all sections (including inactive)
 */
export async function getAllSections(): Promise<Section[]> {
  return db
    .select()
    .from(sections)
    .orderBy(asc(sections.name));
}

/**
 * Get section by code
 */
export async function getSectionByCode(code: string): Promise<Section | null> {
  const result = await db
    .select()
    .from(sections)
    .where(eq(sections.code, code.toLowerCase()))
    .limit(1);
  
  return result[0] || null;
}

/**
 * Get section by ID
 */
export async function getSectionById(id: string): Promise<Section | null> {
  const result = await db
    .select()
    .from(sections)
    .where(eq(sections.id, id))
    .limit(1);
  
  return result[0] || null;
}

/**
 * Check if section code exists and is active
 */
export async function isValidSectionCode(code: string): Promise<boolean> {
  const result = await db
    .select({ id: sections.id })
    .from(sections)
    .where(and(
      eq(sections.code, code.toLowerCase()),
      eq(sections.active, true)
    ))
    .limit(1);

  return result.length > 0;
}

// ================================================
// SECTION MUTATIONS
// ================================================

/**
 * Create a new section
 */
export async function createSection(data: {
  id?: string;
  code: string;
  name: string;
  description?: string;
  instructor?: string;
  ta?: string;
  active?: boolean;
  createdBy?: string;
}): Promise<Section> {
  const result = await db
    .insert(sections)
    .values({
      id: data.id,
      code: data.code.toLowerCase(),
      name: data.name,
      description: data.description,
      instructor: data.instructor,
      ta: data.ta,
      active: data.active ?? true,
      createdBy: data.createdBy,
    })
    .returning();

  return result[0];
}

/**
 * Update section
 */
export async function updateSection(
  id: string,
  data: Partial<{
    code: string;
    name: string;
    description: string;
    instructor: string;
    ta: string;
    active: boolean;
  }>
): Promise<Section | null> {
  const result = await db
    .update(sections)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(sections.id, id))
    .returning();

  return result[0] || null;
}

/**
 * Delete section (soft delete by setting active to false)
 */
export async function deactivateSection(id: string): Promise<Section | null> {
  return updateSection(id, { active: false });
}

/**
 * Permanently delete section
 */
export async function deleteSection(id: string): Promise<void> {
  await db.delete(sections).where(eq(sections.id, id));
}
