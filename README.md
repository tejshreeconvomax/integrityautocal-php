# Integrity Auto Salon — PHP 8.5

A framework-free PHP 8.5 website for Integrity Auto Salon. It runs on a standard PHP-enabled server with no Node.js or build-time dependencies.

## Run locally

```powershell
php -S localhost:8000 index.php
```

Open `http://localhost:8000`.

## Structure

- `index.php` — front controller and route dispatcher
- `pages/` — route templates
- `components/layout/` — document head, navigation, mobile menu, and footer
- `components/sections/` — reusable page sections, including the quote form and service areas
- `app/` — application bootstrap and shared helpers
- `data/` — article metadata and content data
- `assets/css/app.css` — standalone application stylesheet
- `assets/css/components/` — CSS for reusable visual components
- `assets/css/legacy/` — archived migration input; not loaded by the application
- `assets/js/site.js` — vanilla JavaScript interactions
- `assets/images/` and `assets/fonts/` — locally hosted images, icons, and fonts

Apache uses `.htaccess` to route non-file requests to `index.php`. Configure an equivalent front-controller fallback on Nginx or another web server.

The quote form opens the visitor's email application with the request filled in. It does not send mail directly from the server; a configured mail service would be needed for server-side delivery.

## CSS3 migration

The templates use application-owned `page-*`, `site-*`, and section classes and load `assets/css/app.css`; no Tailwind runtime, configuration, or build step is required. `tools/migration/convert-tailwind-to-css3.mjs` is the one-time migration utility that produced the stylesheet and template class mapping. It also regenerates `assets/css/components/typography-parity.css`, which preserves the reference site's final type-scale rules for the converted class aliases.
