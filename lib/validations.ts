import { z } from 'zod';

export const profileSchema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  linkedin_url: z
    .string()
    .url('Must be a valid URL')
    .refine(
      (url) => url.includes('linkedin.com'),
      'Must be a LinkedIn URL'
    ),
  interests: z.array(z.string()),
  section_id: z.string().min(1, 'Section ID is required'),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
