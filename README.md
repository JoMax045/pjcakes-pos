# P&J Cakes POS — Starter (Next.js + Supabase)

This is a minimal starter project for the P&J Cakes POS (single-tenant). It contains database migrations, API route stubs, and simple frontend pages to get started.

## How to use (local dev)

1. Install dependencies
```
npm install
```

2. Put environment variables into `.env.local` (see `.env.example`)

3. Run dev server
```
npm run dev
```

4. Create a Supabase project (or use local Postgres). Run the migrations in `migrations/` against your DB (use psql or Supabase SQL editor).

5. Create Auth users in Supabase for the staff emails and update the `users` table with their UUIDs if desired (see `migrations/002_seed_roles_users.sql`).

## What's included
- `migrations/001_init.sql` — DB schema
- `migrations/002_seed_roles_users.sql` — seed roles and placeholder users
- Simple Next.js pages: POS, product import, register page
- API routes: products import, sales create, registers open/close (stubs)
- `lib/supabaseClient.js` — Supabase client wrapper

This is a starter — you'll want to extend features (authentication flow, robust error handling, production-ready deployment steps, security checks).
