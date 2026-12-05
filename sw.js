/* Service worker for Julia's portfolio.
   Bump VERSION whenever you want every visitor to re-download the site. */
const VERSION = "v15";
const CACHE = "julia-portfolio-" + VERSION;

const CORE = [
  "./", "index.html", "about.html", "experience.html",
  "web-projects.html", "links.html", "contact.html", "offline.html",
  "manifest.webmanifest",
  "css/site.css", "css/home.css", "css/julia-style.css", "css/space-theme.css",
  "css/space-pages.css", "css/about-plus.css", "css/pages.css", "css/projects.css",
  "css/contact-plus.css", "css/experience-plus.css", "css/links.css", "css/links-icons.css",
  "css/orbit-ui.css", "css/gutters.css", "css/unify-theme.css", "css/ask-bot.css",
  "css/bubbles.css", "css/roles.css", "css/light-mode.css",
  "js/julia-main.js", "js/space-loader.js", "js/cursor.js", "js/orbit-ui.js",
  "js/ask-bot.js", "js/bubbles.js", "js/contact-plus.js", "js/mail-link.js",
  "js/experience-plus.js", "js/links.js", "js/crewpass.js", "js/liftoff-jet.js",
  "js/mission-play.js", "js/pwa.js",
  "fonts/Poppins-Regular.ttf", "fonts/Poppins-Medium.ttf", "fonts/Poppins-Bold.ttf",
  "images/favicon.png", "images/favicon.ico", "images/logo-mark.svg", "images/logo-long.svg",
  "images/profile.jpg", "images/julia.jpg", "images/portfolio-qr.png",
  "images/icons/icon-192.png", "images/icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      // add one by one so a single missing file never blocks the install
      Promise.all(CORE.map((url) => cache.add(url).catch(() => null)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("julia-portfolio-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;               // contact form POST etc. go straight to network
  const url = new URL(req.url);
  if (!/^https?:$/.test(url.protocol)) return;
  if (url.hostname === "api.web3forms.com") return;
  if (req.destination === "video" || req.headers.has("range") || /\.mp4$/i.test(url.pathname)) return;   // let the browser stream videos

  // Pages: network first, fall back to cache, then the offline page
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true })
          .then((hit) => hit || caches.match("offline.html"))
      )
    );
    return;
  }

  // Everything else (css, js, fonts, images, CDN icons): cache first, refresh in background
  event.respondWith(
    caches.match(req).then((exact) => exact || caches.match(req, { ignoreSearch: true })).then((hit) => {
      const refresh = fetch(req).then((res) => {
        if (res && (res.ok || res.type === "opaque")) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || refresh;
    })
  );
});