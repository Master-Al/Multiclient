# Deployment Guide

## Containers

- `apps/api` builds a NestJS API image.
- `apps/web` builds a Next.js web image.
- `redis` provides queue backing for email + payroll jobs.
- `mongo` stores tenant data.

## AWS (Example)

1. **VPC** with private subnets for MongoDB/Redis, public subnets for API/Web.
2. **ECS/Fargate** tasks for API, Web, and Worker.
3. **ALB** routes:
   - `platform.system.com` -> web
   - `*.system.com` -> web (tenant routing)
   - `api.system.com` -> api
4. **Secrets Manager** for `JWT_SECRET`, `SMTP_*`.
5. **CloudWatch** for logs + alarms.

## Azure (Example)

1. **Container Apps** for API, Web, Worker.
2. **Azure Cache for Redis** for queues.
3. **Cosmos DB (Mongo API)** or managed MongoDB.
4. **Front Door** for wildcard tenant routing.
5. **Key Vault** for secrets.

## Production Hardening

- Enable `CSRF_ENABLED=true` if cookies are used.
- Use TLS-only endpoints.
- Enforce IP allowlists for admin surfaces.
- Configure rate limits via `@nestjs/throttler`.
- Set `NODE_ENV=production`.

