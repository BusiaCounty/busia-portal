# End Early Pregnancies – Busia County youth portal

Static site (HTML/CSS/JS, no build step) based on the County Government of Busia
"End Early Pregnancies: A Campaign For All" youth handbook (2026).

## Deploy
**Vercel:** `vercel` (or import the folder/repo). Framework preset: *Other*. Build command: none. Output directory: `.` (root).
**Cloudflare Pages:** create a project, upload this folder (direct upload) or connect the repo. Build command: none. Build output directory: `/`.
`vercel.json` and `_headers` add security and caching headers for each host.

## Files
- `index.html` – the whole portal
- `assets/css/styles.css`, `assets/js/app.js`
- `assets/img/partners/*` – partner logos shown in the footer (cropped from the handbook cover)
- `assets/doc/…pdf` – original handbook for download
- Fonts load from Google Fonts (DM Sans, Playfair Display) with system fallbacks.

## Editing content
Chart figures and myth/fact text are at the top of `assets/js/app.js`.
Contacts entered by visitors are stored only in their browser (localStorage).
