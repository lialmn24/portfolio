(function () {
  "use strict";
  var list = document.getElementById("xpBubbles");
  if (!list) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var items = Array.prototype.slice.call(list.querySelectorAll(".xp-b")).map(function (el) {
    return {
      el: el,
      ph: Math.random() * 6.283, ph2: Math.random() * 6.283,
      sx: 0.25 + Math.random() * 0.35, sy: 0.3 + Math.random() * 0.4,
      ax: 12 + Math.random() * 16, ay: 14 + Math.random() * 18,
      x: 0, y: 0
    };
  });
  if (!items.length) return;
  list.classList.add("is-live");

  var mx = -9999, my = -9999, RADIUS = 160, PUSH = 70;
  window.addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.addEventListener("pointerleave", function () { mx = my = -9999; });
  window.addEventListener("pointerup", function (e) { if (e.pointerType === "touch") mx = my = -9999; });

  list.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".xp-b") : null;
    if (!b) return;
    b.classList.remove("pop");
    void b.offsetWidth;
    b.classList.add("pop");
    setTimeout(function () { b.classList.remove("pop"); }, 600);
  });

  var visible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { rootMargin: "100px" }).observe(list);
  }

  function frame(ms) {
    if (visible && !document.hidden) {
      var t = ms / 1000, i, it, r, bx, by, dx, dy, d, f, tx, ty, rects = [];
      for (i = 0; i < items.length; i++) rects.push(items[i].el.getBoundingClientRect());
      for (i = 0; i < items.length; i++) {
        it = items[i]; r = rects[i];
        bx = r.left + r.width / 2 - it.x;
        by = r.top + r.height / 2 - it.y;
        tx = Math.sin(t * it.sx + it.ph) * it.ax + Math.sin(t * it.sx * 2.1 + it.ph2) * it.ax * 0.3;
        ty = Math.cos(t * it.sy + it.ph2) * it.ay;
        dx = bx - mx; dy = by - my; d = Math.sqrt(dx * dx + dy * dy);
        if (d < RADIUS && d > 0.1) {
          f = Math.pow(1 - d / RADIUS, 2) * PUSH;
          tx += dx / d * f; ty += dy / d * f;
        }
        it.x += (tx - it.x) * 0.08;
        it.y += (ty - it.y) * 0.08;
        it.el.style.translate = it.x.toFixed(1) + "px " + it.y.toFixed(1) + "px";
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();