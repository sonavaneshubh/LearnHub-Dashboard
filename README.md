# LearnHub — Student Dashboard

A dark-mode student dashboard built with Next.js 16, Supabase, Tailwind CSS, and Framer Motion. Tracks courses, progress, and learning activity in a bento-grid layout.

## Tech Stack

- **Next.js 16** — App Router with server components
- **Supabase** — Database and server-side data fetching
- **Tailwind CSS v4** — Utility-first styling
- **Framer Motion** — Spring animations and page transitions
- **Lucide React** — Icon library

## Architecture

Course data is fetched in server components using `lib/fetch-courses.ts`. It first tries Supabase via `@supabase/ssr`. If Supabase isn't configured, it falls back to mock data so the UI is always functional.

The `CoursesContent` client component handles search and category filtering entirely on the client — no extra API calls. The dashboard page uses a responsive bento grid that reflows from 4 columns on desktop to 2 on tablet and 1 on mobile.

Animations use spring physics with transform/opacity only — no layout shifts. Cards stagger in with a slight delay per item. The sidebar and mobile nav share a `layoutId` for smooth active-state transitions.

## Supabase Setup

Create a `courses` table in your Supabase project:

| Column       | Type      | Default           |
| ------------ | --------- | ----------------- |
| id           | uuid      | gen_random_uuid() |
| title        | text      | —                 |
| progress     | integer   | 0                 |
| icon_name    | text      | —                 |
| description  | text      | nullable          |
| category     | text      | nullable          |
| created_at   | timestamp | now()             |

A seed script is in `supabase/seed.sql`.

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Copy `.env.example` to `.env.local` and fill in your Supabase credentials. The app works with mock data if Supabase isn't configured.

## Running Locally

```bash
npm install
npm run dev
```

## Deployment

Deploy on Vercel. Add the same environment variables in your project settings. No additional configuration is needed.

## Animation Choices

- Spring-based card entrance animations for a natural feel
- Staggered delays so items don't enter all at once
- Skeleton loading with subtle pulse (no flashy shimmer)
- Progress bars use a cubic-bezier ease curve for smooth fill
- Sidebar active state uses `layoutId` for shared layout animations
