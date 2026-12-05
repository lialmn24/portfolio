# Julia Cassandra Alemania | Portfolio Website

Personal portfolio of Julia Cassandra U. Alemania, BS Information Technology student at La Consolacion College Tanauan.
Built with plain HTML, CSS and JavaScript (no framework, no build step), with a space theme.

Live site: https://lialmn24.github.io/portfolio/

## Pages

| Page | What it has |
|---|---|
| `index.html` | Landing page: photo, roles, "Open for OJT" badge, Download CV button |
| `about.html` | Story, crew pass, tech stack, mission log |
| `experience.html` | Journey timeline, certificates, skills (with filter), education |
| `web-projects.html` | Projects with case studies and live demos, including the Aether LMS demo video (captions and transcript) |
| `links.html` | Quick links, QR code, local time |
| `contact.html` | Email, phone and social links, share buttons, references |
| `404.html`, `offline.html` | Not-found page and offline fallback |
| `projects.html` | Redirects to `web-projects.html` (kept so old links still work) |

## Features
- Light / dark theme toggle (remembered with localStorage)
- Ask Julia chatbot (`js/ask-bot.js`): answers from a built-in FAQ in English or Taglish, no server and no API key
- Installable PWA: `manifest.webmanifest`, service worker (`sw.js`), offline page and "Install app" button
- Launch screen with a skip button (shown once per visit)
- Animations: bubble cursor, liftoff jet, mission log, crew pass tilt. All of them respect `prefers-reduced-motion`
- Skill filter on the Experience page
- Click-to-email links (opens Gmail on desktop, the mail app on phones)
- Share buttons (LinkedIn, Facebook, email, copy link) and copy-to-clipboard buttons
- Live local time (Philippines) on Contact and Links
- Downloads: CV (PDF), contact card (`.vcf`) and all certificates (ZIP)

## Accessibility and SEO
- Skip links, keyboard-friendly menus, visible focus styles
- Captions (`images/projects/lcms-demo.en.vtt`) and a text transcript for the Aether LMS video
- Meta descriptions, canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt` and JSON-LD on the home page

## Folder structure
```
index.html, about.html, experience.html, web-projects.html,
links.html, contact.html, projects.html, 404.html, offline.html
sw.js, manifest.webmanifest, sitemap.xml, robots.txt
css/      site.css (loads last) + one file per page or feature
js/       julia-main.js (shared), ask-bot.js, pwa.js, orbit-ui.js, and page scripts
fonts/    Poppins font files
images/   profile photos, logos, icons, favicon
  certificates/
  projects/     covers, screenshots, Aether LMS demo video, poster and captions
docs/     CV (PDF), contact card (.vcf), certificates ZIP, STYLE-GUIDE.md
```
See `docs/STYLE-GUIDE.md` for the CSS load order and design tokens.

## Run locally
Open `index.html` in a browser, or run `python -m http.server 8000` and visit http://localhost:8000
(The service worker only registers on HTTPS or localhost.)

## Update the site
- **Teach the chatbot something new:** add an entry to `KB` in `js/ask-bot.js`.
- **Make visitors re-download the site:** bump `VERSION` in `sw.js`.
- **Add a page:** add it to the `pages` list in `js/orbit-ui.js`, to `sw.js` and to `sitemap.xml`.

## Publish on GitHub Pages
1. Put all files in the repository root (`index.html` must be at the top level).
2. Repository **Settings > Pages > Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`.
3. Wait a minute, then open https://lialmn24.github.io/portfolio/

## Contact form note
The pages use click-to-email links, not a form. `js/julia-main.js` still contains optional Web3Forms code (`WEB3FORMS_KEY`), but no page has a form that uses it.
