/* Bangees hub — single source of truth. Edit here to add/remove projects
   or update socials; the page renders everything from this file. */
(function (root) {
  "use strict";

  var SOCIALS = [
    { name: "GitHub", handle: "@iambangees", url: "https://github.com/iambangees", icon: "github" },
    { name: "X", handle: "@iamBangees", url: "https://x.com/iamBangees", icon: "xBrand" },
    { name: "Bangees Labs", handle: "@bangeeslabs", url: "https://x.com/bangeeslabs", icon: "flask" },
    { name: "YouTube", handle: "@iambangees", url: "https://www.youtube.com/@iambangees", icon: "youtube" },
    { name: "Telegram", handle: "@iambangees", url: "https://t.me/iambangees", icon: "telegram" },
    { name: "Telegram Channel", handle: "@fireliker", url: "https://t.me/fireliker", icon: "megaphone" },
    { name: "Websites Bot", handle: "@BangeesWebsitesBot", url: "https://t.me/BangeesWebsitesBot", icon: "rocket" }
  ];

  var CATEGORIES = [
    "AI & Smart Tools",
    "Bots & Mini Apps",
    "Games",
    "Everyday Tools",
    "Platforms & Business"
  ];

  /* icon: name in the custom SVG registry (icons.js) — never emoji.
     bot: optional Telegram bot link shown as a second button on the card. */
  var PROJECTS = [
    /* AI & Smart Tools */
    { name: "PocketMind", icon: "brain", category: "AI & Smart Tools",
      url: "https://iambangees.github.io/pocketmind/",
      blurb: "Offline AI that lives on your phone — download once, chat with no internet." },
    { name: "SeeForMe", icon: "eye", category: "AI & Smart Tools",
      url: "https://iambangees.github.io/see-for-me/",
      blurb: "Point, tap, listen — a camera that speaks what it sees." },
    { name: "Text Lens", icon: "scanText", category: "AI & Smart Tools",
      url: "https://iambangees.github.io/text-lens/",
      blurb: "Snap any text, copy it. OCR that runs in your browser." },
    { name: "PicToDraw", icon: "pencilDraw", category: "AI & Smart Tools",
      url: "https://iambangees.github.io/pic-to-draw/",
      blurb: "Learn to draw any picture, step by step." },
    { name: "CutLab", icon: "scissors", category: "AI & Smart Tools",
      url: "https://iambangees.github.io/cutlab/",
      blurb: "CapCut-style video editor in your browser — timeline, text, filters, music, export." },
    { name: "TrendLab", icon: "clapper", category: "AI & Smart Tools",
      url: "https://iambangees.github.io/trend-lab/",
      blurb: "Put your face and body into trend videos." },
    { name: "Scan to 3D", icon: "cubeScan", category: "AI & Smart Tools",
      url: "https://iambangees.github.io/scan-to-3d/",
      blurb: "360° scan an item, spin it, export a printable STL." },

    /* Bots & Mini Apps */
    { name: "EPL Banter Naija", icon: "megaphone", category: "Bots & Mini Apps",
      url: "https://iambangees.github.io/epl-banter/",
      bot: "https://t.me/EPLBanterNaijaBot",
      blurb: "Festive Premier League predictions, banter cards in English & Pidgin, and a club league table." },
    { name: "DataCheck Naija", icon: "signalCheck", category: "Bots & Mini Apps",
      url: "https://iambangees.github.io/data-check/",
      bot: "https://t.me/DataCheckNaijaBot",
      blurb: "Compare MTN, Airtel, Glo & T2 data bundles by real ₦/GB value." },
    { name: "PrepNaija", icon: "gradCap", category: "Bots & Mini Apps",
      url: "https://iambangees.github.io/prepnaija/",
      bot: "https://t.me/PrepNaijaJambBot",
      blurb: "JAMB practice — daily quiz, subject drills, timed mocks with projected score." },
    { name: "Orange Hunt Mini", icon: "orangePhone", category: "Bots & Mini Apps",
      url: "https://iambangees.github.io/orange-hunt-mini/",
      bot: "https://t.me/orange_hunt_bot",
      blurb: "The daily orchard game inside Telegram, with leaderboard and Stars revives." },
    { name: "TONScope", icon: "telescope", category: "Bots & Mini Apps",
      url: "https://iambangees.github.io/tonscope/",
      bot: "https://t.me/TONScopeBot",
      blurb: "Explore the Telegram & TON ecosystem — prices, tokens, usernames, tools." },
    { name: "Bangees Websites Bot", icon: "rocket", category: "Bots & Mini Apps",
      url: "https://t.me/BangeesWebsitesBot",
      blurb: "Get a free one-page website demo for your business, right in Telegram." },

    /* Games */
    { name: "Padi", icon: "pawCat", category: "Games",
      url: "https://iambangees.github.io/padi/",
      blurb: "Your personal phone pet — a 3D cat who repeats your voice, does backflips, sings, and chats in English or Pidgin." },
    { name: "Orange Hunt", icon: "orangeTarget", category: "Games",
      url: "https://orange-hunting-game.vercel.app",
      blurb: "The original — tap oranges, dodge bombs, beat the clock." },
    { name: "Pipe Dash", icon: "pipe", category: "Games",
      url: "https://iambangees.github.io/pipe-dash/",
      blurb: "One-button runner. Jump, double jump, that's it." },
    { name: "In-Game-Me", icon: "gamepad", category: "Games",
      url: "https://iambangees.github.io/in-game-me/",
      blurb: "Upload your photo and play as yourself in an endless runner." },
    { name: "Beat Lab", icon: "drumPads", category: "Games",
      url: "https://iambangees.github.io/beat-lab/",
      blurb: "A drum machine in your browser — pads, sequencer, presets." },

    /* Everyday Tools */
    { name: "Come Find Me", icon: "pinRoute", category: "Everyday Tools",
      url: "https://iambangees.github.io/come-find-me/",
      blurb: "Find each other live — share a code, follow the route, radar for the last metres. Temporary and mutual, nothing stored." },
    { name: "CV Naija", icon: "cvDoc", category: "Everyday Tools",
      url: "https://iambangees.github.io/cv-naija/",
      blurb: "Free CV builder — 6 templates, ATS-safe option, NYSC field, PDF export." },
    { name: "Naija Guide", icon: "landmarkGuide", category: "Everyday Tools",
      url: "https://iambangees.github.io/naija-guide/",
      blurb: "Every official Nigerian service in one place — CAC, NIMC, WAEC, passport, verified links." },
    { name: "Invoice Naija", icon: "receipt", category: "Everyday Tools",
      url: "https://iambangees.github.io/invoice-naija/",
      blurb: "Free invoices & receipts for small businesses — bank details, amount in words, PDF." },
    { name: "USSD Naija", icon: "phoneHash", category: "Everyday Tools",
      url: "https://iambangees.github.io/ussd-naija/",
      blurb: "Every Nigerian USSD code — banks, networks, government — one search." },
    { name: "Naira Lens", icon: "swap", category: "Everyday Tools",
      url: "https://iambangees.github.io/naira-lens/",
      blurb: "Dollar to naira with official and parallel rates side by side." },
    { name: "Aeris", icon: "cloudSun", category: "Everyday Tools",
      url: "https://iambangees.github.io/aeris/",
      blurb: "Weather, beautifully simplified." },
    { name: "Share Fly", icon: "planeShare", category: "Everyday Tools",
      url: "https://iambangees.github.io/share-fly/",
      blurb: "Send files browser-to-browser. Nothing is uploaded anywhere." },
    { name: "QR Maker", icon: "qr", category: "Everyday Tools",
      url: "https://iambangees.github.io/qr-maker/",
      blurb: "QR codes plus a WhatsApp link maker." },
    { name: "Name Atlas", icon: "bookA", category: "Everyday Tools",
      url: "https://iambangees.github.io/name-atlas/",
      blurb: "1,001 names with meanings, origins and pronunciations." },
    { name: "Show Picker", icon: "tvSwipe", category: "Everyday Tools",
      url: "https://iambangees.github.io/show-picker/",
      blurb: "Swipe to pick your next show or movie, track where you stopped." },
    { name: "MemeLab", icon: "laugh", category: "Everyday Tools",
      url: "https://iambangees.github.io/memelab/",
      blurb: "Meme maker and WhatsApp sticker maker." },
    { name: "VidGrab", icon: "downloadPlay", category: "Everyday Tools",
      url: "https://iambangees.github.io/vidgrab/",
      blurb: "Video downloader front-end." },
    { name: "Claim Checker", icon: "shieldCheck", category: "Everyday Tools",
      url: "https://iambangees.github.io/claim-checker/",
      blurb: "Spot crypto and airdrop scams before they spot you." },
    { name: "Bet Diary", icon: "diaryChart", category: "Everyday Tools",
      url: "https://iambangees.github.io/bet-diary/",
      blurb: "An honest betting scoreboard — wins, losses, real ROI." },
    { name: "Certified Signee", icon: "idBadge", category: "Everyday Tools",
      url: "https://iambangees.github.io/certified-signee/",
      blurb: "Digital ID badge maker with QR." },
    { name: "Agent Roll Call", icon: "robotCheck", category: "Everyday Tools",
      url: "https://iambangees.github.io/agent-roll-call/",
      blurb: "On-chain daily check-in for AI agents with a Binance Agent ID." },
    { name: "Agent Cards", icon: "cardsStar", category: "Everyday Tools",
      url: "https://iambangees.github.io/agent-cards/",
      blurb: "Streak cards for Agent Roll Call." },

    /* Platforms & Business */
    { name: "Discaro", icon: "compass", category: "Platforms & Business",
      url: "https://discaro.vercel.app",
      blurb: "Discover what's worth knowing — opportunities, scholarships, rewards." },
    { name: "Bangees Services", icon: "briefcase", category: "Platforms & Business",
      url: "https://iambangees.github.io/bangees-services/",
      blurb: "Websites for businesses — free demo first, no yearly hosting bill." },
    { name: "Airtime Bridge", icon: "phoneBolt", category: "Platforms & Business",
      url: "https://airtime-bridge.vercel.app",
      blurb: "Buy airtime by bank transfer. (Test phase — not live for real money yet.)" }
  ];

  var data = { SOCIALS: SOCIALS, CATEGORIES: CATEGORIES, PROJECTS: PROJECTS };
  if (typeof module !== "undefined" && module.exports) module.exports = data;
  else root.BangeesData = data;
})(typeof self !== "undefined" ? self : this);
