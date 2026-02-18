export type Profile = {
  id: string;
  full_name: string;
  linkedin_url: string;
  interests: string[];
  section_id: string;
  role: 'instructor' | 'ta' | 'student';
  updated_at: string;
};
