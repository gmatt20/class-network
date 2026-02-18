-- ================================================
-- ROLE ASSIGNMENT SCRIPT
-- ================================================
-- Use this script to assign admin/instructor roles to initial users
-- Replace the email addresses with actual user emails after they sign up

-- Find user ID by email (example)
-- SELECT id FROM auth.users WHERE email = 'instructor@example.com';

-- Assign admin role to a user
-- INSERT INTO user_roles (user_id, role)
-- VALUES ('user-uuid-here', 'admin')
-- ON CONFLICT (user_id)
-- DO UPDATE SET role = 'admin', updated_at = NOW();

-- Example: Assign instructor role
-- INSERT INTO user_roles (user_id, role)
-- VALUES ('user-uuid-here', 'instructor')
-- ON CONFLICT (user_id)
-- DO UPDATE SET role = 'instructor', updated_at = NOW();

-- Example: Assign TA role
-- INSERT INTO user_roles (user_id, role)
-- VALUES ('user-uuid-here', 'ta')
-- ON CONFLICT (user_id)
-- DO UPDATE SET role = 'ta', updated_at = NOW();

-- ================================================
-- HELPER: View all user roles
-- ================================================
-- SELECT 
--   ur.user_id,
--   au.email,
--   ur.role,
--   ur.created_at,
--   ur.updated_at
-- FROM user_roles ur
-- JOIN auth.users au ON ur.user_id = au.id
-- ORDER BY ur.role, au.email;
