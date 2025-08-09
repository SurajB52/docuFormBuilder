Docuform Builder — Next.js interactive editor with inline form fields

Overview
Docuform Builder is a Next.js + TypeScript app that provides a Word-like rich text editor with inline form fields (text, select, etc.) using Tiptap. Users can create documents, insert inline field tokens, edit field properties, preview with real inputs, and persist to a PostgreSQL database via Prisma.

Tech stack
- Next.js (App Router) + TypeScript
- React + Tailwind CSS
- Tiptap editor with custom inline node `formField`
- Prisma + PostgreSQL (or Supabase)
- Jest + React Testing Library

Getting Started
1. Copy `.env.example` to `.env` and set `DATABASE_URL`.
2. Install dependencies: `npm i`.
3. Create database and run migrations: `npx prisma migrate dev --name init`.
4. Generate Prisma client: `npx prisma generate`.
5. Seed sample data: `npm run seed`.
6. Start dev server: `npm run dev`.

Scripts
- `dev`: Start Next.js dev server
- `build`: Build the app
- `start`: Start production server
- `lint`: Run ESLint
- `test`: Run Jest tests
- `db:migrate`: Run Prisma migrations
- `db:generate`: Generate Prisma client
- `seed`: Seed database with sample documents

Database
Prisma schema is in `prisma/schema.prisma`. Supports users, documents, field definitions, and filled submissions.

API
See routes under `app/api`. Includes CRUD for documents, export, and submission endpoints.

DevOps
- Dockerfile and docker-compose for local Postgres and app
- Deploy notes for Vercel and Docker on VPS

License
MIT
