/* ============================================================
   enhance.js — Split Rock Drilling v2
   Cursor · reveals · tilt · parallax · marquee · progress
   No deps. Vanilla.
   ============================================================ */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isFinePointer = window.matchMedia("(pointer: fine)").matches;

  /* ---------------- Custom cursor ---------------- */
  if (isFinePointer && !prefersReducedMotion) {
    document.documentElement.classList.add("has-cursor");

    var dot = document.createElement("div");
    dot.className = "cursor-dot";
    var ring = document.createElement("div");
    ring.className = "cursor-ring";
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    var mx = window.innerWidth / 2, my = window.innerHeight / 2;
    var rx = mx, ry = my;
    var raf;

    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      if (!raf) {
        raf = requestAnimationFrame(loop);
      }
    });

    function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      if (Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    }

    var hoverSel = "a, button, [role=button], input, textarea, select, label, [data-cursor]";
    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest ? e.target.closest(hoverSel) : null;
      if (t) ring.classList.add("is-hover");
    });
    document.addEventListener("mouseout", function (e) {
      var t = e.target.closest ? e.target.closest(hoverSel) : null;
      if (t) ring.classList.remove("is-hover");
    });

    window.addEventListener("mousedown", function () {
      ring.style.setProperty("transform", ring.style.transform + " scale(0.85)");
    });
    window.addEventListener("mouseup", function () {
      ring.style.transform = ring.style.transform.replace(" scale(0.85)", "");
    });

    document.addEventListener("mouseleave", function () {
      dot.style.opacity = "0"; ring.style.opacity = "0";
    });
    document.addEventListener("mouseenter", function () {
      dot.style.opacity = ""; ring.style.opacity = "";
    });
  }

  /* ---------------- Mask-line wrapping (for headlines) ---------------- */
  // Permissive regex — matches <br>, <br/>, <br data-anything>
  var BR_RE = /<br[^>]*>/gi;
  document.querySelectorAll("[data-mask]").forEach(function (el) {
    if (el.dataset.maskWrapped) return;
    var html = el.innerHTML;
    var lines = html.split(BR_RE);
    el.innerHTML = lines.map(function (l) {
      return '<span class="mask-line"><span>' + l + "</span></span>";
    }).join("");
    el.dataset.maskWrapped = "1";
  });

  /* ---------------- Reveals (bulletproof) ---------------- */
  var revealEls = document.querySelectorAll("[data-reveal], [data-reveal-mask]");

  function inViewport(el) {
    var r = el.getBoundingClientRect();
    return r.top < (window.innerHeight || document.documentElement.clientHeight) && r.bottom > 0;
  }

  // Pass 1: immediately reveal anything currently in view (handles above-the-fold)
  requestAnimationFrame(function () {
    revealEls.forEach(function (el) {
      if (inViewport(el)) el.classList.add("is-revealed");
    });
  });

  // Pass 2: IntersectionObserver for below-fold content
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });

    revealEls.forEach(function (el) {
      if (!el.classList.contains("is-revealed")) io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-revealed"); });
  }

  // Pass 3: safety timeout — force-reveal anything still hidden after 1.6s
  setTimeout(function () {
    revealEls.forEach(function (el) { el.classList.add("is-revealed"); });
  }, 1600);

  /* ---------------- Tilt cards ---------------- */
  if (!prefersReducedMotion && isFinePointer) {
    var tilters = document.querySelectorAll("[data-tilt]");
    tilters.forEach(function (card) {
      var rect = null;
      var amount = parseFloat(card.dataset.tiltAmount) || 8;
      function enter() { rect = card.getBoundingClientRect(); }
      function move(e) {
        if (!rect) rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width;
        var y = (e.clientY - rect.top) / rect.height;
        var rotY = (x - 0.5) * amount;
        var rotX = -(y - 0.5) * amount;
        card.style.setProperty("--tilt-rx", rotX + "deg");
        card.style.setProperty("--tilt-ry", rotY + "deg");
      }
      function leave() {
        card.style.setProperty("--tilt-rx", "0deg");
        card.style.setProperty("--tilt-ry", "0deg");
        rect = null;
      }
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mousemove", move);
      card.addEventListener("mouseleave", leave);
    });
  }

  /* ---------------- Mouse parallax ---------------- */
  if (!prefersReducedMotion && isFinePointer) {
    var pxEls = document.querySelectorAll("[data-parallax]");
    if (pxEls.length) {
      var pmx = 0, pmy = 0, ptx = 0, pty = 0;
      window.addEventListener("mousemove", function (e) {
        pmx = (e.clientX / window.innerWidth - 0.5) * 2;
        pmy = (e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });
      (function pxLoop() {
        ptx += (pmx - ptx) * 0.08;
        pty += (pmy - pty) * 0.08;
        pxEls.forEach(function (el) {
          var d = parseFloat(el.dataset.parallax) || 20;
          el.style.transform = "translate3d(" + (ptx * d).toFixed(2) + "px," + (pty * d).toFixed(2) + "px,0)";
        });
        requestAnimationFrame(pxLoop);
      })();
    }
  }

  /* ---------------- Magnetic buttons ---------------- */
  if (!prefersReducedMotion && isFinePointer) {
    document.querySelectorAll(".btn--magnetic").forEach(function (btn) {
      var rect = null;
      btn.addEventListener("mouseenter", function () { rect = btn.getBoundingClientRect(); });
      btn.addEventListener("mousemove", function (e) {
        if (!rect) rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = "translate3d(" + (x * 0.18).toFixed(2) + "px," + (y * 0.18).toFixed(2) + "px,0)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
        rect = null;
      });
    });
  }

  /* ---------------- Scroll progress bar ---------------- */
  var pb = document.querySelector(".progressbar");
  if (pb) {
    window.addEventListener("scroll", function () {
      var doc = document.documentElement;
      var scrolled = (doc.scrollTop || document.body.scrollTop);
      var height = (doc.scrollHeight - doc.clientHeight) || 1;
      pb.style.width = ((scrolled / height) * 100).toFixed(2) + "%";
    }, { passive: true });
  }

  /* ---------------- Marquee — double track for seamless loop ---------------- */
  document.querySelectorAll(".marquee__track").forEach(function (track) {
    var html = track.innerHTML;
    track.innerHTML = html + html;
  });

  /* ---------------- Header shrink on scroll ---------------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var lastY = 0;
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (y > 80) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
      lastY = y;
    }, { passive: true });
  }

  /* ---------------- Count-up numbers (for stats) ---------------- */
  if ("IntersectionObserver" in window) {
    var counters = document.querySelectorAll("[data-count]");
    if (counters.length) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseFloat(el.dataset.count);
          var duration = parseInt(el.dataset.countDuration, 10) || 1400;
          var suffix = el.dataset.countSuffix || "";
          var start = performance.now();
          function tick(now) {
            var t = Math.min(1, (now - start) / duration);
            var eased = 1 - Math.pow(1 - t, 3);
            var val = target * eased;
            var formatted = (target % 1 === 0) ? Math.round(val).toString() : val.toFixed(1);
            el.textContent = formatted + suffix;
            if (t < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          cio.unobserve(el);
        });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { cio.observe(el); });
    }
  }

})();
