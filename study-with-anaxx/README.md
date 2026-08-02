# Study with Anaxx

A premium educational publishing platform/CMS built with Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion-ready UI patterns, shadcn-style primitives, Lucide icons, and Supabase.

## What is included in this V1 scaffold

- Public site routes: Home, Article, Categories, Search, About, Contact, Privacy, Terms, 404, 403
- Premium responsive light/dark UI
- Dynamic settings architecture: branding, hero, footer, About, contact, nav, homepage sections
- Configurable homepage renderer: hero, featured, latest, popular, categories, study notes
- Educational hierarchy support: Faculty → Department → Level → Course → Articles
- Article pages with cover image, metadata, progress bar, tags, related posts, share/bookmark/like UI, comments placeholder, structured data
- Admin dashboard routes: dashboard, articles, drafts, categories, faculty, departments, levels, courses, tags, media, comments, settings, SEO, analytics, profile
- Rich article editor foundation using TipTap
- Supabase data access layer with demo fallback when env vars are not configured
- PostgreSQL schema with normalized tables, indexes, and RLS policies in `supabase/schema.sql`
- SEO routes: `sitemap.xml`, `robots.txt`, `rss.xml`
- Middleware scaffold for admin-only dashboard access when Supabase env vars are configured

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Without Supabase variables, the app runs using demo content. Once Supabase is configured, it reads from the database.

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Optionally run `supabase/seed.sql`.
4. Create a `media` storage bucket.
5. Add these variables to `.env.local` and Vercel:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

6. Sign up the first admin user, then run:

```sql
update public.profiles
set role = 'admin', display_name = 'Ifuk Sam'
where id = '<auth-user-id>';
```

## Important next implementation steps

This scaffold compiles and provides the production architecture. To finish the operational CMS, wire the admin modules to Supabase mutations:

- Settings update server actions
- Article CRUD and autosave drafts
- Media upload to Supabase Storage
- Comment create/edit/delete/moderation
- Like/bookmark actions
- Analytics aggregation from `views`
- Instant search RPC/full-text search endpoint
- Google Auth provider configuration

## Validation

```bash
npm run lint
npm run build
```

Both commands pass in this workspace.

## Note on Next.js 15 security audit

The project uses Next.js 15 because the specification requires it. `npm audit` currently reports transitive advisories against Next 15's PostCSS/Sharp dependency chain. The clean security fix is to upgrade to a patched Next.js release when available for v15, or move to Next.js 16 if strict Next 15 compatibility is no longer required.
