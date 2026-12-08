(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Opening "Hey!" screen: Home only, once per session.
  var splash = document.querySelector(".splash");
  if (splash) {
    var seen = false;
    try { seen = sessionStorage.getItem("tmw-hey") === "1"; } catch (e) {}
    if (seen || reduceMotion) {
      document.body.classList.remove("has-splash");
    } else {
      document.body.classList.add("splash-open");
      var words = splash.querySelectorAll(".splash-line span, .splash-line mark");
      words.forEach(function (w, i) { w.style.animationDelay = 0.45 + i * 0.11 + "s"; });
      var closed = false;
      var close = function () {
        if (closed) return;
        closed = true;
        try { sessionStorage.setItem("tmw-hey", "1"); } catch (e) {}
        splash.classList.add("leaving");
        document.body.classList.remove("splash-open");
        setTimeout(function () { document.body.classList.remove("has-splash"); }, 750);
        document.removeEventListener("keydown", close);
      };
      splash.addEventListener("click", close);
      document.addEventListener("keydown", close);
      setTimeout(close, 3400);
    }
  }

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
  }

  // Scroll reveal with a small stagger
  var revealTargets = document.querySelectorAll(".reveal, .walk-cta");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.transitionDelay = Math.min(siblings, 5) * 80 + "ms";
        el.classList.add("is-in");
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-in"); });
  }

  // Horizontal reels: drag with mouse, arrow buttons
  document.querySelectorAll("[data-reel]").forEach(function (reel) {
    var down = false, startX = 0, startScroll = 0, moved = false;
    reel.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startScroll = reel.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; reel.classList.add("dragging"); }
      reel.scrollLeft = startScroll - dx;
    });
    window.addEventListener("pointerup", function () {
      down = false;
      setTimeout(function () { reel.classList.remove("dragging"); }, 0);
    });
    reel.addEventListener("click", function (e) { if (moved) e.preventDefault(); }, true);

    var section = reel.closest("section");
    var step = function (dir) {
      var item = reel.querySelector(".reel-item");
      var dist = item ? item.getBoundingClientRect().width + 32 : 300;
      reel.scrollBy({ left: dir * dist, behavior: reduceMotion ? "auto" : "smooth" });
    };
    if (section) {
      var prev = section.querySelector("[data-reel-prev]");
      var next = section.querySelector("[data-reel-next]");
      if (prev) prev.addEventListener("click", function () { step(-1); });
      if (next) next.addEventListener("click", function () { step(1); });
    }
  });

  // Cassette ending: the number types out once, then stays.
  document.querySelectorAll(".typed-number").forEach(function (el) {
    var text = el.getAttribute("data-number");
    var out = el.querySelector(".typed-text");
    if (reduceMotion || !("IntersectionObserver" in window)) { el.classList.add("done"); return; }
    out.textContent = "";
    var obs = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      var i = 0;
      var tick = setInterval(function () {
        i += 1;
        out.textContent = text.slice(0, i);
        if (i >= text.length) { clearInterval(tick); setTimeout(function () { el.classList.add("done"); }, 600); }
      }, 85);
    }, { threshold: 0.6 });
    obs.observe(el);
  });

  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
