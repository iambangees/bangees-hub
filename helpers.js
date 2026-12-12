/* Bangees hub helpers — pure logic, shared by app and Node tests (UMD). */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory();
  else root.HubHelpers = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function normalize(s) {
    return String(s || "").toLowerCase().trim();
  }

  /* Filter by category ("All" = everything) and free-text query matching
     name, blurb or category. */
  function filterProjects(projects, category, query) {
    var q = normalize(query);
    return projects.filter(function (p) {
      if (category && category !== "All" && p.category !== category) return false;
      if (!q) return true;
      return normalize(p.name).indexOf(q) !== -1 ||
        normalize(p.blurb).indexOf(q) !== -1 ||
        normalize(p.category).indexOf(q) !== -1;
    });
  }

  /* Group projects by category, preserving the given category order.
     Empty groups are dropped. */
  function groupByCategory(projects, categories) {
    return categories.map(function (cat) {
      return {
        category: cat,
        projects: projects.filter(function (p) { return p.category === cat; })
      };
    }).filter(function (g) { return g.projects.length > 0; });
  }

  function countByCategory(projects, category) {
    if (!category || category === "All") return projects.length;
    return projects.filter(function (p) { return p.category === category; }).length;
  }

  /* Stats for hero chips — computed from data, never hardcoded. */
  function stats(projects, categories) {
    return {
      total: projects.length,
      categories: categories.filter(function (c) {
        return countByCategory(projects, c) > 0;
      }).length,
      bots: projects.filter(function (p) { return !!p.bot; }).length
    };
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  return {
    normalize: normalize,
    filterProjects: filterProjects,
    groupByCategory: groupByCategory,
    countByCategory: countByCategory,
    stats: stats,
    escapeHtml: escapeHtml
  };
});
