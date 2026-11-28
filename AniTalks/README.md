# AniTalks

A Discord-meets-Reddit community for anime and gaming fans — profiles, discussions, polls, tier lists,
matchups, member directory and moderation.

This is being built in phases. **Phase 1 (this build): project setup, design system, responsive
navigation, homepage, community layout and the data layer are live.** Posting, comments, reactions,
polls, moderation and the admin dashboard are intentionally not yet wired up — see "Roadmap" below.
Nothing in this build fakes data from a later phase; gated features show an honest "coming soon"
state instead of pretending to work.

**Backend migration note:** the data layer was migrated from Supabase (Postgres) to **Firebase
(Cloud Firestore + Firebase Authentication)**. The frontend now talks to Firestore directly via the
Firebase client SDK (`src/lib/firestore-api.ts`), protected by Firestore Security Rules rather than
a server-side API. Email/password sign-in, sign-up and Google sign-in on `/login`, `/register` and
`/forgot-password` are wired to real Firebase Authentication.

The previous Vercel serverless API routes in `api/` (Supabase/Postgres-backed) are still present and
untouched — they are pre-provisioned infrastructure files in this environment and are no longer
called by the frontend. They can be deleted once the Firebase migration is fully verified in
production.

## Tech stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (CSS-based theme, see `src/index.css`)
- React Router (client-side routing, App Router–style layout)
- lucide-react icons, Framer Motion animations
- **Firebase** (Cloud Firestore + Firebase Authentication) via the `firebase` npm package

## Project structure

```
src/
  lib/
    firebase.ts            Firebase app/auth/db initialization
    firestore-api.ts         Typed Firestore queries (categories, discussions, profiles, stats)
    auth-actions.ts           Firebase Auth wrappers (email/password, Google, password reset)
    types.ts                  Shared TypeScript types (Category, Profile, Post, Reply, …)
  components/
    ui/                    Reusable design-system primitives (Button, Card, Badge, Avatar, …)
    layout/                 Sidebar, mobile nav/drawer, right sidebar widgets, app shell
    community/               Category nav, post card, search, sort, create-post gate
  pages/                   One component per route (see Routes below)
```

## Routes

`/`, `/community`, `/community/:category`, `/discover`, `/post/:postId`, `/members`,
`/profile/:username`, `/notifications`, `/bookmarks`, `/settings`, `/login`, `/register`,
`/forgot-password`, `/rules`, `/admin` — all rendered inside a shared responsive app shell
(desktop sidebar, mobile bottom nav + drawer).

## Firebase setup required

This app is initialized with a specific Firebase project's web config, hardcoded in
`src/lib/firebase.ts` (web API keys are non-secret identifiers, not credentials — Firebase protects
data via Security Rules, not by hiding this config). To run this app for real, the following must be
configured in that Firebase project's console — **none of this can be provisioned from this
environment, since no Firebase project/admin tooling is available here**:

1. **Authentication** → Sign-in method → enable **Email/Password** and **Google**.
2. **Firestore Database** → create the database, then create these collections (documents can start
   empty — the UI already has empty/loading/error states and will not show fake data):
   - `categories` — `{ slug, name, description, icon, color, sort_order, created_at }`
   - `profiles` — doc id **must equal the Firebase Auth uid** — `{ username, display_name,
     avatar_url, bio, role: 'member' | 'moderator' | 'admin', created_at }`
   - `discussions` — `{ author_id (→ profiles doc id), category_id (→ categories doc id), title,
     description, image_url, tags (array), is_spoiler, upvotes_count, comments_count,
     bookmarks_count, created_at, updated_at }`
   - `replies` — `{ discussion_id, author_id, parent_reply_id, body, upvotes_count, created_at }`
     (schema reserved for Phase 3 nested comments; not yet read by the UI)
3. **Firestore Security Rules** — Phase 1 only needs public read access on `categories`,
   `discussions`, and `profiles` (minus sensitive fields), and lets a signed-in user create their own
   `profiles/{uid}` document. Example starting point:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /categories/{id} { allow read: if true; allow write: if false; }
       match /discussions/{id} { allow read: if true; allow write: if false; }
       match /profiles/{uid} {
         allow read: if true;
         allow create: if request.auth != null && request.auth.uid == uid;
         allow update: if request.auth != null && request.auth.uid == uid;
       }
       match /replies/{id} { allow read: if true; allow write: if false; }
     }
   }
   ```
   Writes are deliberately locked down until Phase 3 (posting) and Phase 6 (moderation) define the
   real, server-verified write rules.
4. **Composite indexes** — queries that combine a `where()` filter with `orderBy()` on a different
   field (e.g. posts filtered by category *and* sorted by most-discussed) will prompt Firestore to
   ask for a composite index the first time they run; follow the console link it logs to create it.
5. Seed at least a few `categories` and `profiles`/`discussions` documents matching the schema above
   so the homepage/community feed/member directory have content to display.

## Roadmap (not yet built — tracked honestly in the UI)

1. ✅ Project setup, design system, navigation, homepage, community layout, Firestore data layer,
   Firebase Authentication (email/password + Google) on Login/Register/Forgot Password.
2. Profile customization, avatar/banner uploads (Firebase Storage), protected routes.
3. Discussion board: real post creation, nested comments (`replies`), reactions, bookmarks, search,
   sorting — all written to Firestore.
4. Polls, matchups, tier lists, recommendations, spoiler protection logic tied to real votes.
5. Member directory filters, real-time notifications, blocking, reporting.
6. Admin dashboard, moderator permissions, production-grade Firestore Security Rules, rate limiting.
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
