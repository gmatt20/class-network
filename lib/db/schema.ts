import { pgTable, text, timestamp, uuid, index } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

// ================================================
// PROFILES TABLE
// ================================================

export const profiles = pgTable(
  'profiles',
  {
    // Primary key - references auth.users
    // Note: The FK to auth.users will be added via custom SQL migration
    id: uuid('id').primaryKey(),
    
    // User information
    fullName: text('full_name').notNull(),
    linkedinUrl: text('linkedin_url').notNull(),
    
    // User interests (array of text)
    interests: text('interests').array().default(sql`'{}'::text[]`).notNull(),
    
    // Section and role
    sectionId: text('section_id').notNull(),
    role: text('role').notNull().default('student').$type<'instructor' | 'ta' | 'student'>(),
    
    // Optional avatar
    avatarUrl: text('avatar_url'),
    
    // Timestamps
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    // Indexes for performance
    sectionIdIdx: index('idx_profiles_section_id').on(table.sectionId),
    roleIdx: index('idx_profiles_role').on(table.role),
    fullNameIdx: index('idx_profiles_full_name').on(table.fullName),
    roleSectionIdx: index('idx_profiles_role_section').on(table.role, table.sectionId),
    avatarUrlIdx: index('idx_profiles_avatar_url').on(table.avatarUrl),
  })
);

// ================================================
// TYPE EXPORTS
// ================================================

export type Profile = typeof profiles.$inferSelect;
export type NewProfile = typeof profiles.$inferInsert;

// ================================================
// HELPER TYPES FOR APPLICATION USE
// ================================================

export type ProfileRole = 'instructor' | 'ta' | 'student';

export type ProfileWithStats = Profile & {
  totalInSection?: number;
  completionPercentage?: number;
};

export type SectionStats = {
  sectionId: string;
  totalProfiles: number;
  studentCount: number;
  instructorCount: number;
  taCount: number;
};

export type PopularInterest = {
  interest: string;
  count: number;
};
