-- ================================================
-- MANUAL ADMIN EMAIL APPROVAL SCRIPT
-- ================================================
-- Use this script to pre-approve emails for admin/instructor access
-- These users will be able to sign up with email/password at /signin

-- Step 1: First, the user needs to sign up at /signin
-- They'll see an error if not pre-approved

-- Step 2: After they try to sign up, find their user ID
SELECT id, email, created_at 
FROM auth.users 
WHERE email = 'admin@example.com';
-- Copy the user ID (UUID)

-- Step 3: Add them to user_roles with admin or instructor role
-- Replace 'user-uuid-here' with the actual UUID from Step 2

-- For Admin:
INSERT INTO user_roles (user_id, role, created_at, updated_at)
VALUES ('user-uuid-here', 'admin', NOW(), NOW())
ON CONFLICT (user_id)
DO UPDATE SET role = 'admin', updated_at = NOW();

-- For Instructor:
INSERT INTO user_roles (user_id, role, created_at, updated_at)
VALUES ('user-uuid-here', 'instructor', NOW(), NOW())
ON CONFLICT (user_id)
DO UPDATE SET role = 'instructor', updated_at = NOW();

-- ================================================
-- ALTERNATIVE: Pre-approve before signup
-- ================================================
-- If you want to approve someone BEFORE they sign up:

-- 1. You need their future user_id (which won't exist yet)
-- 2. Easier workflow: Let them try to sign up, it will fail, 
--    then you add their email's user_id to user_roles, 
--    then they can sign in

-- ================================================
-- VIEW ALL APPROVED EMAILS
-- ================================================
SELECT 
  au.email,
  ur.role,
  ur.created_at,
  ur.updated_at
FROM user_roles ur
JOIN auth.users au ON ur.user_id = au.id
WHERE ur.role IN ('admin', 'instructor')
ORDER BY ur.role, au.email;

-- ================================================
-- REMOVE ADMIN ACCESS
-- ================================================
-- To revoke admin/instructor access:
UPDATE user_roles 
SET role = 'student', updated_at = NOW()
WHERE user_id = 'user-uuid-here';

-- Or delete completely:
-- DELETE FROM user_roles WHERE user_id = 'user-uuid-here';
