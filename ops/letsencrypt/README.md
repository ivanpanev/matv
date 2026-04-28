# Let's Encrypt

Production TLS is managed directly on the VPS by Certbot and Nginx.

Certificate files are intentionally not committed to this repository:

- `/etc/letsencrypt/live/motoatv.bg/fullchain.pem`
- `/etc/letsencrypt/live/motoatv.bg/privkey.pem`

Certbot installed a renewal timer on the VPS. Check renewal status with:

```bash
systemctl status certbot.timer
certbot renew --dry-run
```

The Nginx site backup is stored at `ops/nginx/matv.conf`.
