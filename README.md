# Julia Cassandra Alemania | Portfolio Website

Personal portfolio for **BS Information Technology**, built with plain HTML, CSS and JavaScript (no framework, no build step).

Live site: https://lialmn24.github.io/portfolio/

## Pages
`index.html` (home) | `about.html` (about + **Live Biography**) | `experience.html` | `projects.html` | `web-projects.html` | `links.html` | `contact.html` | `404.html`

## Live Biography (about.html)
`js/live-bio.js` rebuilds the biography text and numbers every time the page opens: Philippine-time clock (every second), year level and time in BSIT (from the start date), optional age, and GitHub repository count and last update (public API, cached 10 minutes). Edit the `CONFIG` block at the top of the file (name, `birthdate`, `collegeStart`, project and certificate counts, GitHub usernames).

## Other JavaScript features
Light/dark theme (remembered), mobile menu, typing/role effect, launch screen (1.2 s, skippable, off for reduced motion), certificate filter, image viewer, copy buttons, contact form validation, share and download buttons.

## Folder structure
```
index.html, about.html, ...   pages
css/                          styles (load order is in docs/STYLE-GUIDE.md)
js/                           scripts (live-bio.js, julia-main.js, ...)
fonts/  images/  docs/        assets, CV, certificates
robots.txt  sitemap.xml  404.html
```

## Run locally
Open `index.html`, or run `python -m http.server 8000` and visit http://localhost:8000

## Publish on GitHub Pages
Settings > Pages > Deploy from a branch > `main` > `/ (root)`.

## Automatic email (contact form)
Get a free key at https://web3forms.com (enter your email), then set `const WEB3FORMS_KEY = "your-key";` in `js/julia-main.js`. Until then, the form opens the visitor's email app.
