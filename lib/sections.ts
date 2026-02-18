// Section utilities - now powered by database queries
// Import database queries
import type { Section } from './db/schema';

// Re-export Section type from schema
export type { Section as SectionConfig } from './db/schema';

/**
 * These functions are now wrappers around database queries
 * Import from @/lib/db/section-queries for direct database access
 */

// Note: These functions should be used in server components or API routes
// For client components, create API routes that call these functions

export { 
  getActiveSections,
  getAllSections, 
  getSectionByCode as getSection,
  isValidSectionCode as isValidSection,
} from './db/section-queries';

/**
 * Format section code for display
 * This can be used client-side
 */
export function formatSectionCode(code: string, section?: Section): string {
  return section ? section.name : code;
}

