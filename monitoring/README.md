# Monitoring — Umami (analytics, RGPD-friendly)

Self-hosted, cookieless web analytics for thomassazeratdev.fr.
Runs as its **own** Docker stack, isolated from the site container, exposed only on
`127.0.0.1:3001` and reached through the host reverse proxy (Nginx or Caddy) which
handles TLS.

Suggested public URL: `https://analytics.thomassazeratdev.fr`

## 1. Deploy on the VPS

```bash
cd monitoring
cp .env.example .env
# fill DB_PASSWORD and APP_SECRET, each generated with: openssl rand -base64 32
docker compose up -d
docker compose logs -f umami   # wait for "Listening on port 3000"
```

Umami is now on `http://127.0.0.1:3001` (localhost only).

## 2. Reverse proxy (pick one)

### Nginx (`/etc/nginx/sites-available/analytics.thomassazeratdev.fr`)

```nginx
server {
    listen 80;
    server_name analytics.thomassazeratdev.fr;
    location /.well-known/acme-challenge/ { root /var/www/certbot; }
    location / { return 301 https://$host$request_uri; }
}

server {
    listen 443 ssl;
    http2 on;
    server_name analytics.thomassazeratdev.fr;

    ssl_certificate     /etc/letsencrypt/live/analytics.thomassazeratdev.fr/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/analytics.thomassazeratdev.fr/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
ln -s /etc/nginx/sites-available/analytics.thomassazeratdev.fr /etc/nginx/sites-enabled/
certbot --nginx -d analytics.thomassazeratdev.fr
nginx -t && systemctl reload nginx
```

### Caddy (`/etc/caddy/Caddyfile`) — TLS automatic

```caddy
analytics.thomassazeratdev.fr {
    reverse_proxy 127.0.0.1:3001
}
```

```bash
systemctl reload caddy
```

> Point an `A`/`AAAA` DNS record for `analytics.thomassazeratdev.fr` at the VPS first.

## 3. First login & create the website

1. Open `https://analytics.thomassazeratdev.fr`
2. Default credentials: **admin / umami** — **change the password immediately**.
3. Settings → Websites → **Add website** → name `thomassazeratdev`,
   domain `thomassazeratdev.fr`.
4. Copy the generated **Website ID** (a UUID) and the tracking snippet.

## 4. Add the tracking script to the site

In `index.html`, inside `<head>` (replace the UUID):

```html
<script defer
        src="https://analytics.thomassazeratdev.fr/script.js"
        data-website-id="PUT-YOUR-WEBSITE-ID-HERE"></script>
```

Commit → the Gitea pipeline rebuilds and redeploys the image.

## RGPD / CNIL — "dans les clous"

- Umami is **cookieless** and stores **no personal data / no cross-site identifiers**
  (daily-rotating hashed visitor id). It generally falls under the CNIL exemption for
  anonymous audience measurement, so **no consent banner is normally required**.
- Still recommended: mention analytics in your *mentions légales / politique de
  confidentialité*, and keep the data on an **EU-hosted VPS**.
- Umami honours the browser **Do Not Track** signal.
- Data stays on your server — nothing sent to a third party.
