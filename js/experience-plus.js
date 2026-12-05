/* Experience page: skill filter + active section tab */
(function () {
  "use strict";

  // Skill bubbles filter
  var bubbles = Array.prototype.slice.call(document.querySelectorAll(".xp-b"));
  var filters = Array.prototype.slice.call(document.querySelectorAll(".xp-filters button"));
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.getAttribute("data-skill");
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      bubbles.forEach(function (b) {
        b.classList.toggle("dim", group !== "all" && b.getAttribute("data-group") !== group);
      });
    });
  });

  // Highlight the tab of the section being read
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".xp-tabs a"));
  if (!("IntersectionObserver" in window) || !tabs.length) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      tabs.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  tabs.forEach(function (a) {
    var s = document.querySelector(a.getAttribute("href"));
    if (s) io.observe(s);
  });
})();

/* Certificate viewer: click a card to see the certificate and download it */
(function () {
  "use strict";
  var cards = Array.prototype.slice.call(document.querySelectorAll("button.xp-cert[data-cert]"));
  if (!cards.length) return;

  var dlg = document.createElement("dialog");
  dlg.className = "cv";
  dlg.setAttribute("aria-labelledby", "cv-title");
  dlg.innerHTML =
    '<div class="cv-box">' +
      '<div class="cv-top"><h3 class="cv-title" id="cv-title"></h3>' +
        '<button type="button" class="cv-btn cv-close" aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div>' +
      '<div class="cv-img"><img alt=""></div>' +
      '<div class="cv-bar"><span class="cv-count"></span>' +
        '<div class="cv-btns">' +
          '<button type="button" class="cv-btn cv-prev" aria-label="Previous certificate"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>' +
          '<button type="button" class="cv-btn cv-next" aria-label="Next certificate"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>' +
          '<a class="cv-btn cv-dl" download><i class="fa-solid fa-download" aria-hidden="true"></i><span>Download</span></a>' +
        '</div></div>' +
    '</div>';
  document.body.appendChild(dlg);

  var img = dlg.querySelector("img"), title = dlg.querySelector(".cv-title"),
      count = dlg.querySelector(".cv-count"), dl = dlg.querySelector(".cv-dl"),
      idx = 0, opener = null;

  function show(i) {
    idx = (i + cards.length) % cards.length;
    var c = cards[idx], src = c.getAttribute("data-cert"), t = c.getAttribute("data-title");
    img.src = src;
    img.alt = "Certificate: " + t;
    title.textContent = t;
    count.textContent = (idx + 1) + " of " + cards.length;
    dl.href = src;
    dl.setAttribute("download", src.split("/").pop());
  }
  function open(i, from) {
    opener = from;
    show(i);
    if (!dlg.open) dlg.showModal();
  }

  cards.forEach(function (c, i) { c.addEventListener("click", function () { open(i, c); }); });
  dlg.querySelector(".cv-close").addEventListener("click", function () { dlg.close(); });
  dlg.querySelector(".cv-prev").addEventListener("click", function () { show(idx - 1); });
  dlg.querySelector(".cv-next").addEventListener("click", function () { show(idx + 1); });
  // click on the dark backdrop closes it
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", function () { img.removeAttribute("src"); if (opener) opener.focus(); });
  // arrow keys move between certificates, without also flipping the site's pages
  document.addEventListener("keydown", function (e) {
    if (!dlg.open) return;
    if (e.key === "ArrowLeft") { e.stopImmediatePropagation(); show(idx - 1); }
    else if (e.key === "ArrowRight") { e.stopImmediatePropagation(); show(idx + 1); }
  }, true);
})();
