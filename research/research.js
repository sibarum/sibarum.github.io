// The research pages' few moving parts: the loop on the landing page, a note's contents list, and the filter on results.html.
// Every page reads in full without this file.
(function () {
  "use strict";

  // The loop: x + y = s and x * y = p, for whole numbers s and p. What fits is the two roots of x^2 - s x + p.
  var loop = document.querySelector(".loop");
  if (loop) {
    var v = { s: 0, p: 1 };
    var minus = function (n) { return String(n).replace("-", "\u2212"); };
    var solve = function (s, p) {
      var d = s * s - 4 * p, m = Math.abs(d), k = 1;
      for (var f = 2; f * f <= m; f++) while (m % (f * f) === 0) { m /= f * f; k *= f; }
      if (d === 0) return [minus(s / 2) + " twice", "Fractions are enough."];
      if (d > 0 && m === 1) return [minus((s - k) / 2) + " and " + minus((s + k) / 2), "Fractions are enough."];
      var half = s % 2 !== 0 || k % 2 !== 0;
      if (!half) { s /= 2; k /= 2; }
      var root = (k > 1 ? k : "") + (d < 0 ? "i" : "") + (m > 1 ? "\u221a" + m : "");
      if (root === "") root = "1";
      var out = (s ? minus(s) + " \u00b1 " : "\u00b1") + root;
      if (half) out = (s ? "(" + out + ")" : out) + "/2";
      return [out, d < 0 ? "No fraction fits, and nothing on the number line does. The loop asks for i." : "No fraction fits. The loop asks for a square root."];
    };
    var show = function () {
      var r = solve(v.s, v.p);
      loop.querySelector("[data-s]").textContent = minus(v.s);
      loop.querySelector("[data-p]").textContent = minus(v.p);
      loop.querySelector(".fits").textContent = r[0];
      loop.querySelector(".note").textContent = r[1];
    };
    loop.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var k = b.dataset.k;
      v[k] = Math.max(-12, Math.min(12, v[k] + Number(b.dataset.by)));
      show();
    });
    show();
  }

  // Contents: folded on a narrow screen, and marking the section being read on a wide one.
  var toc = document.querySelector(".toc");
  if (toc) {
    var button = toc.querySelector("button");
    var fold = function (open) { toc.classList.toggle("show", open); button.setAttribute("aria-expanded", open); };
    button.addEventListener("click", function () { fold(!toc.classList.contains("show")); });
    toc.addEventListener("click", function (e) { if (e.target.closest("a")) fold(false); });
    var links = [].slice.call(toc.querySelectorAll("a"));
    var heads = links.map(function (a) { return document.getElementById(a.hash.slice(1)); });
    var now = null, waiting = false;
    var mark = function () {
      waiting = false;
      var at = 0;
      heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) at = i; });
      if (links[at] === now) return;
      if (now) now.classList.remove("now");
      now = links[at];
      now.classList.add("now");
      if (getComputedStyle(toc).position === "sticky") toc.scrollTop = now.offsetTop - toc.clientHeight / 2;
    };
    addEventListener("scroll", function () { if (!waiting) { waiting = true; requestAnimationFrame(mark); } }, { passive: true });
    mark();
  }

  // Results: show only those checked one way.
  var pick = document.querySelector(".pick");
  if (pick) pick.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    pick.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    document.querySelectorAll(".rows li").forEach(function (li) { li.hidden = b.dataset.by !== "all" && li.dataset.by !== b.dataset.by; });
  });
})();
