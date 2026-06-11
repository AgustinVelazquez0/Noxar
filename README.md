# Noxar

> The operating system for professional music producers.
> Manage projects, deliver tracks, get paid — without leaving your workflow.

This is the Noxar web app: a Next.js project that currently ships the public
landing page (with waitlist) and the foundation for the MVP described in
`NOXAR_MASTER_DOCUMENT`.

## Stack

| Layer      | Tech                                             |
| ---------- | ------------------------------------------------ |
| Framework  | Next.js 16 (App Router) + React 19 + TypeScript  |
| Styling    | Tailwind CSS v4 + shadcn/ui (brand-themed, dark) |
| Database   | PostgreSQL + Prisma ORM (Neon recommended)       |
| Validation | Zod                                              |
| Deploy     | Vercel                                           |

> Note: the master document specified Next.js 14; we use the current stable
> (Next 16) since it's the same App Router model and avoids shipping on an
> outdated release. Architecture is a single app (not a Turborepo monorepo yet)
> for MVP speed — it can be split later if needed.

## Getting started

```bash
# 1. Install deps (runs `prisma generate` automatically)
npm install

# 2. Set up env
cp .env.example .env   # fill in DATABASE_URL when you have a database

# 3. Run the dev server
npm run dev            # http://localhost:3000
```

The landing page and waitlist work with **no database configured** — signups are
logged to the console in that mode. Once `DATABASE_URL` is set, run:

```bash
npm run db:push        # sync the Prisma schema to your database
```

## Scripts

| Script               | What it does                          |
| -------------------- | ------------------------------------- |
| `npm run dev`        | Start the dev server                  |
| `npm run build`      | Production build                      |
| `npm run lint`       | ESLint                                |
| `npm run db:generate`| Generate the Prisma client            |
| `npm run db:push`    | Push schema to the database (no migration history) |
| `npm run db:migrate` | Create + apply a dev migration        |
| `npm run db:studio`  | Open Prisma Studio                    |

## Project structure

```
src/
├── app/
│   ├── actions/waitlist.ts   # server action: join the waitlist
│   ├── layout.tsx            # fonts (Inter + JetBrains Mono), dark theme
│   ├── page.tsx              # landing page composition
│   └── globals.css           # Tailwind v4 theme + Noxar brand tokens
├── components/
│   ├── landing/              # landing page sections
│   ├── ui/                   # shadcn/ui primitives
│   └── noxar-logo.tsx        # brand mark
└── lib/
    ├── db.ts                 # Prisma client singleton
    └── utils.ts              # cn() helper
prisma/
└── schema.prisma            # MVP data model
```

## Brand tokens

The Noxar palette is exposed as Tailwind utilities (see `globals.css`):
`bg-night`, `bg-surface`, `bg-surface-2`, `border-line`, `text-ink`,
`text-faint`, `text-dim`, and the accent `nox` (`bg-nox`, `text-nox`,
`bg-nox-dim`). Rule of thumb: ~80% dark, ~15% violet, ~5% white — violet only
signals action or an active state.

## MVP features

The full MVP workflow — **create a project → deliver to a client → get paid** —
is implemented:

- **Project Hub** — create, edit, status, and delete projects with musical
  context (BPM, key, genre, deadline, notes). `/dashboard/projects`
- **Files** — attach stems/masters/sessions to a project by URL. (Direct
  Cloudflare R2 uploads are the next iteration; the data model is ready.)
- **Client delivery** — generate public `/d/[token]` links with optional
  password + expiry, an in-browser audio player, view tracking, and an
  approve / request-revision flow.
- **Invoicing** — create invoices (linked to a project or standalone), track
  status (draft → sent → paid / overdue). Stripe payments land in v1.1.
- **Dashboard** — live counts (active projects, pending delivery, unpaid
  invoices) + recent projects.

All reads degrade to empty states when `DATABASE_URL` is unset; mutations
require a database.

## Roadmap

- [x] Project setup + brand theme
- [x] Landing page + waitlist
- [x] Auth (Google OAuth + magic links)
- [x] Project Hub (CRUD)
- [x] Client delivery links + audio player + approval flow
- [x] Basic invoicing
- [x] Dashboard
- [ ] Direct file upload to Cloudflare R2 (currently link-by-URL)
- [ ] Stripe payments (v1.1)
- [ ] Catalog & rights, revenue dashboard (v1.2)
```
