# Claude Code — Task: Publish this site to GitHub

You are being handed a **finished, production-ready static website** for **Split Rock Drilling Inc.**
This is NOT a design to rebuild — these are the real, final files. Your job is simply to get them
into the GitHub repo and (optionally) live on Netlify.

## Target repository
- **Repo:** `hbkdad/gregmartel`
- **Default branch:** `main`
- The repo already exists (it may be empty or have a starter README).

## What's in this folder
A complete static site — no build step, no framework, no dependencies:

```
index.html          Home
about.html          About
services.html       Services (7 service lines + "what's included")
equipment.html      Equipment (Massenza MI8 rig)
resources.html      Resources / FAQ (accordion)
contact.html        Contact (form + map)
404.html            Custom not-found page
styles.css          Single shared stylesheet
enhance.js          Cursor, reveals, tilt, parallax, marquee, progress bar
netlify.toml        Netlify config (headers, no build step)
_redirects          Clean-URL redirects
README.md           Project + deploy docs
.gitignore
assets/             Logo + 6 real WebP photos of the rig/sites
```

## Steps

1. **Put these files at the repo root** (not inside a subfolder). The site must serve `index.html`
   from the root.

2. **Commit and push to `main`:**
   ```bash
   git add .
   git commit -m "Publish Split Rock Drilling website"
   git push origin main
   ```
   If the repo is brand new and empty:
   ```bash
   git init
   git add .
   git commit -m "Publish Split Rock Drilling website"
   git branch -M main
   git remote add origin https://github.com/hbkdad/gregmartel.git
   git push -u origin main
   ```

3. **Do not modify the site content.** It is final and client-approved. The only changes you may make
   are repo-hygiene files (e.g. keep `.gitignore`) if needed.

## Optional — deploy to Netlify
The repo is ready for Netlify with zero config (`netlify.toml` already declares no build step and
publish directory `.`):
- In Netlify: **Add new site → Import an existing project → pick `hbkdad/gregmartel`**
- Build command: *(none)* · Publish directory: `.`
- Every push to `main` will auto-deploy.

## Notes / facts (do not alter copy without owner approval)
- Company: **Split Rock Drilling Inc.**, Timmins, Ontario · PO Box 513 Stn Main · P4N 7E7
- Owner/Operator: **Greg Martel** · phone **705-288-0102** · email **gmartel@splitrockdrilling.com**
- Licensed Ontario Well Contractor **#C-8309**, fully insured
- Rig is a **Massenza MI8** (compact Italian-built tracked rig)
- The contact form is a front-end demo. To make it live on Netlify, add
  `data-netlify="true"` + a hidden `form-name` field to the `<form>` in `contact.html`
  (see README.md → Forms).
