# Architecture & Deployment
- Backend: Node.js + Express modular layers (`controllers/routes/services/middleware`).
- Frontend: React with i18n, African Button, admin/user dashboard hooks.
- Data: PostgreSQL schema in `backend/migrations/001_init.sql`.
- Security: JWT access+refresh rotation, Argon2, OTP/TOTP, rate limits, Helmet, HTTPS enforcement option.
- Observability: Winston JSON logs, health endpoint.
- Deploy: Dockerfiles, docker-compose, and Kubernetes manifests in `/k8s`.
