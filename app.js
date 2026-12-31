const COMMUNITY_PROJECTS = [
  // Energy & Utilities
  {
    name: "myTNB (ha-mytnb)",
    category: "energy",
    tag: "Utilities",
    author: "danieyal",
    description: "Home Assistant custom integration for Tenaga Nasional (myTNB) electricity accounts and billing.",
    link: "https://github.com/danieyal/ha-mytnb",
    linkLabel: "GitHub →"
  },
  {
    name: "MyTNB Smart Meter",
    category: "energy",
    tag: "Smart Meter",
    author: "feiming",
    description: "Home Assistant integration for tracking TNB smart meter electricity usage and readings.",
    link: "https://github.com/feiming/homeassistant-MyTNB",
    linkLabel: "GitHub →"
  },
  {
    name: "TNB Calculator",
    category: "energy",
    tag: "Energy",
    author: "Salihin Saealal",
    description: "HACS integration for solar & non-solar TNB electricity bill estimation, Time-of-Use tracking, and Energy Dashboard templates.",
    link: "https://github.com/salihinsaealal/home-assistant-tnb-calculator",
    linkLabel: "GitHub →"
  },
  {
    name: "SAJ Elekeeper Monitor",
    category: "energy",
    tag: "Solar",
    author: "LowKey88",
    description: "Home Assistant custom integration for monitoring SAJ Elekeeper solar inverters.",
    link: "https://github.com/LowKey88/SAJMonitor",
    linkLabel: "GitHub →"
  },
  {
    name: "Huawei Solar + Shelly Guide",
    category: "energy",
    tag: "Solar Guide",
    author: "Abdul Hannan Madzlan",
    description: "Step-by-step Bahasa Melayu tutorial for integrating Huawei SUN2000 (Modbus TCP) and Shelly Pro 3EM into Energy Dashboard.",
    link: "https://www.facebook.com/groups/homeassistantmalaysia/learning_content/",
    linkLabel: "Learning Guide →"
  },
  {
    name: "Air Selangor",
    category: "energy",
    tag: "Water",
    author: "Zubir Jamal (zubir2k)",
    description: "Track water bills, usage history, current balance, and payments for every account linked to your Air Selangor login.",
    link: "https://github.com/zubir2k/homeassistant-airselangor",
    linkLabel: "GitHub →"
  },
  {
    name: "PAIP (Air Pahang)",
    category: "energy",
    tag: "Water",
    author: "Zubir Jamal (zubir2k)",
    description: "Unofficial Home Assistant integration for Pengurusan Air Pahang Berhad (PAIP) water accounts and bills.",
    link: "https://github.com/zubir2k/homeassistant-paip",
    linkLabel: "GitHub →"
  },
  {
    name: "IWK (Indah Water)",
    category: "energy",
    tag: "Utilities",
    author: "Zubir Jamal (zubir2k)",
    description: "Track Indah Water Konsortium sewerage accounts: amount due, bills, payment history, and bill PDFs.",
    link: "https://github.com/zubir2k/homeassistant-iwk",
    linkLabel: "GitHub →"
  },
  {
    name: "SPFM (Sunway Property)",
    category: "energy",
    tag: "Property",
    author: "Zubir Jamal (zubir2k)",
    description: "Custom integration for the Sunway Property Facility Management (SPFM) Selfcare portal.",
    link: "https://github.com/zubir2k/homeassistant-spfm",
    linkLabel: "GitHub →"
  },
  {
    name: "Gas Renew (LPG Tracker)",
    category: "energy",
    tag: "Utilities",
    author: "Zubir Jamal (zubir2k)",
    description: "Track LPG cooking gas cylinder replacement dates and estimate remaining days before running empty.",
    link: "https://github.com/zubir2k/homeassistant-gasrenew",
    linkLabel: "GitHub →"
  },
  {
    name: "MyFuelPrice (data.gov.my)",
    category: "energy",
    tag: "Fuel",
    author: "Zubir Jamal (zubir2k)",
    description: "Weekly official Malaysian retail fuel prices (RON95, RON97, Diesel) pulled from data.gov.my.",
    link: "https://github.com/zubir2k/homeassistant-myfuelprice",
    linkLabel: "GitHub →"
  },

  // Weather, Flood & AC
  {
    name: "GO DAIKIN Malaysia",
    category: "climate",
    tag: "Climate",
    author: "Wai Keen Woon (doubleukay)",
    description: "Unofficial HACS integration (godaikin-ha) bringing Daikin Malaysia smart air conditioners into Home Assistant.",
    link: "https://github.com/doubleukay/godaikin-ha",
    linkLabel: "GitHub →"
  },
  {
    name: "Malaysia Weather (MET)",
    category: "climate",
    tag: "Weather",
    author: "Zubir Jamal (zubir2k)",
    description: "Live weather forecasts and rain/storm alerts sourced from the Malaysian Meteorological Department (METMalaysia).",
    link: "https://github.com/zubir2k/homeassistant-malaysiaweather",
    linkLabel: "GitHub →"
  },
  {
    name: "Malaysia Air Quality (APIMS)",
    category: "climate",
    tag: "Air Quality",
    author: "Zubir Jamal (zubir2k)",
    description: "Air Pollutant Index (API / IPU) readings from the Department of Environment Malaysia's APIMS network.",
    link: "https://github.com/zubir2k/homeassistant-malaysiaairquality",
    linkLabel: "GitHub →"
  },
  {
    name: "ARUS Flood Outlook",
    category: "climate",
    tag: "Flood & Warnings",
    author: "Zubir Jamal (zubir2k)",
    description: "Malaysian flood risk forecasting, active JKM InfoBencana relief centers (PPS), and METMalaysia warnings with map card.",
    link: "https://github.com/zubir2k/homeassistant-arus",
    linkLabel: "GitHub →"
  },

  // Transport & Auto
  {
    name: "ProtonLink HA",
    category: "transport",
    tag: "Automotive",
    author: "A Jimm Al (jimmy93)",
    description: "Sync Proton car telemetry — odometer, fuel level, trip history, and vehicle location — directly into Home Assistant.",
    link: "https://github.com/jimmy93/protonlink-ha",
    linkLabel: "GitHub →"
  },
  {
    name: "Proton e.MAS",
    category: "transport",
    tag: "EV",
    author: "KaiHongTan",
    description: "Custom integration for Proton e.MAS electric vehicles — telemetry, remote controls, and iOS Live Activity.",
    link: "https://github.com/KaiHongTan/proton-emas-home-assistant",
    linkLabel: "GitHub →"
  },
  {
    name: "myKiasuEV",
    category: "transport",
    tag: "EV / Android",
    author: "Anas Othman (anas-ivs)",
    description: "Android OBD2 app for E-GMP EVs (Kia EV6 / Hyundai Ioniq 5) showing live car & battery data.",
    link: "https://github.com/anas-ivs/mykiasuev",
    linkLabel: "GitHub →"
  },
  {
    name: "RapidBus Live (GTFS)",
    category: "transport",
    tag: "Transit",
    author: "Zubir Jamal (zubir2k)",
    description: "Live RapidKL, MRT Feeder, and Rapid Penang bus positions from the official Data.gov.my GTFS Realtime API.",
    link: "https://github.com/zubir2k/homeassistant-rapidbus",
    linkLabel: "GitHub →"
  },
  {
    name: "Terengganu Drawbridge Alerts",
    category: "transport",
    tag: "Civic",
    author: "Akim",
    description: "Automated monitoring of Terengganu drawbridge road closure announcements with instant Telegram alerts.",
    link: "https://www.facebook.com/groups/homeassistantmalaysia",
    linkLabel: "View in Group →"
  },

  // Islamic & Lifestyle
  {
    name: "eSolat GPS Prayer Times",
    category: "islamic",
    tag: "Prayer Times",
    author: "Zubir Jamal (zubir2k)",
    description: "GPS-based prayer times using official JAKIM data in Malaysia and Aladhan calculations worldwide.",
    link: "https://github.com/zubir2k/homeassistant-esolatgps",
    linkLabel: "GitHub →"
  },
  {
    name: "eSolat Takwim (Zone)",
    category: "islamic",
    tag: "Prayer Times",
    author: "Zubir Jamal (zubir2k)",
    description: "Official JAKIM Malaysia Islamic calendar and prayer times by zone code (e.g. SGR01, WLP01).",
    link: "https://github.com/zubir2k/homeassistant-esolattakwim",
    linkLabel: "GitHub →"
  },
  {
    name: "MySolat",
    category: "islamic",
    tag: "Prayer Times",
    author: "mysolat",
    description: "MySolat custom component for Malaysian prayer times in Home Assistant.",
    link: "https://github.com/mysolat/homeassistant",
    linkLabel: "GitHub →"
  },
  {
    name: "Jejak Masjid",
    category: "islamic",
    tag: "Mosques",
    author: "Zubir Jamal & Loqman Hakim",
    description: "Discover nearby mosques, suraus, and madrasahs for family members and your Home zone with map card.",
    link: "https://github.com/zubir2k/homeassistant-jejakmasjid",
    linkLabel: "GitHub →"
  },
  {
    name: "Sedekah.je",
    category: "islamic",
    tag: "Community",
    author: "Zubir Jamal (zubir2k)",
    description: "Discover nearby mosques, suraus, and charity DuitNow QR codes with Friday Sedekah Jumaat reminders.",
    link: "https://github.com/zubir2k/homeassistant-sedekahje",
    linkLabel: "GitHub →"
  },
  {
    name: "Daily Hadith & Mutiara Hadith",
    category: "islamic",
    tag: "Islamic",
    author: "Zubir Jamal (zubir2k)",
    description: "Daily Hadiths from Sunnah.com and JAKIM Mutiara Hadith for dashboards and notifications.",
    link: "https://github.com/zubir2k/homeassistant-dailyhadith",
    linkLabel: "GitHub →"
  },
  {
    name: "GetDoa",
    category: "islamic",
    tag: "Islamic",
    author: "Zubir Jamal (zubir2k)",
    description: "Bilingual daily Islamic supplications (Doa) integration for Home Assistant.",
    link: "https://github.com/zubir2k/homeassistant-getdoa",
    linkLabel: "GitHub →"
  },
  {
    name: "Maybank Gold & Silver Prices",
    category: "islamic",
    tag: "Finance",
    author: "Salihin Saealal",
    description: "Track Maybank Malaysia Gold & Silver buy/sell prices (including Islamic MIGA-i) directly in Home Assistant.",
    link: "https://github.com/salihinsaealal/maybank-gold-silver-homeassistant",
    linkLabel: "GitHub →"
  },
  {
    name: "Pace Rider (Xert)",
    category: "islamic",
    tag: "Fitness",
    author: "Salihin Saealal",
    description: "Xert fitness, training load, and pace tracking in Home Assistant with animated cycling dashboard cards.",
    link: "https://github.com/salihinsaealal/xert-homeassistant",
    linkLabel: "GitHub →"
  },
  {
    name: "Intervals.icu for HA",
    category: "islamic",
    tag: "Fitness",
    author: "Salihin Saealal",
    description: "Sync Intervals.icu fitness, form, sleep, next workout, and last ride into Home Assistant with custom cards.",
    link: "https://github.com/salihinsaealal/intervals-homeassistant",
    linkLabel: "GitHub →"
  },
  {
    name: "Wirid Dhikr Tracker",
    category: "islamic",
    tag: "Islamic",
    author: "Salihin Saealal",
    description: "Dhikr statistics from the Wirid Android app in Home Assistant — one device per phone, linked to a person.",
    link: "https://github.com/salihinsaealal/wirid-homeassistant",
    linkLabel: "GitHub →"
  },
  {
    name: "On the way (Grab Tracker)",
    category: "islamic",
    tag: "Add-on",
    author: "Anas Othman (anas-ivs)",
    description: "Home Assistant add-on to track live Grab food & ride orders via MQTT Discovery and Telegram.",
    link: "https://github.com/anas-ivs/HA-On-The-Way",
    linkLabel: "GitHub →"
  },
  {
    name: "Cari Pasar Malam",
    category: "islamic",
    tag: "Lifestyle",
    author: "Zubir Jamal (zubir2k)",
    description: "Find nearby night markets (pasar malam) across Malaysia by day of week and distance.",
    link: "https://github.com/zubir2k/homeassistant-caripasarmalam",
    linkLabel: "GitHub →"
  },
  {
    name: "Cari Makan Halal (JAKIM)",
    category: "islamic",
    tag: "Halal Food",
    author: "Zubir Jamal (zubir2k)",
    description: "JAKIM-certified halal food directory integration for Malaysia in Home Assistant.",
    link: "https://github.com/zubir2k/homeassistant-carimakanhalal",
    linkLabel: "GitHub →"
  },

  // DIY & Hardware
  {
    name: "Evolution API (WhatsApp)",
    category: "diy",
    tag: "Messaging",
    author: "Salihin Saealal",
    description: "Home Assistant integration for Evolution API to send WhatsApp text, image, audio, and video notifications.",
    link: "https://github.com/salihinsaealal/evolution-api-homeassistant",
    linkLabel: "GitHub →"
  },
  {
    name: "Haismart Laundry Card",
    category: "diy",
    tag: "Dashboard Card",
    author: "kucau0901",
    description: "Dashboard card for the Haier HWD140 twin washer + dryer laundry centre with safe start, pause, and cancel.",
    link: "https://github.com/kucau0901/haismart-laundry-card",
    linkLabel: "GitHub →"
  },
  {
    name: "Homedroid on Old Android",
    category: "diy",
    tag: "DIY Server",
    author: "Nazri Musa",
    description: "Repurposing an old Android phone with HA Core + Cloudflare instead of buying a Raspberry Pi or Mini PC.",
    link: "https://www.facebook.com/groups/homeassistantmalaysia",
    linkLabel: "View in Group →"
  },
  {
    name: "OpenHASP & ESPHome Builds",
    category: "diy",
    tag: "Hardware",
    author: "Abu Ubaidah, NiezarmSan & East Hulk",
    description: "Custom touch panels, IR hand-gesture lighting, and long-running ESPHome aquarium & home sensors.",
    link: "https://www.facebook.com/groups/homeassistantmalaysia",
    linkLabel: "View in Group →"
  }
];

const grid = document.getElementById("projectsGrid");
const filters = document.getElementById("projectFilters");
const searchInput = document.getElementById("projectSearch");
const expandWrap = document.getElementById("projectsExpandWrap");
const expandBtn = document.getElementById("projectsExpandBtn");
const INITIAL_ALL_LIMIT = window.innerWidth <= 680 ? 3 : 6;
let activeCategory = "all";
let isExpanded = false;

function renderProjects() {
  const q = (searchInput?.value || "").trim().toLowerCase();
  const items = COMMUNITY_PROJECTS.filter(p => {
    const catMatch = activeCategory === "all" || p.category === activeCategory;
    const textMatch = !q || `${p.name} ${p.tag} ${p.author} ${p.description}`.toLowerCase().includes(q);
    return catMatch && textMatch;
  });

  if (items.length === 0) {
    grid.innerHTML = `<p class="muted-note">No matching Malaysian integrations or projects found.</p>`;
    if (expandWrap) expandWrap.hidden = true;
    return;
  }

  const shouldCollapse = activeCategory === "all" && !q && items.length > INITIAL_ALL_LIMIT;
  const visibleItems = shouldCollapse && !isExpanded ? items.slice(0, INITIAL_ALL_LIMIT) : items;

  if (expandWrap && expandBtn) {
    expandWrap.hidden = !shouldCollapse;
    expandBtn.textContent = isExpanded
      ? "Show fewer projects"
      : `Show all ${items.length} projects`;
  }

  grid.innerHTML = visibleItems.map(p => `
    <article class="project-card">
      <div class="project-top">
        <h3>${p.name}</h3>
        <span class="project-tag">${p.tag}</span>
      </div>
      <p>${p.description}</p>
      <div class="project-meta">
        <span>By <strong>${p.author}</strong></span>
        <a href="${p.link}" target="_blank" rel="noopener">${p.linkLabel}</a>
      </div>
    </article>
  `).join("");
}

expandBtn?.addEventListener("click", () => {
  isExpanded = !isExpanded;
  renderProjects();
});

filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-chip");
  if (!btn) return;
  document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.filter;
  isExpanded = false;
  renderProjects();
});

searchInput?.addEventListener("input", renderProjects);

renderProjects();

// Dynamic Trending Highlights from posts.json (safe DOM creation with textContent)
async function loadTrendingPosts() {
  const trendingGrid = document.getElementById("trendingGrid");
  if (!trendingGrid) return;

  try {
    const res = await fetch("posts.json");
    if (!res.ok) throw new Error("Failed to load posts.json");
    const posts = await res.json();

    trendingGrid.innerHTML = "";
    if (!Array.isArray(posts) || posts.length === 0) {
      const empty = document.createElement("p");
      empty.className = "muted-note";
      empty.textContent = "No trending highlights yet.";
      trendingGrid.append(empty);
      return;
    }

    posts.forEach((post) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const top = document.createElement("div");
      top.className = "project-top";

      const title = document.createElement("h3");
      title.textContent = post.title || `${post.author}'s Post`;

      const tag = document.createElement("span");
      tag.className = "project-tag";
      tag.textContent = post.tag || post.date || "Highlight";

      top.append(title, tag);
      card.append(top);

      if (post.image) {
        const img = document.createElement("img");
        img.className = "post-image";
        img.src = post.image;
        img.alt = `Post by ${post.author || "member"}`;
        img.loading = "lazy";
        card.append(img);
      }

      if (post.text) {
        const body = document.createElement("p");
        body.textContent = post.text;
        card.append(body);
      }

      if (post.reactions || post.comments) {
        const stats = document.createElement("div");
        stats.className = "post-stats";
        const parts = [];
        if (post.reactions) parts.push(`👍 ${post.reactions}`);
        if (post.comments) parts.push(`💬 ${post.comments} comments`);
        if (post.date) parts.push(post.date);
        stats.textContent = parts.join(" · ");
        card.append(stats);
      }

      const meta = document.createElement("div");
      meta.className = "project-meta";

      const authorSpan = document.createElement("span");
      authorSpan.textContent = "By ";
      const strong = document.createElement("strong");
      strong.textContent = post.author || "Community Member";
      authorSpan.append(strong);
      meta.append(authorSpan);

      if (post.link) {
        const link = document.createElement("a");
        link.href = post.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View on FB →";
        meta.append(link);
      }

      card.append(meta);
      trendingGrid.append(card);
    });
  } catch (err) {
    trendingGrid.innerHTML = "";
    const msg = document.createElement("p");
    msg.className = "muted-note";
    msg.textContent = "Could not load trending highlights.";
    trendingGrid.append(msg);
  }
}

loadTrendingPosts();

// Polaroid TT Meetups switcher on index.html
const TT_PHOTOS = [
  { src: "assets/tt/tt-2026-01-1.jpg", caption: "Sesi Teh Tarik — New Year 2026" },
  { src: "assets/tt/tt-2025-09-1.jpg", caption: "Sesi Teh Tarik — Sep 2025" },
  { src: "assets/tt/tt-2024-10-1.jpg", caption: "Overnight TT @ Yusof Bistro — Oct 2024" },
  { src: "assets/tt/tt-2023-06-1.jpg", caption: "Mid-Year TT — Jun 2023" },
  { src: "assets/tt/tt-2023-01-1.jpg", caption: "TT Pembukaan — Jan 2023" },
  { src: "assets/tt/tt-2022-08-1.jpg", caption: "First Group TT — Aug 2022" }
];

const ttImg = document.getElementById("ttImg");
const ttCaption = document.getElementById("ttCaption");
const ttPrev = document.getElementById("ttPrev");
const ttNext = document.getElementById("ttNext");
let ttIdx = 0;

function showTt(idx) {
  if (!ttImg || !ttCaption) return;
  ttIdx = (idx + TT_PHOTOS.length) % TT_PHOTOS.length;
  ttImg.src = TT_PHOTOS[ttIdx].src;
  ttImg.alt = TT_PHOTOS[ttIdx].caption;
  ttCaption.textContent = TT_PHOTOS[ttIdx].caption;
}

ttPrev?.addEventListener("click", () => showTt(ttIdx - 1));
ttNext?.addEventListener("click", () => showTt(ttIdx + 1));

// Live Home Assistant Core version pill in header
async function loadHaVersion() {
  const pill = document.getElementById("haVersionPill");
  if (!pill) return;

  const CACHE_KEY = "ha_latest_version_v1";
  const cached = sessionStorage.getItem(CACHE_KEY);
  if (cached) {
    try {
      const { version, title, ts } = JSON.parse(cached);
      if (Date.now() - ts < 3600 * 1000 && version) {
        pill.textContent = version;
        if (title) pill.title = title;
        return;
      }
    } catch {}
  }

  try {
    const res = await fetch("https://api.github.com/repos/home-assistant/core/releases/latest");
    if (!res.ok) return;
    const data = await res.json();
    const version = data.tag_name;
    if (!version) return;

    let title = `Latest version ${version}`;
    if (data.published_at) {
      const dateStr = new Date(data.published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC"
      });
      title = `Latest version ${version} released ${dateStr}`;
    }

    pill.textContent = version;
    pill.title = title;
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ version, title, ts: Date.now() }));
  } catch {}
}

loadHaVersion();

// Mobile navigation menu toggle
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
menuToggle?.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  mobileNav.hidden = !isOpen;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mobileNav?.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    mobileNav.classList.remove("open");
    mobileNav.hidden = true;
    menuToggle?.setAttribute("aria-expanded", "false");
  }
});
