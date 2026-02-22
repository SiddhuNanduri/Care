# Care Platform Monorepo

A production-ready foundation for a multi-role remote care and household management platform.

## Overview

This repository provides the baseline architecture and infrastructure for a scalable product, with clean boundaries between backend services, admin frontend, and mobile clients.

## Architecture Summary

- **Monorepo management**: `pnpm` workspaces.
- **Backend API**: NestJS + Prisma + PostgreSQL + Redis + S3-compatible storage abstraction.
- **Async processing**: Independent NestJS worker with BullMQ queues.
- **Admin dashboard**: Next.js App Router + TypeScript.
- **Mobile app**: Flutter + Riverpod with layered architecture.
- **Shared contracts**: TypeScript package for cross-app enums/constants/DTOs.
- **Local infra**: Docker Compose for PostgreSQL, Redis, and MinIO.

See `docs/architecture.md` for additional details.

## Monorepo Structure

```text
apps/
  api/         # NestJS REST API
  worker/      # NestJS BullMQ worker
  admin/       # Next.js admin dashboard
  mobile/      # Flutter mobile app
docs/          # Project docs
infra/         # Local infrastructure (docker-compose)
packages/
  shared/      # Shared TypeScript types/constants
```

## Prerequisites

- Node.js 22+
- pnpm 9+
- Docker + Docker Compose
- Flutter SDK 3.4+

## Local Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Start local infrastructure:

   ```bash
   docker compose -f infra/docker-compose.yml up -d
   ```

3. Copy environment templates and adjust values as needed:

   - `apps/api/.env.example` → `apps/api/.env`
   - `apps/worker/.env.example` → `apps/worker/.env`
   - `apps/admin/.env.example` → `apps/admin/.env.local`
   - `apps/mobile/.env.example` for `--dart-define` values

4. Generate Prisma client and run migrations:

   ```bash
   pnpm --filter @care/api prisma:generate
   pnpm --filter @care/api prisma:migrate
   ```

## Running Services

- API (port 3000):

  ```bash
  pnpm --filter @care/api start:dev
  ```

- Worker:

  ```bash
  pnpm --filter @care/worker start:dev
  ```

- Admin (port 3001):

  ```bash
  pnpm --filter @care/admin dev
  ```

- Mobile:

  ```bash
  cd apps/mobile
  flutter pub get
  flutter run --dart-define=ENVIRONMENT=dev --dart-define=API_BASE_URL=http://localhost:3000/v1
  ```

## Development Workflow

- Lint all packages:

  ```bash
  pnpm lint
  ```

- Typecheck all packages:

  ```bash
  pnpm typecheck
  ```

- Build backend/frontend packages:

  ```bash
  pnpm build
  ```

## API Baseline

- Versioned base prefix: `/v1`
- Health endpoint: `GET /v1/health`
- Swagger docs: `/docs`
- Global exception filter + request validation + request logging
- CORS configurable through environment variable

## Queue Baseline

Worker registers three queues for future workloads:

- `notifications`
- `webhooks`
- `report-generation`

## Notes

- No product branding, domain names, or company-specific naming is hardcoded.
- This baseline intentionally excludes business feature implementation.
