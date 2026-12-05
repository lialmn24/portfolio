/* Registers the service worker and powers the "Install app" button. */
(function () {
  "use strict";

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () { /* ignore */ });
    });
  }

  var deferred = null;
  var standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

  function buttons() { return document.querySelectorAll("[data-install]"); }
  function toast(msg) {
    var t = document.createElement("div");
    t.textContent = msg;
    t.setAttribute("role", "status");
    t.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);max-width:90vw;padding:.8rem 1.2rem;border-radius:14px;background:#14185a;color:#fff;border:1px solid #7b8cff;z-index:99999;font:500 .95rem system-ui,sans-serif;text-align:center";
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 5000);
  }
  function show() { if (!standalone) buttons().forEach(function (b) { b.hidden = false; }); }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); deferred = e; show();
  });
  window.addEventListener("appinstalled", function () {
    deferred = null; buttons().forEach(function (b) { b.hidden = true; });
  });

  document.addEventListener("DOMContentLoaded", function () {
    if (isIOS) show();   // iOS never fires beforeinstallprompt, so show the button with a hint
    buttons().forEach(function (b) {
      b.addEventListener("click", function () {
        if (deferred) {
          deferred.prompt();
          deferred.userChoice.then(function () { deferred = null; });
        } else if (isIOS) {
          toast("Tap the Share button, then \u201cAdd to Home Screen\u201d.");
        } else {
          toast("Use your browser menu \u2192 \u201cInstall app\u201d or \u201cAdd to Home screen\u201d.");
        }
      });
    });
  });
})();