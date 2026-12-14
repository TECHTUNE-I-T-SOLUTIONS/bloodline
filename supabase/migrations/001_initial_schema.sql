-- BLOODLINE database schema
-- Run in the Supabase SQL editor or via the migration runner.

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null,
  description text,
  created_at timestamptz not null default now(),
  constraint categories_name_key unique (name),
  constraint categories_slug_key unique (slug)
);

create table if not exists public.admin_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null,
  excerpt text,
  content text not null default '',
  cover_image text,
  category_id uuid references public.categories (id) on delete set null,
  author_id uuid references public.admin_profiles (id) on delete set null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint articles_slug_key unique (slug)
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles (id) on delete cascade,
  user_id uuid references auth.users (id) on delete set null,
  name text not null default 'Anonymous',
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.likes (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint likes_article_id_user_id_key unique (article_id, user_id)
);

-- Indexes
create index if not exists idx_articles_status_published on public.articles (status, published_at desc);
create index if not exists idx_articles_slug on public.articles (slug);
create index if not exists idx_comments_article_id on public.comments (article_id);
create index if not exists idx_likes_article_id on public.likes (article_id);

-- Helper: is the article with the given id published?
create or replace function public.article_is_published(article_id uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1 from public.articles a where a.id = article_id and a.status = 'published'
  )
$$;

-- Row Level Security
alter table public.categories enable row level security;
alter table public.admin_profiles enable row level security;
alter table public.articles enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;

-- categories: public read, admin write
create policy "categories_select_public" on public.categories for select using (true);
create policy "categories_insert_admin" on public.categories for insert with check (exists (select 1 from public.admin_profiles where id = auth.uid()));
create policy "categories_update_admin" on public.categories for update using (exists (select 1 from public.admin_profiles where id = auth.uid())) with check (exists (select 1 from public.admin_profiles where id = auth.uid()));
create policy "categories_delete_admin" on public.categories for delete using (exists (select 1 from public.admin_profiles where id = auth.uid()));

-- admin_profiles: users can read their own profile
create policy "admin_profiles_select_own" on public.admin_profiles for select using (id = auth.uid());

-- articles: public read of published, admin full access
create policy "articles_select_published" on public.articles for select using (status = 'published');
create policy "articles_select_admin" on public.articles for select using (exists (select 1 from public.admin_profiles where id = auth.uid()));
create policy "articles_insert_admin" on public.articles for insert with check (exists (select 1 from public.admin_profiles where id = auth.uid()));
create policy "articles_update_admin" on public.articles for update using (exists (select 1 from public.admin_profiles where id = auth.uid())) with check (exists (select 1 from public.admin_profiles where id = auth.uid()));
create policy "articles_delete_admin" on public.articles for delete using (exists (select 1 from public.admin_profiles where id = auth.uid()));

-- comments: readable only on published articles, insert requires auth, manage by admin
create policy "comments_select_published_articles" on public.comments for select using (public.article_is_published(comments.article_id));
create policy "comments_insert_authenticated" on public.comments for insert with check (auth.uid() is not null and public.article_is_published(article_id));
create policy "comments_update_admin" on public.comments for update using (exists (select 1 from public.admin_profiles where id = auth.uid())) with check (exists (select 1 from public.admin_profiles where id = auth.uid()));
create policy "comments_delete_admin" on public.comments for delete using (exists (select 1 from public.admin_profiles where id = auth.uid()));

-- likes: readable only on published articles, insert requires auth
create policy "likes_select_published_articles" on public.likes for select using (public.article_is_published(likes.article_id));
create policy "likes_insert_authenticated" on public.likes for insert with check (auth.uid() is not null and public.article_is_published(article_id));

-- A user can create their own admin profile row (used after sign-in).
create policy "admin_profiles_insert_own" on public.admin_profiles for insert with check (id = auth.uid());
