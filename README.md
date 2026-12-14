# BLOODLINE

A production-quality relationship blog built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, and Supabase (PostgreSQL, Auth, Storage).

## Features
- Public site: home, blog (search/filter/pagination), article pages (rich content, likes, comments, sharing, related), about, contact, privacy, 404.
- Protected admin area: dashboard stats, article CRUD with draft/publish, rich text editor, category management, comment moderation, media upload, article preview.
- Anonymous reader interactions: likes and comments via Supabase anonymous auth.
- Supabase schema with RLS, storage bucket policies, seed data.

## Getting started
1. Copy `.env.local.example` to `.env.local` and fill in Supabase keys.
2. Run migrations in `supabase/migrations/` and seed in `supabase/seed/seed.sql`.
3. `npm install && npm run dev`

## Scripts
- `npm run dev` — development
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — lint

## Design
Blood red (#8F1A1D) primary, gold accents, cream background, Libre Baskerville display / Manrope body fonts.
