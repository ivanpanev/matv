# MotoATV Production Backup

This repository is a backup of the production deployment from:

- VPS path: `/root/matv`
- Domain: `https://motoatv.bg`

It contains application code and deployment configuration only. Runtime data is not included.

## Included

- `backend/` - Medusa backend source and package files
- `frontend/` - Next.js storefront source and package files
- `infra/docker-compose.yml` - Docker services for PostgreSQL, Redis, and MinIO
- `ecosystem.config.js` - PM2 process configuration
- `ops/nginx/matv.conf` - Nginx virtual host configuration
- `ops/secrets/production-secrets.age` - encrypted production env files

## Not Included

- `node_modules/`
- Next.js and Medusa build outputs
- PostgreSQL data volume
- Redis data volume
- MinIO object data
- Plaintext `.env` files
- Let's Encrypt private keys and certificates

## Restore Outline

1. Provision a Debian VPS with Docker, Node.js 20, Nginx, PM2, and Certbot.
2. Clone this repository to `/root/matv`.
3. Decrypt `ops/secrets/production-secrets.age` using the private age key.
4. Place env files back at:
   - `backend/.env`
   - `frontend/.env.local`
   - `infra/.env`
5. Start Docker services from `infra/`.
6. Install dependencies and build `backend/` and `frontend/`.
7. Start PM2 using `ecosystem.config.js`.
8. Restore Nginx config from `ops/nginx/matv.conf`.

Database dumps and MinIO media backups should be handled separately.
