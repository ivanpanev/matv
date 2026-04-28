# Production Secrets

Plaintext production environment files are not committed.

The encrypted archive is:

- `ops/secrets/production-secrets.age`

It contains:

- `backend/.env`
- `frontend/.env.local`
- `infra/.env`

The age private key is stored outside this repository at:

- `/home/grumotrun/matv-production-backup-age-key.txt`

Do not commit or upload the private key. To decrypt locally:

```bash
age -d -i /home/grumotrun/matv-production-backup-age-key.txt ops/secrets/production-secrets.age | tar -xzf -
```

If `age` is not installed locally, use a temporary container:

```bash
docker run --rm \
  -v "$HOME:/keyro:ro" \
  -v "$PWD/ops/secrets:/secrets:ro" \
  -v "$PWD:/restore" \
  alpine:3.20 \
  sh -c 'apk add --no-cache age tar >/dev/null && age -d -i /keyro/matv-production-backup-age-key.txt /secrets/production-secrets.age | tar -C /restore -xzf -'
```
