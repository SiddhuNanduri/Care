# Care Platform Architecture

## Core Principles

- Clean architecture boundaries by service.
- Strong typing across TypeScript services through `@care/shared`.
- Operational readiness: health checks, env validation, logging, and secure defaults.
- Independent deployability of API, worker, admin dashboard, and mobile app.

## Services

- **API (`apps/api`)**: NestJS REST service with PostgreSQL (Prisma), Redis, and S3-compatible storage abstraction.
- **Worker (`apps/worker`)**: NestJS + BullMQ background processing service.
- **Admin (`apps/admin`)**: Next.js App Router dashboard with protected route skeleton.
- **Mobile (`apps/mobile`)**: Flutter app with layered architecture and role-aware routing scaffolding.

## Shared Contracts

`packages/shared` contains enums, DTOs, and response contracts used by backend and frontend apps.
