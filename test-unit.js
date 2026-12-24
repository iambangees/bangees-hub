/* Bangees hub unit tests — node test-unit.js */
const H = require("./site/helpers.js");
const D = require("./site/data.js");
const I = require("./site/icons.js");
let pass = 0, fail = 0;
function ok(name, cond) {
  if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); }
}

/* Data integrity */
ok("41 projects listed", D.PROJECTS.length === 41);
ok("5 categories", D.CATEGORIES.length === 5);
ok("every project category is known",
  D.PROJECTS.every(p => D.CATEGORIES.includes(p.category)));
ok("every project has name/icon/blurb/https url",
  D.PROJECTS.every(p => p.name && p.icon && p.blurb && p.url.startsWith("https://")));
ok("project names unique",
  new Set(D.PROJECTS.map(p => p.name)).size === D.PROJECTS.length);
ok("5 bot links", D.PROJECTS.filter(p => p.bot).length === 5);
ok("bot links are t.me", D.PROJECTS.filter(p => p.bot)
  .every(p => p.bot.startsWith("https://t.me/")));
ok("YouTube social present with real handle",
  D.SOCIALS.some(s => s.url === "https://www.youtube.com/@iambangees"));
ok("GitHub/X/Telegram socials present",
  ["https://github.com/iambangees", "https://x.com/iamBangees",
   "https://t.me/iambangees", "https://t.me/fireliker",
   "https://t.me/BangeesWebsitesBot"]
    .every(u => D.SOCIALS.some(s => s.url === u)));
ok("Airtime Bridge labelled test phase",
  /test phase/i.test(D.PROJECTS.find(p => p.name === "Airtime Bridge").blurb));

/* Filtering */
ok("All + no query returns everything",
  H.filterProjects(D.PROJECTS, "All", "").length === 41);
ok("category filter Games = 6",
  H.filterProjects(D.PROJECTS, "Games", "").length === 6);
ok("category filter AI = 7",
  H.filterProjects(D.PROJECTS, "AI & Smart Tools", "").length === 7);
ok("search 'jamb' finds PrepNaija only",
  H.filterProjects(D.PROJECTS, "All", "jamb").map(p => p.name).join() === "PrepNaija");
ok("search is case-insensitive",
  H.filterProjects(D.PROJECTS, "All", "POCKETMIND").length === 1);
ok("search 'offline' finds PocketMind",
  H.filterProjects(D.PROJECTS, "All", "offline").some(p => p.name === "PocketMind"));
ok("search with no match = 0",
  H.filterProjects(D.PROJECTS, "All", "zzzznope").length === 0);
ok("category + query combine",
  H.filterProjects(D.PROJECTS, "Games", "orange").length === 1);
ok("query trims whitespace",
  H.filterProjects(D.PROJECTS, "All", "  aeris  ").length === 1);

/* Grouping + counts + stats */
const groups = H.groupByCategory(D.PROJECTS, D.CATEGORIES);
ok("5 groups in order", groups.length === 5 &&
  groups[0].category === "AI & Smart Tools" &&
  groups[4].category === "Platforms & Business");
ok("group counts sum to total",
  groups.reduce((a, g) => a + g.projects.length, 0) === 41);
ok("empty groups dropped",
  H.groupByCategory(H.filterProjects(D.PROJECTS, "Games", ""), D.CATEGORIES).length === 1);
ok("countByCategory All", H.countByCategory(D.PROJECTS, "All") === 41);
ok("countByCategory Everyday = 19",
  H.countByCategory(D.PROJECTS, "Everyday Tools") === 19);
const s = H.stats(D.PROJECTS, D.CATEGORIES);
ok("stats computed", s.total === 41 && s.categories === 5 && s.bots === 5);

/* Escaping */
ok("escapeHtml", H.escapeHtml('<a href="x">&\'') ===
  "&lt;a href=&quot;x&quot;&gt;&amp;&#39;");
ok("normalize", H.normalize("  AbC ") === "abc");


/* Icon registry (custom SVG system, zero emoji) */
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
ok("every project icon exists in registry",
  D.PROJECTS.every(p => !!I.ICONS[p.icon]));
ok("every social icon exists in registry",
  D.SOCIALS.every(p => !!I.ICONS[p.icon]));
ok("every category has an icon",
  ["All"].concat(D.CATEGORIES).every(c => !!I.ICONS[I.CATEGORY_ICONS[c]]));
ok("project icons are unique",
  new Set(D.PROJECTS.map(p => p.icon)).size === D.PROJECTS.length);
ok("no emoji in data icons",
  D.PROJECTS.concat(D.SOCIALS).every(p => !EMOJI.test(p.icon)));
ok("no emoji anywhere in icon registry markup",
  Object.values(I.ICONS).every(v => !EMOJI.test(v)));
ok("icon() renders svg with size",
  I.icon("brain", 30).includes('<svg') && I.icon("brain", 30).includes('width="30"'));
ok("icon() falls back for unknown name", I.icon("nope", 20).includes("<svg"));
ok("registry has 50+ icons", Object.keys(I.ICONS).length >= 50);

console.log("\n" + pass + "/" + (pass + fail) + " unit tests passed");
process.exit(fail ? 1 : 0);

