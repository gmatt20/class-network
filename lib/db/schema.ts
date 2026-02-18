import { pgTable, text, timestamp, uuid, index, boolean, pgEnum } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

// ================================================
// ENUMS
// ================================================

export const userRoleEnum = pgEnum('user_role', ['admin', 'instructor', 'ta', 'student']);

// ================================================
// USER ROLES TABLE
// ================================================

export const userRoles = pgTable(
  'user_roles',
  {
    // References auth.users
    userId: uuid('user_id').primaryKey(),
    
    // Role assignment
    role: userRoleEnum('role').notNull().default('student'),
    
    // Timestamps
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    roleIdx: index('idx_user_roles_role').on(table.role),
  })
);

// ================================================
// SECTIONS TABLE
// ================================================

export const sections = pgTable(
  'sections',
  {
    // UUID primary key
    id: uuid('id').primaryKey().defaultRandom(),
    
    // Section code (e.g., "section-a", "fall-2024-mwf-10am")
    code: text('code').notNull().unique(),
    
    // Display name
    name: text('name').notNull(),
    
    // Optional description (schedule, etc.)
    description: text('description'),
    
    // Staff information
    instructor: text('instructor'),
    ta: text('ta'),
    
    // Created by (instructor/admin)
    createdBy: uuid('created_by'),
    
    // Active status
    active: boolean('active').notNull().default(true),
    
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
    codeIdx: index('idx_sections_code').on(table.code),
    activeIdx: index('idx_sections_active').on(table.active),
    createdByIdx: index('idx_sections_created_by').on(table.createdBy),
  })
);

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
    
    // Section - now references sections table by code
    sectionCode: text('section_code').notNull(),
    
    // Role (deprecated - use user_roles table instead, but kept for backwards compatibility)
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
    sectionCodeIdx: index('idx_profiles_section_code').on(table.sectionCode),
    roleIdx: index('idx_profiles_role').on(table.role),
    fullNameIdx: index('idx_profiles_full_name').on(table.fullName),
    roleSectionIdx: index('idx_profiles_role_section').on(table.role, table.sectionCode),
    avatarUrlIdx: index('idx_profiles_avatar_url').on(table.avatarUrl),
  })
);

// ================================================
// TYPE EXPORTS
// ================================================

export type UserRole = typeof userRoles.$inferSelect;
export type NewUserRole = typeof userRoles.$inferInsert;

export type Section = typeof sections.$inferSelect;
export type NewSection = typeof sections.$inferInsert;

export type Profile = typeof profiles.$inferSelect;
export type NewProfile = typeof profiles.$inferInsert;

// ================================================
// HELPER TYPES FOR APPLICATION USE
// ================================================

export type ProfileRole = 'instructor' | 'ta' | 'student';
export type SystemRole = 'admin' | 'instructor' | 'ta' | 'student';

export type ProfileWithStats = Profile & {
  totalInSection?: number;
  completionPercentage?: number;
};

export type SectionStats = {
  sectionCode: string;
  totalProfiles: number;
  studentCount: number;
  instructorCount: number;
  taCount: number;
};

export type PopularInterest = {
  interest: string;
  count: number;
};

