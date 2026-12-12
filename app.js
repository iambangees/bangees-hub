/* Bangees hub — renders everything from data.js */
(function () {
  "use strict";
  var D = window.BangeesData;
  var H = window.HubHelpers;
  var esc = H.escapeHtml;
  var state = { category: "All", query: "" };

  function $(id) { return document.getElementById(id); }

  /* Hero stats — computed from the project list */
  var s = H.stats(D.PROJECTS, D.CATEGORIES);
  $("stats").innerHTML =
    '<span class="stat"><b>' + s.total + "</b> projects live</span>" +
    '<span class="stat"><b>' + s.categories + "</b> categories</span>" +
    '<span class="stat"><b>' + s.bots + "</b> Telegram bots</span>" +
    '<span class="stat">Mostly <b>free</b>, no sign-up</span>';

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

  function cardHtml(p) {
    var bot = p.bot
      ? '<a class="bot" href="' + esc(p.bot) + '" target="_blank" rel="noopener">✈️ Open bot</a>'
      : "";
    return '<article class="card">' +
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
      return "<section><h2>" + esc(g.category) +
        ' <span class="count">' + g.projects.length + "</span></h2>" +
        '<div class="grid">' + g.projects.map(cardHtml).join("") + "</div></section>";
    }).join("");
    $("empty").style.display = filtered.length ? "none" : "block";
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

  renderChips();
  renderSections();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
