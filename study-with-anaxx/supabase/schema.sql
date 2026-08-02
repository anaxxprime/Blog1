-- Study with Anaxx V1 production-ready PostgreSQL schema
create extension if not exists "uuid-ossp";
create extension if not exists pgcrypto;

create type public.app_role as enum ('admin','author','user');
create type public.post_status as enum ('draft','published','scheduled','archived');
create type public.media_kind as enum ('image','pdf','document','video','other');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  username text unique,
  avatar_url text,
  bio text,
  role public.app_role not null default 'user',
  social_links jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.site_settings (
  key text primary key default 'global',
  value jsonb not null,
  updated_by uuid references public.profiles(id),
  updated_at timestamptz not null default now()
);

create table public.navigation (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  href text not null,
  sort_order int not null default 0,
  visible boolean not null default true,
  admin_only boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.homepage_sections (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('hero','featured','latest','popular','categories','notes')),
  title text not null,
  subtitle text,
  config jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  visible boolean not null default true,
  updated_at timestamptz not null default now()
);

create table public.faculties (id uuid primary key default gen_random_uuid(), name text not null, slug text unique not null, description text, created_at timestamptz not null default now());
create table public.departments (id uuid primary key default gen_random_uuid(), faculty_id uuid not null references public.faculties(id) on delete cascade, name text not null, slug text unique not null, description text, created_at timestamptz not null default now());
create table public.levels (id uuid primary key default gen_random_uuid(), department_id uuid not null references public.departments(id) on delete cascade, name text not null, slug text unique not null, description text, created_at timestamptz not null default now());
create table public.courses (id uuid primary key default gen_random_uuid(), level_id uuid not null references public.levels(id) on delete cascade, code text not null, name text not null, slug text unique not null, description text, created_at timestamptz not null default now());

create table public.categories (id uuid primary key default gen_random_uuid(), name text not null, slug text unique not null, description text, created_at timestamptz not null default now());
create table public.tags (id uuid primary key default gen_random_uuid(), name text not null, slug text unique not null, description text, created_at timestamptz not null default now());

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id),
  category_id uuid references public.categories(id) on delete set null,
  faculty_id uuid references public.faculties(id) on delete set null,
  department_id uuid references public.departments(id) on delete set null,
  level_id uuid references public.levels(id) on delete set null,
  course_id uuid references public.courses(id) on delete set null,
  title text not null,
  subtitle text,
  slug text unique not null,
  excerpt text,
  content text not null default '',
  cover_image text,
  reading_time int not null default 1,
  status public.post_status not null default 'draft',
  featured boolean not null default false,
  published_at timestamptz,
  scheduled_at timestamptz,
  meta_title text,
  meta_description text,
  og_image text,
  views_count bigint not null default 0,
  likes_count bigint not null default 0,
  bookmarks_count bigint not null default 0,
  comments_count bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.post_tags (post_id uuid references public.posts(id) on delete cascade, tag_id uuid references public.tags(id) on delete cascade, primary key(post_id, tag_id));
create table public.drafts (id uuid primary key default gen_random_uuid(), post_id uuid references public.posts(id) on delete cascade, author_id uuid references public.profiles(id) on delete cascade, content jsonb not null, autosaved_at timestamptz not null default now());

create table public.media (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  folder text default '/',
  kind public.media_kind not null default 'other',
  bucket text not null default 'media',
  path text not null,
  public_url text,
  alt_text text,
  mime_type text,
  size_bytes bigint,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  parent_id uuid references public.comments(id) on delete cascade,
  body text not null,
  is_approved boolean not null default true,
  likes_count bigint not null default 0,
  edited_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.likes (id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade, post_id uuid references public.posts(id) on delete cascade, comment_id uuid references public.comments(id) on delete cascade, created_at timestamptz not null default now(), check ((post_id is not null) <> (comment_id is not null)), unique(user_id, post_id), unique(user_id, comment_id));
create table public.bookmarks (id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade, post_id uuid not null references public.posts(id) on delete cascade, created_at timestamptz not null default now(), unique(user_id, post_id));
create table public.views (id uuid primary key default gen_random_uuid(), post_id uuid not null references public.posts(id) on delete cascade, viewer_id uuid references public.profiles(id) on delete set null, session_id text, ip_hash text, user_agent text, referrer text, created_at timestamptz not null default now());
create table public.seo (id uuid primary key default gen_random_uuid(), route text unique not null, title text, description text, og_image text, canonical_url text, structured_data jsonb default '{}'::jsonb, updated_at timestamptz not null default now());

create index posts_status_published_idx on public.posts(status, published_at desc);
create index posts_slug_idx on public.posts(slug);
create index posts_search_idx on public.posts using gin (to_tsvector('english', coalesce(title,'') || ' ' || coalesce(excerpt,'') || ' ' || coalesce(content,'')));
create index comments_post_idx on public.comments(post_id, created_at desc);
create index views_post_created_idx on public.views(post_id, created_at desc);
create index courses_level_idx on public.courses(level_id);

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$ select exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'); $$;
create or replace function public.is_author_or_admin() returns boolean language sql stable security definer set search_path = public as $$ select exists(select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','author')); $$;

alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.navigation enable row level security;
alter table public.homepage_sections enable row level security;
alter table public.faculties enable row level security;
alter table public.departments enable row level security;
alter table public.levels enable row level security;
alter table public.courses enable row level security;
alter table public.categories enable row level security;
alter table public.tags enable row level security;
alter table public.posts enable row level security;
alter table public.post_tags enable row level security;
alter table public.drafts enable row level security;
alter table public.media enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;
alter table public.bookmarks enable row level security;
alter table public.views enable row level security;
alter table public.seo enable row level security;

create policy "Public can read site settings" on public.site_settings for select using (true);
create policy "Admin manages site settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());
create policy "Public reads navigation" on public.navigation for select using (visible = true or public.is_admin());
create policy "Admin manages navigation" on public.navigation for all using (public.is_admin()) with check (public.is_admin());
create policy "Public reads homepage sections" on public.homepage_sections for select using (visible = true or public.is_admin());
create policy "Admin manages homepage sections" on public.homepage_sections for all using (public.is_admin()) with check (public.is_admin());

create policy "Public reads taxonomies" on public.faculties for select using (true);
create policy "Public reads departments" on public.departments for select using (true);
create policy "Public reads levels" on public.levels for select using (true);
create policy "Public reads courses" on public.courses for select using (true);
create policy "Public reads categories" on public.categories for select using (true);
create policy "Public reads tags" on public.tags for select using (true);
create policy "Admin manages faculties" on public.faculties for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manages departments" on public.departments for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manages levels" on public.levels for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manages courses" on public.courses for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manages categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manages tags" on public.tags for all using (public.is_admin()) with check (public.is_admin());

create policy "Public reads published posts" on public.posts for select using (status = 'published' or public.is_author_or_admin());
create policy "Authors manage own posts" on public.posts for all using (author_id = auth.uid() or public.is_admin()) with check (author_id = auth.uid() or public.is_admin());
create policy "Public reads post tags" on public.post_tags for select using (true);
create policy "Authors manage post tags" on public.post_tags for all using (public.is_author_or_admin()) with check (public.is_author_or_admin());
create policy "Authors manage own drafts" on public.drafts for all using (author_id = auth.uid() or public.is_admin()) with check (author_id = auth.uid() or public.is_admin());

create policy "Public reads approved comments" on public.comments for select using (is_approved = true or user_id = auth.uid() or public.is_admin());
create policy "Signed in users create comments" on public.comments for insert with check (auth.uid() = user_id);
create policy "Users edit own comments" on public.comments for update using (auth.uid() = user_id or public.is_admin()) with check (auth.uid() = user_id or public.is_admin());
create policy "Users delete own comments" on public.comments for delete using (auth.uid() = user_id or public.is_admin());
create policy "Users manage own likes" on public.likes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own bookmarks" on public.bookmarks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Anyone can create views" on public.views for insert with check (true);
create policy "Admins read analytics" on public.views for select using (public.is_admin());
create policy "Public reads media" on public.media for select using (true);
create policy "Authors manage media" on public.media for all using (public.is_author_or_admin()) with check (public.is_author_or_admin());
create policy "Public reads SEO" on public.seo for select using (true);
create policy "Admin manages SEO" on public.seo for all using (public.is_admin()) with check (public.is_admin());

-- Create first admin manually after signup:
-- update public.profiles set role = 'admin', display_name = 'Ifuk Sam' where id = '<auth-user-id>';
