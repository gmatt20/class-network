# GCA LinkedIn Directory

A professional directory application for 300+ students built with Next.js, Supabase, Drizzle ORM, and shadcn/ui.

## Features

- 🔒 **Secure**: Row-level security ensures users can only edit their own profiles
- 👥 **Role-Based Access**: Admin/instructor dashboard for section management
- 📋 **Organized**: Staff pinned at top, students grouped by section
- 🎯 **Section Codes**: Unique codes for each section with one-click sharing
- 🤝 **Connected**: One-click to copy LinkedIn connection messages
- ✨ **Professional**: Beautiful UI with shadcn/ui components
- 🔐 **Passwordless Auth**: Magic link authentication via Supabase

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: PostgreSQL (Supabase)
- **ORM**: Drizzle ORM
- **Auth**: Supabase Auth
- **UI**: shadcn/ui + Tailwind CSS
- **Icons**: Lucide React
- **Validation**: Zod
- **Forms**: React Hook Form

## Setup

### 1. Clone and Install

```bash
pnpm install
```

### 2. Environment Variables

Create a `.env.local` file:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
DATABASE_URL=postgresql://postgres:[password]@db.[project-id].supabase.co:5432/postgres
```

Get these values from your Supabase project settings.

### 3. Database Setup

#### Option A: Push Schema (Development)

```bash
pnpm db:push
```

This will create all tables and constraints defined in `lib/db/schema.ts`.

#### Option B: Run Migrations (Production)

```bash
pnpm db:generate  # Generate migration files
pnpm db:migrate   # Apply migrations
```

#### Apply RLS Policies

After pushing/migrating, run the RLS policies in Supabase SQL Editor:

```bash
# Copy and run in Supabase SQL Editor:
drizzle/rls_policies.sql
```

This script:
- Adds foreign key constraint to `auth.users`
- Enables Row Level Security
- Creates policies for secure data access
- Adds automatic timestamp updates

#### Seed Initial Data

```bash
# Run in Supabase SQL Editor:
drizzle/seed_sections.sql
```

This creates sample sections with unique codes.

### 4. Assign Admin/Instructor Roles

After initial users sign up, assign roles using the SQL script:

```bash
# Modify and run in Supabase SQL Editor:
drizzle/assign_roles.sql
```

Example:
```sql
-- Find user ID
SELECT id, email FROM auth.users WHERE email = 'instructor@example.com';

-- Assign instructor role
INSERT INTO user_roles (user_id, role)
VALUES ('user-uuid-here', 'instructor')
ON CONFLICT (user_id)
DO UPDATE SET role = 'instructor', updated_at = NOW();
```

### 5. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── admin/              # Admin dashboard (protected)
│   ├── auth/callback/      # OAuth callback handler
│   ├── directory/          # Main directory view
│   ├── join/[sectionId]/   # Section-specific onboarding
│   ├── sections/           # Section codes overview
│   └── page.tsx            # Landing page
├── components/
│   ├── ui/                 # shadcn components
│   ├── auth-form.tsx       # Magic link authentication
│   ├── profile-form.tsx    # Profile creation/editing
│   ├── profile-card.tsx    # Individual profile card
│   ├── section-card.tsx    # Section code display
│   └── directory-view.tsx  # Staff + student sections
├── lib/
│   ├── db/
│   │   ├── schema.ts       # Drizzle schemas
│   │   ├── queries.ts      # Profile queries
│   │   ├── section-queries.ts  # Section queries
│   │   └── role-queries.ts     # Role management
│   ├── supabase/           # Supabase clients (SSR)
│   ├── auth-helpers.ts     # Server-side auth utilities
│   ├── validations.ts      # Zod schemas
│   └── utils.ts            # Utility functions
└── drizzle/
    ├── migrations/         # Generated migration files
    ├── rls_policies.sql    # Row Level Security policies
    ├── seed_sections.sql   # Sample section data
    └── assign_roles.sql    # Role assignment script
```

## Usage

### For Students

1. Visit `/join/[section-code]` with the code provided by your instructor
2. Sign in with your email (magic link)
3. Complete your profile with LinkedIn URL and interests
4. View everyone in `/directory`

### For Instructors/Admins

1. Sign up and have an admin assign your role
2. Access `/admin` to view the admin dashboard
3. View section codes, stats, and manage sections
4. Share section join links with students

## Database Scripts

```bash
# Generate migration from schema changes
pnpm db:generate

# Push schema directly to database (dev)
pnpm db:push

# Apply migrations (production)
pnpm db:migrate

# Open Drizzle Studio to browse data
pnpm db:studio
```

## Key Features Explained

### Role-Based Access Control

Four user roles with different permissions:
- **Admin**: Full access to all features
- **Instructor**: Can manage sections and view dashboard
- **TA**: Teaching assistant privileges
- **Student**: Can join sections and manage own profile

Use `requireAdminOrInstructor()` in server components to protect routes.

### Row Level Security (RLS)

The app uses Supabase RLS policies to ensure:
- Anyone can view all profiles
- Users can only create/update their own profile
- Secure role-based access to admin features

### Section Management

Each section has:
- Unique UUID identifier
- User-friendly code (e.g., "fall-2024-mwf")
- Instructor/TA assignments
- Active/inactive status
- Student enrollment tracking

### Connection Helper

The "Copy invite message" button generates a personalized LinkedIn connection request:
```
Hi [Name], I'm in the Internship class with you. Let's connect!
```

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Run database migrations
5. Deploy!

## License

MIT

