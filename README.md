# Split Rock Drilling Inc. — Website

Static, multi-page marketing site for **Split Rock Drilling Inc.** — a geothermal and water well drilling company based in Timmins, Ontario. Owner-operated by Greg Martel.

No build step, no framework, no JavaScript bundler. Plain HTML, one CSS file, one JS enhancement file, plus image assets.

---

## File tree

```
.
├── index.html            ← Home (premium showcase, 3D hero, motion)
├── about.html
├── services.html
├── equipment.html
├── contact.html
├── 404.html              ← Custom not-found page
├── styles.css            ← Single shared stylesheet
├── enhance.js            ← Cursor, reveals, tilt, parallax, marquee, progress bar
├── netlify.toml          ← Netlify build + headers config
├── _redirects            ← Clean URLs + redirects
├── assets/
│   ├── logo.jpg
│   └── drill-rig.webp
├── _archive/
│   └── Home v1.html      ← Earlier home page version (kept for reference)
└── README.md
```

---

## Deploy to Netlify

### Option A — Drag-and-drop (fastest)
1. Open https://app.netlify.com/drop
2. Drag this entire folder onto the page
3. Done — Netlify gives you a live URL in ~30 seconds

### Option B — Connect a Git repo
1. Push this folder to a new GitHub / GitLab / Bitbucket repo
2. In Netlify: **Add new site → Import an existing project → pick the repo**
3. Build settings: leave blank — `netlify.toml` already declares:
   - **Build command:** *(none)*
   - **Publish directory:** `.` (project root)
4. Deploy

### Option C — Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify deploy            # preview deploy
netlify deploy --prod     # production deploy
```

### After first deploy
- Rename the auto-generated subdomain to something cleaner: **Site configuration → Domain management → Options → Edit site name**
- Connect a real domain (e.g. `splitrockdrilling.ca`): **Domain management → Add custom domain**
- Netlify auto-provisions a free Let's Encrypt SSL certificate

---

## What `netlify.toml` does

- Publishes the project root as-is (no build step)
- Enables Netlify's "pretty URLs" so `/about.html` is also reachable as `/about`
- Minifies CSS and JS, compresses images
- Long-caches `/assets/*` (immutable images), short-caches HTML/CSS/JS
- Adds basic security headers (`X-Frame-Options`, `X-Content-Type-Options`, etc.)

## What `_redirects` does

- Maps clean URLs to `.html` files: `/about` → `/about.html`
- Redirects `/quote` and `/get-a-quote` to `/contact.html`
- Catches everything else with a custom 404 page

---

## Local preview

No build required. Open `index.html` directly in a browser, **or** for a proper local server:

```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`.

---

## Forms

The contact form on `contact.html` is currently a **demo** — it shows a success message in-page but does not actually submit anywhere.

To activate real form submissions on Netlify, edit the `<form>` tag in `contact.html`:

```html
<form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field">
  <input type="hidden" name="form-name" value="contact" />
  <p class="hidden"><label>Don't fill this: <input name="bot-field" /></label></p>
  <!-- existing fields -->
</form>
```

Then redeploy. Submissions will appear in your Netlify dashboard under **Forms**.

---

## Go-live checklist

Real photos and contact details are now in place. The rig is a **Massenza MI8** (Italian-built compact tracked rig); photos live in `assets/`.

- [x] Real drill-rig, site, and branded-rig photography wired across all pages
- [x] Real email — `gmartel@splitrockdrilling.com`
- [x] Licence # C-8309 and insured/guarantee messaging in place
- [ ] **Greg Martel portrait** (optional) — the About page currently uses an on-site drilling photo; swap in a headshot if preferred
- [ ] Real domain pointing to Netlify
- [ ] Contact form activated (see "Forms" above)
- [ ] Analytics (optional, add to each `<head>`)

---

## Brand & technical notes

- **Type:** Oswald (display, condensed industrial) + IBM Plex Sans (body) + IBM Plex Mono (technical labels) — all loaded from Google Fonts
- **Palette:** charcoal `#0e1013`, off-white `#f4f2ee`, steel grey, deep red `#c8161d` (pulled from the company logo)
- **Motion:** custom blend-mode cursor, scroll-driven reveals, 3D tilt cards, magnetic buttons, parallax, marquee — all in `enhance.js`. All effects respect `prefers-reduced-motion`.
- **Accessibility:** semantic landmarks, focus-visible, alt text on imagery, reduced-motion fallbacks, hidden hamburger nav below 960px.
- **Browser support:** modern evergreen browsers. CSS uses custom properties, `clamp()`, `aspect-ratio`, `mask-image`, `backdrop-filter`. No IE11 support intended.

---

© 2026 Split Rock Drilling Inc. — All rights reserved.
