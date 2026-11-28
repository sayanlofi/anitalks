# AniTalks

A Discord-meets-Reddit community for anime and gaming fans — profiles, discussions, polls, tier lists,
matchups, member directory and moderation, built on a real Supabase (Postgres) backend from day one.

This is being built in phases. **Phase 1 (this build): project setup, design system, responsive
navigation, homepage, community layout and the data layer are live.** Authentication, posting,
comments, reactions, polls, moderation and the admin dashboard are intentionally not yet wired up —
see "Roadmap" below. Nothing in this build fakes data from a later phase; gated features show an
honest "coming soon" state instead of pretending to work.

## Tech stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (CSS-based theme, see `src/index.css`)
- React Router (client-side routing, App Router–style layout)
- lucide-react icons, Framer Motion animations
- Supabase (Postgres + Auth + Storage) via `@supabase/supabase-js`
- Vercel serverless functions in `api/` as the backend API layer

## Project structure

```
api/                     Vercel serverless functions (one per resource)
  db-client.js            Shared Supabase client (service role, pre-configured — do not edit)
  categories.js            GET categories (+ trending sort, post counts)
  posts.js                 GET posts (filter by category/author/search, sort, pagination)
  posts/[id].js             GET a single post
  members.js                GET member directory (search, pagination)
  profile/[username].js      GET a single public profile + post count
  stats.js                   GET community-wide stats (posts/members/categories)
src/
  components/
    ui/                    Reusable design-system primitives (Button, Card, Badge, Avatar, …)
    layout/                 Sidebar, mobile nav/drawer, right sidebar widgets, app shell
    community/               Category nav, post card, search, sort, create-post gate
  pages/                   One component per route (see Routes below)
  lib/                     Supabase client, shared types, utils, nav config
```

## Routes

`/`, `/community`, `/community/:category`, `/discover`, `/post/:postId`, `/members`,
`/profile/:username`, `/notifications`, `/bookmarks`, `/settings`, `/login`, `/register`,
`/forgot-password`, `/rules`, `/admin` — all rendered inside a shared responsive app shell
(desktop sidebar, mobile bottom nav + drawer).

## Supabase setup required

Create a Supabase project and set these environment variables (see `.env.example`):

- `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` — used by the frontend Supabase client.
- `NEXT_PUBLIC_SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` — used by `api/db-client.js` for
  server-side API routes (service role key must stay server-side only).

### Tables created in Phase 1

- **categories** — `id, slug, name, description, icon, color, sort_order, created_at`
- **profiles** — `id (uuid), username, display_name, avatar_url, bio, role, created_at`
  (will link 1:1 to `auth.users` in Phase 2 via a signup trigger)
- **posts** — `id, author_id → profiles.id, category_id → categories.id, title, description,
  image_url, tags (jsonb), is_spoiler, upvotes_count, comments_count, bookmarks_count,
  created_at, updated_at`

No Row Level Security policies are enabled yet — all Phase 1 endpoints are read-only (`GET`) and
return public data only. RLS policies, `comments`, `reactions`, `bookmarks`, `notifications`,
`reports`, `polls`, `pollVotes`, `badges`, `userBlocks` and `moderationActions` tables are added in
the phases that need them, per the roadmap below, so we don't ship unused schema.

## Roadmap (not yet built — tracked honestly in the UI)

1. ✅ Project setup, design system, navigation, homepage, community layout, Supabase data layer.
2. Authentication (email/password + Google), profile customization, avatar/banner uploads.
3. Discussion board: real post creation, nested comments, reactions, bookmarks, search, sorting.
4. Polls, matchups, tier lists, recommendations, spoiler protection logic tied to real votes.
5. Member directory filters, real-time notifications, blocking, reporting.
6. Admin dashboard, moderator permissions, Firestore-equivalent RLS security rules, rate limiting.
7. Testing, performance pass, responsive QA, production deployment hardening.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```
