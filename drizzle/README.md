# Drizzle ORM Setup

This project uses **Drizzle ORM** for type-safe database operations with PostgreSQL/Supabase.

## 📁 Structure

```
lib/db/
├── schema.ts        # Database schema definitions
├── queries.ts       # Reusable database queries
└── index.ts         # Database connection

drizzle/
├── migrations/      # Generated SQL migrations
└── rls_policies.sql # Row Level Security policies
```

## 🚀 Quick Start

### 1. Environment Setup

Add to your `.env.local`:

```bash
# Supabase connection string (get from Supabase dashboard)
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"

# Also keep these for Supabase client
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=your-anon-key
```

**To get your DATABASE_URL:**
1. Go to Supabase Dashboard → Settings → Database
2. Copy the "Connection string" (URI format)
3. Replace `[YOUR-PASSWORD]` with your database password

### 2. Generate Migrations

```bash
# Generate migration files from schema
pnpm db:generate
```

This creates SQL files in `drizzle/migrations/` based on your schema.

### 3. Push to Database

```bash
# Push schema directly to database (fastest for development)
pnpm db:push
```

OR run migrations manually:

```bash
# Apply migrations to database
pnpm db:migrate
```

### 4. Apply RLS Policies

Drizzle doesn't handle Row Level Security, so run this SQL manually in Supabase:

1. Go to Supabase Dashboard → SQL Editor
2. Copy contents from `drizzle/rls_policies.sql`
3. Click **Run**

This sets up:
- ✅ Public read access (anyone can view directory)
- ✅ Users can only edit their own profiles
- ✅ Auto-update timestamps
- ✅ Role constraints

## 📊 Schema Overview

### Profiles Table

```typescript
{
  id: UUID                    // Primary key, references auth.users
  fullName: string           // User's display name
  linkedinUrl: string        // Full LinkedIn URL
  interests: string[]        // Array of interests/skills
  sectionId: string          // Course section (e.g., "section-a")
  role: 'instructor' | 'ta' | 'student'  // User role
  avatarUrl?: string         // Optional profile picture URL
  createdAt: timestamp       // Auto-generated
  updatedAt: timestamp       // Auto-updated on changes
}
```

### Indexes (Auto-created)

- `idx_profiles_section_id` - Filter by section
- `idx_profiles_role` - Filter by role
- `idx_profiles_full_name` - Sort by name
- `idx_profiles_role_section` - Combined queries
- `idx_profiles_avatar_url` - Avatar lookups

## 🔍 Using Queries

All queries are in `lib/db/queries.ts`:

```typescript
import { 
  getAllProfiles, 
  getProfileById, 
  upsertProfile,
  searchProfiles 
} from '@/lib/db/queries';

// Get all profiles
const profiles = await getAllProfiles();

// Get profile by user ID
const profile = await getProfileById(userId);

// Create or update profile
await upsertProfile({
  id: userId,
  fullName: 'John Doe',
  linkedinUrl: 'https://linkedin.com/in/johndoe',
  interests: ['React', 'TypeScript'],
  sectionId: 'section-a',
  role: 'student'
});

// Search profiles
const results = await searchProfiles('engineering');

// Get analytics
const stats = await getSectionStats();
const popular = await getPopularInterests(10);
```

## 🛠️ Development Tools

### Drizzle Studio (Database GUI)

```bash
pnpm db:studio
```

Opens a local database browser at `https://local.drizzle.studio`

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm db:generate` | Generate migrations from schema changes |
| `pnpm db:migrate` | Apply pending migrations |
| `pnpm db:push` | Push schema directly (dev mode) |
| `pnpm db:studio` | Open Drizzle Studio GUI |

## 🔄 Making Schema Changes

1. **Update Schema**: Edit `lib/db/schema.ts`

```typescript
export const profiles = pgTable('profiles', {
  // Add new column
  bio: text('bio'),
  // ...
});
```

2. **Generate Migration**:
```bash
pnpm db:generate
```

3. **Apply Changes**:
```bash
pnpm db:push
# or
pnpm db:migrate
```

4. **Update RLS if needed**: Modify `drizzle/rls_policies.sql`

## 📝 Example Queries

### Get all students in a section

```typescript
const students = await getProfilesBySection('section-a');
const studentsOnly = students.filter(p => p.role === 'student');
```

### Get staff directory

```typescript
const staff = await getStaffProfiles();
// Returns all instructors and TAs, ordered by role then name
```

### Search by interests

```typescript
const devs = await searchProfiles('JavaScript');
// Searches both name and interests
```

### Profile statistics

```typescript
// Get section breakdown
const sectionStats = await getSectionStats();
// [{ sectionId: 'section-a', totalProfiles: 50, studentCount: 48, ... }]

// Popular interests
const interests = await getPopularInterests(5);
// [{ interest: 'React', count: 25 }, ...]

// Profile completion
const completion = await getProfileCompletion(userId);
// Returns 0-100 based on filled fields
```

## 🔐 Security

### Row Level Security (RLS)

- **SELECT**: Public access (anyone can view)
- **INSERT**: Authenticated users (their own profile only)
- **UPDATE**: Authenticated users (their own profile only)
- **DELETE**: Disabled (prevents accidents)

### Authentication Flow

1. User signs in with Supabase Auth (magic link)
2. `auth.uid()` identifies the user
3. RLS policies check `auth.uid() = profiles.id`
4. Users can only modify their own data

## 🧪 Testing

### Verify Schema

```bash
# Check if table exists
pnpm db:studio

# Or run in Supabase SQL Editor:
SELECT * FROM profiles LIMIT 1;
```

### Test RLS Policies

```sql
-- As anon user (should work - read only)
SELECT * FROM profiles;

-- As authenticated user (should only return their profile)
SELECT * FROM profiles WHERE id = auth.uid();

-- Try to update someone else's profile (should fail)
UPDATE profiles 
SET full_name = 'Hacker' 
WHERE id != auth.uid();
```

## 📚 Type Safety

Drizzle provides full TypeScript types:

```typescript
import { Profile, NewProfile } from '@/lib/db/schema';

// Inferred types
const profile: Profile = {
  id: '...',
  fullName: 'John Doe',
  linkedinUrl: 'https://linkedin.com/in/johndoe',
  interests: ['React'],
  sectionId: 'section-a',
  role: 'student',
  avatarUrl: null,
  createdAt: new Date(),
  updatedAt: new Date(),
};

// Insert type (excludes auto-generated fields)
const newProfile: NewProfile = {
  id: '...',
  fullName: 'Jane Smith',
  linkedinUrl: 'https://linkedin.com/in/janesmith',
  interests: ['Python'],
  sectionId: 'section-b',
  role: 'student',
  // createdAt/updatedAt auto-generated
};
```

## 🚨 Troubleshooting

**"Cannot connect to database"**
- Check `DATABASE_URL` in `.env.local`
- Ensure Supabase project is active
- Verify database password

**"Table already exists"**
- Use `pnpm db:push` instead of `db:migrate`
- Or drop table in Supabase SQL Editor first

**"Permission denied"**
- Run RLS policies from `drizzle/rls_policies.sql`
- Check grants are applied

**"Type errors"**
- Restart TypeScript server in VS Code
- Run `pnpm build` to check types

## 📖 Resources

- [Drizzle ORM Docs](https://orm.drizzle.team/docs/overview)
- [Drizzle with Supabase Guide](https://orm.drizzle.team/docs/get-started-postgresql#supabase)
- [Supabase RLS Docs](https://supabase.com/docs/guides/auth/row-level-security)
