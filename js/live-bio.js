/* ==========================================================
   Live biography for about.html
   The text, the numbers and the clock rebuild themselves every
   time the page opens (clock: every second). Edit CONFIG only.
   ========================================================== */
"use strict";

(function () {
  const root = document.getElementById("liveBio");
  if (!root) return;

  /* ---- EDIT HERE ---- */
  const CONFIG = {
    name: "Julia Cassandra U. Alemania",
    birthdate: "",                 // "YYYY-MM-DD" to show age automatically; leave empty to hide it
    collegeStart: "2024-08-01",    // first day of BSIT (used for year level and time in BSIT)
    program: "BS Information Technology",
    school: "La Consolacion College Tanauan",
    city: "Tanauan City, Batangas",
    honors: "Dean\u2019s Lister 2025",
    projects: 3,
    certificates: 15,
    github: ["lialmn24", "lcct-24-13115"],
    timezone: "Asia/Manila"
  };
  /* ------------------- */

  const $ = (sel) => root.querySelector(sel);
  const tz = CONFIG.timezone;
  const plural = (n, w, many) => n + " " + (n === 1 ? w : (many || w + "s"));

  function ordinal(n) {
    const s = ["th", "st", "nd", "rd"], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  function nowInZone() {
    return new Date(new Date().toLocaleString("en-US", { timeZone: tz }));
  }

  function diffYM(from, to) {
    let y = to.getFullYear() - from.getFullYear();
    let m = to.getMonth() - from.getMonth();
    if (to.getDate() < from.getDate()) m--;
    if (m < 0) { y--; m += 12; }
    return { y: Math.max(y, 0), m: Math.max(m, 0) };
  }

  function ymText(d) {
    const parts = [];
    if (d.y) parts.push(plural(d.y, "year"));
    if (d.m || !d.y) parts.push(plural(d.m, "month"));
    return parts.join(" and ");
  }

  function yearLevel(now, start) {
    const ayStart = now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1;
    const startAy = start.getMonth() >= 7 ? start.getFullYear() : start.getFullYear() - 1;
    return ayStart - startAy + 1;
  }

  function ago(iso) {
    const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
    if (s < 3600) return plural(Math.max(1, Math.round(s / 60)), "minute") + " ago";
    if (s < 86400) return plural(Math.round(s / 3600), "hour") + " ago";
    if (s < 86400 * 60) return plural(Math.round(s / 86400), "day") + " ago";
    return plural(Math.round(s / (86400 * 30)), "month") + " ago";
  }

  const fmtTime = new Intl.DateTimeFormat("en-PH", { timeZone: tz, hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true });
  const fmtDate = new Intl.DateTimeFormat("en-PH", { timeZone: tz, weekday: "long", year: "numeric", month: "long", day: "numeric" });

  const start = new Date(CONFIG.collegeStart + "T00:00:00");
  const birth = CONFIG.birthdate ? new Date(CONFIG.birthdate + "T00:00:00") : null;
  const git = { repos: null, latest: null };

  function setText(sel, text) {
    const el = $(sel);
    if (el) el.textContent = text;
  }

  function render() {
    const now = nowInZone();
    const level = yearLevel(now, start);
    const inBsit = diffYM(start, now);
    const age = birth && !isNaN(birth) ? diffYM(birth, now).y : null;

    setText("[data-lb=time]", fmtTime.format(new Date()));
    setText("[data-lb=date]", fmtDate.format(new Date()));
    setText("[data-lb=level]", level >= 1 && level <= 4 ? ordinal(level) + " year" : level > 4 ? "Graduate" : "Incoming");
    setText("[data-lb=since]", ymText(inBsit));
    setText("[data-lb=projects]", String(CONFIG.projects));
    setText("[data-lb=certs]", String(CONFIG.certificates));

    const ageTile = $("[data-lb-tile=age]");
    if (ageTile) {
      ageTile.hidden = age === null;
      if (age !== null) setText("[data-lb=age]", String(age));
    }

    /* the biography sentence, rebuilt from the live values */
    const who = age !== null ? "a " + age + "-year-old " : "a ";
    const status = level > 4 ? "graduate of the " + CONFIG.program + " program" : level >= 1 ? ordinal(level) + "-year " + CONFIG.program + " student" : "incoming " + CONFIG.program + " student";
    const p1 = CONFIG.name + " is " + who + status + " at " + CONFIG.school + " in " + CONFIG.city + ". She started her IT journey " + ymText(inBsit) + " ago.";
    const p2 = "So far she has built " + plural(CONFIG.projects, "project") + ", earned " + plural(CONFIG.certificates, "certificate") + " and made it to the " + CONFIG.honors + " list. As of " + fmtDate.format(new Date()) + ", this page is up to date.";
    setText("[data-lb=bio1]", p1);
    setText("[data-lb=bio2]", p2);

    if (git.repos !== null) {
      setText("[data-lb=repos]", String(git.repos));
      setText("[data-lb=last]", git.latest ? ago(git.latest.when) : "n/a");
      setText("[data-lb=gitline]", git.latest
        ? "On GitHub she has " + plural(git.repos, "public repository", "repositories") + ", and her latest update was to \u201c" + git.latest.name + "\u201d " + ago(git.latest.when) + "."
        : "");
    }
  }

  /* GitHub numbers (public API, no key). Cached 10 minutes in sessionStorage. */
  function loadGithub() {
    const KEY = "lb-github";
    try {
      const c = JSON.parse(sessionStorage.getItem(KEY) || "null");
      if (c && Date.now() - c.t < 600000) { git.repos = c.repos; git.latest = c.latest; render(); return; }
    } catch (e) { /* ignore */ }

    Promise.all(CONFIG.github.map(function (u) {
      return fetch("https://api.github.com/users/" + u + "/repos?per_page=100&sort=pushed")
        .then(function (r) { return r.ok ? r.json() : []; })
        .catch(function () { return []; });
    })).then(function (lists) {
      const all = [].concat.apply([], lists).filter(function (r) { return r && !r.fork; });
      if (!all.length) return;
      all.sort(function (a, b) { return new Date(b.pushed_at) - new Date(a.pushed_at); });
      git.repos = all.length;
      git.latest = { name: all[0].name, when: all[0].pushed_at };
      try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), repos: git.repos, latest: git.latest })); } catch (e) { /* ignore */ }
      render();
    });
  }

  render();
  setInterval(function () { setText("[data-lb=time]", fmtTime.format(new Date())); }, 1000);
  setInterval(render, 60000);
  loadGithub();
})();
