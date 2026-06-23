# Pokémon Explorer

Multi-Zone micro-frontend app: **3 independent Next.js zones** on one domain.

| Zone | Port | Routes |
|------|------|--------|
| `shell` | 3000 | `/` landing |
| `pokemon` | 3001 | `/pokemon/*` |
| `berries` | 3002 | `/berries/*` |

## Stack

- Next.js 16 App Router + Server Components + Server Actions
- PokéAPI (`fetch` + `revalidate: 3600`)
- Supabase (custom Pokémon & berries)
- pnpm workspaces (no Turborepo, no Vercel required)

## Setup

### 1. Supabase

1. Create project at [supabase.com](https://supabase.com)
2. Run SQL from [`supabase/migrations/001.sql`](supabase/migrations/001.sql) in SQL Editor
3. Copy **Project URL** and **service_role** key from Settings → API

### 2. Environment

Copy `.env.example` to each app as `.env.local`:

```bash
cp .env.example apps/shell/.env.local
cp .env.example apps/pokemon/.env.local
cp .env.example apps/berries/.env.local
```

Fill in `SUPABASE_KEY` (service_role, server-only).

### 3. Install & run

```bash
pnpm install
pnpm dev
```

Open **http://localhost:3000** — shell rewrites `/pokemon` and `/berries` to child zones.

## Architecture

```
pokemon-explorer/
├── apps/shell/     → landing + rewrites
├── apps/pokemon/   → Pokémon Library (assetPrefix: /pokemon-static)
├── apps/berries/   → Berries Library (assetPrefix: /berries-static)
└── packages/
    ├── ui/         → shared UI + Navbar (<a> cross-zone)
    └── shared/     → types, schemas, supabase client
```

**Multi-Zone rules** ([Next.js docs](https://nextjs.org/docs/app/guides/multi-zones)):
- Cross-zone navigation uses `<a href>`, not `<Link>`
- Each child zone has its own `assetPrefix` for static assets

## Scripts

```bash
pnpm dev          # all 3 zones in parallel
pnpm build        # build pokemon → berries → shell
pnpm test         # vitest (schemas + actions)
```

## Tests

```bash
pnpm --filter @repo/shared test
pnpm --filter pokemon test
pnpm --filter berries test
```
