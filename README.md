# AHO-BIBERA

Production-ready monorepo scaffold for authentication, admin bypass/audit logging, AI-assisted chat, social feed, enterprise tooling, African Button cultural identity UI, and multi-language support.

## Folder Structure
- `backend/` Express API + PostgreSQL integration + Jest tests.
- `frontend/` React UI with i18n and African Button + tests.
- `docs/` API docs, architecture, demo blueprint.
- `k8s/` Kubernetes manifests.
- `Dockerfile.backend`, `Dockerfile.frontend`, `docker-compose.yml` for containerized deployment.

## Quick Start
```bash
cd backend && npm install && npm test
cd ../frontend && npm install && npm test -- --watchAll=false
```

## Database
Run migrations:
```bash
cd backend && npm run migrate
```

## Modules Included
1. Authentication + OTP/TOTP + refresh rotation
2. Admin bypass + audit logs
3. AI-assisted chat moderation pipeline
4. Admin moderation endpoints
5. African Button frontend/backend trigger
6. Multi-language interface (EN/RW/FR/SW)
7. User profiles + social feed
8. Deployment and architecture assets
9. Freemium and subscription integration hooks (backend-ready extension points)
10. Enterprise dashboards and reports
12. Demo blueprint documentation package
