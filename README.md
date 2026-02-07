# Multi-Client SaaS Platform

Production-ready, tenant-isolated SaaS platform with modular systems (HR + Payroll, Accounting, Booking) built with Next.js + NestJS + MongoDB.

Author: AL Pandis

## Architecture

- **Frontend**: Next.js App Router, TailwindCSS, shadcn-style UI components, dark/light themes, responsive dashboards.
- **Backend**: NestJS modular architecture, REST, JWT + refresh tokens, RBAC, WebSockets, background jobs.
- **Database**: MongoDB with strict `tenantId` isolation.
- **Infra**: Dockerized services with Redis for queues.

## Multi-Tenancy Model

- Every business document has a `tenantId` field.
- Tenant context is resolved from subdomain or `x-tenant-slug` header.
- Platform routes are marked with `@AllowPlatform()`.
- Feature gating uses `@RequireModules('hr' | 'accounting' | 'booking')`.

## Quick Start (Local)

1. Install dependencies:

```bash
cd apps/api && npm install
cd ../web && npm install
```

2. Start MongoDB + Redis:

```bash
docker-compose up -d mongo redis
```

3. Run API and worker:

```bash
cd apps/api
npm run start:dev
npm run worker
```

4. Seed demo data:

```bash
npm run seed
```

5. Start the web app:

```bash
cd apps/web
npm run dev
```

Open:
- `http://localhost:3000` (landing)
- `http://localhost:3000/platform` (platform admin)
- `http://acme.localhost:3000` (tenant workspace via subdomain)

## Environment Templates

- `apps/api/.env.example`
- `apps/web/.env.example`

## Modules

- **HR + Payroll**: Employees, departments, attendance, leave, payroll runs, salary rules.
- **Accounting**: Chart of accounts, journal entries, invoices, expenses.
- **Booking**: Resources, time slots, reservations, approvals.

## Security & Compliance

- JWT + refresh tokens
- Role-based permissions
- Rate limiting + input validation
- File upload validation
- Audit logs

## Adding a New Module

1. Create a new NestJS module under `apps/api/src/<module>`.
2. Define schemas with `tenantId` and index by `tenantId`.
3. Add permissions in `apps/api/src/rbac/permissions.ts`.
4. Add feature gating via `@RequireModules('<module>')`.
5. Add UI routes under `apps/web/app/[tenant]/<module>`.

## Testing

```bash
cd apps/api
npm test
```

## Docker

Run everything:

```bash
docker-compose up --build
```

See `DEPLOYMENT.md` for cloud deployment notes.
