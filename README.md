# GCA LinkedIn Directory

A professional directory application for 300+ students built with Next.js, Supabase, and shadcn/ui.

## Features

- 🔒 **Secure**: Row-level security ensures users can only edit their own profiles
- 📋 **Organized**: Staff pinned at top, students grouped by section
- 🤝 **Connected**: One-click to copy LinkedIn connection messages
- ✨ **Professional**: Beautiful UI with shadcn/ui components
- 🔐 **Passwordless Auth**: Magic link authentication via Supabase

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database & Auth**: Supabase
- **UI**: shadcn/ui + Tailwind CSS
- **Icons**: Lucide React
- **Validation**: Zod
- **Forms**: React Hook Form

## Setup

### 1. Clone and Install

```bash
pnpm install
```

### 2. Database Setup

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Run this SQL in the Supabase SQL Editor:

```sql
-- Create the Profiles Table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  linkedin_url text not null,
  interests text[] default '{}',
  section_id text not null,
  role text check (role in ('instructor', 'ta', 'student')) default 'student',
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table profiles enable row level security;

-- Policy: Public Read Access
create policy "Anyone can view the directory"
  on profiles for select
  using (true);

-- Policy: Personal Update Access
create policy "Users can only update their own record"
  on profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Policy: Personal Insert Access
create policy "Users can insert their own record"
  on profiles for insert
  with check (auth.uid() = id);
```

### 3. Environment Variables

Create a `.env.local` file:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Get these values from your Supabase project settings.

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── auth/callback/      # OAuth callback handler
│   ├── directory/          # Main directory view
│   ├── join/[sectionId]/   # Section-specific onboarding
│   └── page.tsx            # Landing page
├── components/
│   ├── ui/                 # shadcn components
│   ├── auth-form.tsx       # Magic link authentication
│   ├── profile-form.tsx    # Profile creation/editing
│   ├── profile-card.tsx    # Individual profile card
│   └── directory-view.tsx  # Staff + student sections
└── lib/
    ├── supabase.ts         # Supabase client
    ├── validations.ts      # Zod schemas
    └── utils.ts            # Utility functions
```

## Usage

### For Students

1. Visit `/join/[your-section-id]` (e.g., `/join/section-a`)
2. Sign in with your email (magic link)
3. Complete your profile with LinkedIn URL and interests
4. View everyone in `/directory`

### For Instructors/TAs

Same process, but set `role` to `'instructor'` or `'ta'` in the database directly. These profiles will be pinned at the top of the directory.

## Key Features Explained

### Row Level Security (RLS)

The app uses Supabase RLS policies to ensure:
- Anyone can view all profiles
- Users can only create/update their own profile
- No accidental deletion of other users' data

### Section-Based Routing

The `/join/[sectionId]` route automatically tags the student with their section, preventing them from joining the wrong section.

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
4. Deploy!

## License

MIT

