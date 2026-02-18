-- ================================================
-- SEED DATA FOR SECTIONS
-- ================================================
-- Create initial sections for the application

INSERT INTO sections (code, name, description, instructor, ta, active) VALUES
  ('section-a', 'Section A', 'Monday/Wednesday 10:00 AM - 11:30 AM', 'Dr. Sarah Johnson', 'Michael Chen', true),
  ('section-b', 'Section B', 'Tuesday/Thursday 2:00 PM - 3:30 PM', 'Dr. Sarah Johnson', 'Emily Rodriguez', true),
  ('section-c', 'Section C', 'Monday/Wednesday 2:00 PM - 3:30 PM', 'Dr. Mark Thompson', NULL, true),
  ('fall-2024-mwf', 'Fall 2024 MWF', 'Monday/Wednesday/Friday 9:00 AM - 10:00 AM', 'Prof. Jennifer Lee', 'Alex Kim', true),
  ('spring-2025-tth', 'Spring 2025 TTH', 'Tuesday/Thursday 1:00 PM - 2:30 PM', 'Prof. Robert Martinez', 'Jordan Taylor', true)
ON CONFLICT (code) DO NOTHING;

-- Verify the data
SELECT code, name, instructor, active FROM sections ORDER BY name;
