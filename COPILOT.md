LinkedIn Directory App (Supabase Edition)

1. Project Vision
   A professional directory for 300+ students. Unlike a spreadsheet, this app ensures data integrity via Row Level Security (RLS) and provides a hierarchical UI that keeps instructors on top.

2. Technical Stack
   Framework: Next.js (App Router)

UI: Tailwind CSS + shadcn/ui (Accordions, Cards)

Database/Auth: Supabase

Validation: Zod

1. Database Schema & Security (PostgreSQL)
   The "Spreadsheet Killer" feature: RLS ensures users can only modify their own entries.

SQL

-- 1. Create the Profiles Table
create table profiles (
id uuid references auth.users on delete cascade primary key,
full_name text not null,
linkedin_url text not null,
interests text[] default '{}',
section_id text not null,
role text check (role in ('instructor', 'ta', 'student')) default 'student',
updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Row Level Security
alter table profiles enable row level security;

-- 3. Policy: Public Read Access
create policy "Anyone can view the directory"
on profiles for select
using (true);

-- 4. Policy: Personal Update Access (Prevents "Oops I deleted it")
create policy "Users can only update their own record"
on profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

-- 5. Policy: Personal Insert Access
create policy "Users can insert their own record"
on profiles for insert
with check (auth.uid() = id); 4. Core Application Logic
A. Frictionless Auth (Magic Links)
To avoid 300 students asking for password resets:

Use supabase.auth.signInWithOtp({ email }).

This creates a session and provides the auth.uid() needed for the RLS policies above.

B. Section-Based Routing
Landing Page: /join/[sectionId]

Logic: Capture the sectionId from the URL params to auto-tag the student’s record, preventing them from accidentally joining the wrong section.

C. The Directory View (The "Hierarchy")
Query the data and split it into two buckets:

Staff (Pinned): where role != 'student' -> Rendered as prominent cards at the top.

Students (Grouped): where role == 'student' -> Grouped by section_id into Accordion components.

1. UI/UX Differentiators (Anti-Spreadsheet Features)
   The "Connect" Power-Up
   In a spreadsheet, you copy/paste URLs. In this app, use a Connection Helper:

TypeScript

const copyInviteMessage = (name: string) => {
const msg = `Hi ${name}, I'm in the Internship class with you. Let's connect!`;
navigator.clipboard.writeText(msg);
toast("Message copied! Paste it in the LinkedIn invite.");
};
Profile Metadata Fetching
Instead of just a link, fetch the LinkedIn profile preview (OpenGraph metadata) so the directory looks like a professional gallery rather than a list of blue text.

1. Implementation Instructions for AI Assistant
   Step 1: Initialize Next.js and Supabase client.

Step 2: Execute the SQL provided in Section 3 in the Supabase SQL Editor.

Step 3: Create a ProfileForm component using react-hook-form and zod to validate LinkedIn URLs.

Step 4: Build the DirectoryPage using a server component to fetch all profiles, then filter them into "Staff" and "Sections" arrays.

Step 5: Add a "Share My Profile" button that generates a deep link to that specific student's card.
