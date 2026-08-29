# CyberMentor AI

Phase 1 of a TypeScript-first cybersecurity learning platform. The repository is a pnpm/Turborepo monorepo containing a Next.js web client, NestJS API, an Expo mobile placeholder, and shared types/configuration packages.

## Start locally

1. Install dependencies: `pnpm install`
2. Copy `.env.example` to `.env` and fill in PostgreSQL and Gemini credentials.
3. Start PostgreSQL: `docker compose up -d postgres`
4. Apply the schema: `pnpm db:push`
5. Start API and web: `pnpm dev`

The API is available at `http://localhost:4000/api`, health at `/api/health`, and the web app at `http://localhost:3000`.

## Phase 1 flow

Create an account at `/signup`, then create a chat session with `POST /api/chat/sessions` and send messages through `POST /api/chat/sessions/:id/messages`. Every model call receives the centrally defined mentor safety prompt. OTP codes are returned only when `NODE_ENV` is not `production`; configure a mail provider before production use.

## Commands

- `pnpm dev` — run apps through Turborepo
- `pnpm build` — build all workspaces
- `pnpm test` — run tests
- `pnpm lint` — type-aware framework linting
- `pnpm db:push` — apply the Prisma schema
