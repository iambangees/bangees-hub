/* Bangees hub — renders everything from data.js */
(function () {
  "use strict";
  var D = window.BangeesData;
  var H = window.HubHelpers;
  var esc = H.escapeHtml;
  var state = { category: "All", query: "" };
  var reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(id) { return document.getElementById(id); }

  /* Hero stats — computed from the project list, numbers count up */
  var s = H.stats(D.PROJECTS, D.CATEGORIES);
  $("stats").innerHTML =
    '<span class="stat"><b data-count="' + s.total + '">' + s.total + "</b> projects live</span>" +
    '<span class="stat"><b data-count="' + s.categories + '">' + s.categories + "</b> categories</span>" +
    '<span class="stat"><b data-count="' + s.bots + '">' + s.bots + "</b> Telegram bots</span>" +
    '<span class="stat">Mostly <b>free</b>, no sign-up</span>';
  if (!reducedMotion) {
    Array.prototype.forEach.call(
      $("stats").querySelectorAll("[data-count]"), function (el) {
        var target = parseInt(el.getAttribute("data-count"), 10);
        var start = null, dur = 950;
        el.textContent = "0";
        function tick(ts) {
          if (!start) start = ts;
          var t = Math.min(1, (ts - start) / dur);
          var eased = 1 - Math.pow(1 - t, 3);
          el.textContent = String(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
  }

  /* Marquee of project names (duplicated once for a seamless loop) */
  var marqueeHtml = D.PROJECTS.map(function (p) {
    return "<span>" + esc(p.name) + "</span><i>✦</i>";
  }).join("");
  $("marqueeTrack").innerHTML = marqueeHtml + marqueeHtml;

  /* Hero socials */
  $("heroSocials").innerHTML = D.SOCIALS.map(function (so) {
    return '<a class="social" href="' + esc(so.url) + '" target="_blank" rel="noopener">' +
      esc(so.icon) + " " + esc(so.name) + " <span>" + esc(so.handle) + "</span></a>";
  }).join("");

  /* Category chips */
  var chipCats = ["All"].concat(D.CATEGORIES);
  function renderChips() {
    $("chips").innerHTML = chipCats.map(function (cat) {
      var n = H.countByCategory(D.PROJECTS, cat);
      return '<button class="chip' + (state.category === cat ? " active" : "") +
        '" data-cat="' + esc(cat) + '" role="tab" aria-selected="' +
        (state.category === cat) + '">' + esc(cat) +
        ' <span class="n">' + n + "</span></button>";
    }).join("");
    Array.prototype.forEach.call($("chips").children, function (btn) {
      btn.addEventListener("click", function () {
        state.category = btn.getAttribute("data-cat");
        renderChips();
        renderSections();
      });
    });
  }

  function cardHtml(p, i) {
    var bot = p.bot
      ? '<a class="bot" href="' + esc(p.bot) + '" target="_blank" rel="noopener">✈️ Open bot</a>'
      : "";
    return '<article class="card reveal" data-cat="' + esc(p.category) +
      '" style="--d:' + (i % 8) + '">' +
      '<a class="cardLink" href="' + esc(p.url) + '" target="_blank" rel="noopener" aria-label="' + esc(p.name) + '"></a>' +
      '<div class="icon" aria-hidden="true">' + esc(p.icon) + "</div>" +
      "<h3>" + esc(p.name) + "</h3>" +
      "<p>" + esc(p.blurb) + "</p>" +
      '<span class="tag">' + esc(p.category) + "</span>" + bot +
      "</article>";
  }

  function renderSections() {
    var filtered = H.filterProjects(D.PROJECTS, state.category, state.query);
    var groups = H.groupByCategory(filtered, D.CATEGORIES);
    $("sections").innerHTML = groups.map(function (g) {
      return '<section data-cat="' + esc(g.category) + '"><h2>' + esc(g.category) +
        ' <span class="count">' + g.projects.length + "</span></h2>" +
        '<div class="grid">' + g.projects.map(cardHtml).join("") + "</div></section>";
    }).join("");
    $("empty").style.display = filtered.length ? "none" : "block";
    observeReveals();
  }

  /* Staggered entrance as cards scroll into view */
  var revealObserver = (!reducedMotion && "IntersectionObserver" in window)
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            revealObserver.unobserve(en.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" })
    : null;
  function observeReveals() {
    var cards = $("sections").querySelectorAll(".reveal:not(.in)");
    Array.prototype.forEach.call(cards, function (card) {
      if (revealObserver) revealObserver.observe(card);
      else card.classList.add("in");
    });
  }

  $("search").addEventListener("input", function (e) {
    state.query = e.target.value;
    renderSections();
  });

  /* About / contact grid */
  $("contactGrid").innerHTML = D.SOCIALS.map(function (so) {
    return '<a class="contact" href="' + esc(so.url) + '" target="_blank" rel="noopener">' +
      '<span class="ci" aria-hidden="true">' + esc(so.icon) + "</span>" +
      "<span><b>" + esc(so.name) + "</b><span>" + esc(so.handle) + "</span></span></a>";
  }).join("");

  $("year").textContent = new Date().getFullYear();
  $("footerSocials").innerHTML = D.SOCIALS.map(function (so) {
    return '<a href="' + esc(so.url) + '" target="_blank" rel="noopener">' +
      esc(so.name) + "</a>";
  }).join(" · ");

  /* Pointer glow + per-card spotlight (fine pointers only) */
  if (!reducedMotion && window.matchMedia &&
      window.matchMedia("(pointer: fine)").matches) {
    var glowQueued = false;
    document.addEventListener("pointermove", function (e) {
      if (glowQueued) return;
      glowQueued = true;
      requestAnimationFrame(function () {
        glowQueued = false;
        document.body.classList.add("pointerOn");
        document.body.style.setProperty("--mx", e.clientX + "px");
        document.body.style.setProperty("--my", e.clientY + "px");
        var card = e.target && e.target.closest
          ? e.target.closest(".card") : null;
        if (card) {
          var r = card.getBoundingClientRect();
          card.style.setProperty("--cx", (e.clientX - r.left) + "px");
          card.style.setProperty("--cy", (e.clientY - r.top) + "px");
        }
      });
    }, { passive: true });
  }

  renderChips();
  renderSections();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
