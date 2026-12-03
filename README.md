# Integrity Auto Salon — PHP 8.5

A framework-free PHP 8.5 website for Integrity Auto Salon. It runs on a standard PHP-enabled server with no Node.js or build-time dependencies.

## Run locally

```powershell
php -S localhost:8000 index.php
```

Open `http://localhost:8000`.

## Structure

- `index.php` — front controller and route dispatcher
- `pages/reference/` — page templates matching the published design
- `components/reference/` — shared navigation, footer, service areas, and quote form
- `components/posts.json` — article metadata
- `assets/css/reference/` — locally hosted styles for the published design
- `assets/js/reference.js` — vanilla JavaScript interactions
- `assets/images/` and `assets/fonts/` — locally hosted images, icons, and fonts

Apache uses `.htaccess` to route non-file requests to `index.php`. Configure an equivalent front-controller fallback on Nginx or another web server.

The quote form opens the visitor's email application with the request filled in. It does not send mail directly from the server; a configured mail service would be needed for server-side delivery.
"# integrityautocal-php" 
