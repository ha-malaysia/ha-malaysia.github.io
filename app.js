const PROJECTS_FEED_URL =
  "https://raw.githubusercontent.com/ha-malaysia/community-projects/main/projects.json";
const PROJECTS_CACHE_KEY = "ha_my_projects_v1";
const PROJECTS_CACHE_TTL_MS = 2 * 60 * 1000;

function safeHttpsUrl(rawUrl) {
  if (typeof rawUrl !== "string") return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === "https:") return parsed.href;
  } catch {}
  return null;
}

// Malaysian Community Projects Directory (powers both index.html and projects.html)
const projectsGrid = document.getElementById("projectsGrid");
const projectFilters = document.getElementById("projectFilters");
const projectSort = document.getElementById("projectSort");
const projectSearch = document.getElementById("projectSearch");
const projectsAllLink = document.getElementById("projectsAllLink");
const projectsCountLabel = document.getElementById("projectsCountLabel");
const projectsPagination = document.getElementById("projectsPagination");

const isFeaturedMode = projectsGrid?.dataset.mode === "featured";
const FEATURED_LIMIT = window.innerWidth <= 680 ? 3 : 6;
const PROJECTS_PER_PAGE = 9;

let allProjects = [];
let activeCategory = "all";
let activeSort = "recent";
let currentPage = 1;

function sortProjects(items, sortMode) {
  const list = [...items];
  if (sortMode === "recent") {
    list.sort((a, b) => {
      const dateCmp = String(b.added_at || "").localeCompare(String(a.added_at || ""));
      if (dateCmp !== 0) return dateCmp;
      const pushCmp = String(b.last_pushed || "").localeCompare(String(a.last_pushed || ""));
      if (pushCmp !== 0) return pushCmp;
      return (b.stars ?? -1) - (a.stars ?? -1);
    });
    return list;
  }
  if (sortMode === "alpha") {
    list.sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), undefined, { sensitivity: "base" }));
    return list;
  }
  // Default: Most Stars
  list.sort((a, b) => {
    const starDiff = (b.stars ?? -1) - (a.stars ?? -1);
    if (starDiff !== 0) return starDiff;
    const dateCmp = String(b.added_at || "").localeCompare(String(a.added_at || ""));
    if (dateCmp !== 0) return dateCmp;
    return String(a.name || "").localeCompare(String(b.name || ""), undefined, { sensitivity: "base" });
  });
  return list;
}

function buildProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const top = document.createElement("div");
  top.className = "project-top";

  const title = document.createElement("h3");
  title.textContent = project.name || "Untitled Project";

  const tag = document.createElement("span");
  tag.className = "project-tag";
  tag.textContent = project.tag || "Community";

  top.append(title, tag);
  card.append(top);

  const desc = document.createElement("p");
  desc.textContent = project.description || "";
  card.append(desc);

  const meta = document.createElement("div");
  meta.className = "project-meta";

  const authorSpan = document.createElement("span");
  authorSpan.textContent = "By ";
  const authorStrong = document.createElement("strong");
  authorStrong.textContent = project.author || "Community Member";
  authorSpan.append(authorStrong);
  meta.append(authorSpan);

  const metaRight = document.createElement("div");
  metaRight.className = "project-meta-right";

  if (typeof project.stars === "number") {
    const starPill = document.createElement("span");
    starPill.className = "star-pill";
    starPill.title = `${project.stars} GitHub stars`;
    starPill.textContent = `★ ${project.stars}`;
    metaRight.append(starPill);
  }

  const safeHref = safeHttpsUrl(project.link);
  if (safeHref) {
    const link = document.createElement("a");
    link.href = safeHref;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = project.linkLabel || "View →";
    metaRight.append(link);
  }

  meta.append(metaRight);
  card.append(meta);
  return card;
}

function renderProjects() {
  if (!projectsGrid) return;

  const q = (projectSearch?.value || "").trim().toLowerCase();
  const filtered = allProjects.filter((p) => {
    const catMatch = activeCategory === "all" || p.category === activeCategory;
    const textMatch =
      !q ||
      `${p.name || ""} ${p.tag || ""} ${p.author || ""} ${p.description || ""}`
        .toLowerCase()
        .includes(q);
    return catMatch && textMatch;
  });

  const sorted = sortProjects(filtered, activeSort);

  if (projectsAllLink) {
    const total = allProjects.length;
    projectsAllLink.textContent =
      total > 0 ? `Show all ${total} projects →` : "Show all projects →";
  }

  if (projectsCountLabel && !isFeaturedMode) {
    const total = allProjects.length;
    const showing = sorted.length;
    const isMs = document.documentElement.lang === "ms";
    if (total > 0) {
      if (isMs) {
        projectsCountLabel.textContent =
          showing === total
            ? `${total} integrasi sumber terbuka, utiliti, kad, dan panduan yang dibina oleh rakyat Malaysia untuk rumah di Malaysia.`
            : `Memaparkan ${showing} daripada ${total} projek Home Assistant Malaysia.`;
      } else {
        projectsCountLabel.textContent =
          showing === total
            ? `${total} open-source integrations, utilities, cards, and guides built by Malaysians for Malaysian homes.`
            : `Showing ${showing} of ${total} Malaysian Home Assistant projects.`;
      }
    }
  }

  projectsGrid.innerHTML = "";
  if (sorted.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted-note";
    empty.textContent = "No matching Malaysian integrations or projects found.";
    projectsGrid.append(empty);
    if (projectsPagination) projectsPagination.hidden = true;
    return;
  }

  let visibleItems;
  if (isFeaturedMode) {
    visibleItems = sorted.slice(0, FEATURED_LIMIT);
  } else {
    const totalPages = Math.max(1, Math.ceil(sorted.length / PROJECTS_PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;
    const startIdx = (currentPage - 1) * PROJECTS_PER_PAGE;
    visibleItems = sorted.slice(startIdx, startIdx + PROJECTS_PER_PAGE);
    renderPagination(sorted.length, totalPages, startIdx);
  }

  const fragment = document.createDocumentFragment();
  visibleItems.forEach((project) => {
    fragment.append(buildProjectCard(project));
  });
  projectsGrid.append(fragment);
}

function renderPagination(totalItems, totalPages, startIdx) {
  if (!projectsPagination) return;
  if (totalPages <= 1) {
    projectsPagination.hidden = true;
    projectsPagination.innerHTML = "";
    return;
  }

  projectsPagination.hidden = false;
  projectsPagination.innerHTML = "";

  const endIdx = Math.min(startIdx + PROJECTS_PER_PAGE, totalItems);
  const info = document.createElement("span");
  info.className = "page-info";
  info.textContent = `Showing ${startIdx + 1}–${endIdx} of ${totalItems} projects`;

  const btns = document.createElement("div");
  btns.className = "page-buttons";

  const goToPage = (page) => {
    currentPage = page;
    renderProjects();
    projectsGrid.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const prev = document.createElement("button");
  prev.type = "button";
  prev.className = "page-btn";
  prev.textContent = "← Prev";
  prev.disabled = currentPage <= 1;
  prev.addEventListener("click", () => goToPage(currentPage - 1));
  btns.append(prev);

  for (let p = 1; p <= totalPages; p++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = p === currentPage ? "page-btn active" : "page-btn";
    btn.textContent = String(p);
    if (p === currentPage) btn.setAttribute("aria-current", "page");
    btn.addEventListener("click", () => goToPage(p));
    btns.append(btn);
  }

  const next = document.createElement("button");
  next.type = "button";
  next.className = "page-btn";
  next.textContent = "Next →";
  next.disabled = currentPage >= totalPages;
  next.addEventListener("click", () => goToPage(currentPage + 1));
  btns.append(next);

  projectsPagination.append(info, btns);
}

async function loadProjectsDirectory() {
  if (!projectsGrid) return;

  const cachedRaw = sessionStorage.getItem(PROJECTS_CACHE_KEY);
  if (cachedRaw) {
    try {
      const cached = JSON.parse(cachedRaw);
      if (Date.now() - cached.ts < PROJECTS_CACHE_TTL_MS && Array.isArray(cached.projects)) {
        allProjects = cached.projects;
        renderProjects();
        return;
      }
    } catch {}
  }

  try {
    const res = await fetch(PROJECTS_FEED_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    if (payload?.ha_release?.version) {
      updateHaVersionPill(payload.ha_release);
    }
    const list = Array.isArray(payload) ? payload : payload?.projects;
    if (!Array.isArray(list)) throw new Error("Unexpected projects.json format");

    allProjects = list;
    try {
      sessionStorage.setItem(
        PROJECTS_CACHE_KEY,
        JSON.stringify({ ts: Date.now(), projects: list })
      );
    } catch {}
    renderProjects();
  } catch (err) {
    projectsGrid.innerHTML = "";
    const msg = document.createElement("p");
    msg.className = "muted-note";
    msg.textContent =
      "Could not load the Malaysian projects directory right now. Please refresh or browse ha-malaysia/community-projects on GitHub.";
    projectsGrid.append(msg);
  }
}

projectFilters?.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-chip");
  if (!btn) return;
  projectFilters.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.filter || "all";
  currentPage = 1;
  renderProjects();
});

projectSort?.addEventListener("click", (e) => {
  const btn = e.target.closest(".sort-chip");
  if (!btn) return;
  projectSort.querySelectorAll(".sort-chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  activeSort = btn.dataset.sort || "recent";
  currentPage = 1;
  renderProjects();
});

projectSearch?.addEventListener("input", () => {
  currentPage = 1;
  renderProjects();
});

loadProjectsDirectory();

// Interactive Badge Embed Widget on projects.html
function initBadgeCustomizer() {
  const codeOut = document.getElementById("badgeCodeOutput");
  const previewImg = document.getElementById("badgePreviewImg");
  const previewStage = document.getElementById("badgePreviewStage");
  const previewHint = document.getElementById("badgePreviewHint");
  const copyBtn = document.getElementById("badgeCopyBtn");
  const styleGroup = document.getElementById("badgeStyleGroup");
  const themeGroup = document.getElementById("badgeThemeGroup");

  if (!codeOut || !previewImg || !previewStage) return;

  const ASSETS = {
    pill: {
      light: "https://home-assistant.my/badge/featured-light.svg",
      dark: "https://home-assistant.my/badge/featured-dark.svg",
      localLight: "badge/featured-light.svg",
      localDark: "badge/featured-dark.svg",
      alt: "Featured on Home Assistant Malaysia",
      width: "236",
    },
    wordmark: {
      light: "https://home-assistant.my/badge/ha-malaysia.png",
      dark: "https://home-assistant.my/badge/ha-malaysia-dark.png",
      localLight: "badge/ha-malaysia.png",
      localDark: "badge/ha-malaysia-dark.png",
      alt: "Home Assistant Malaysia",
      width: "220",
    },
  };

  function getSelected(name, fallback) {
    const checked = document.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : fallback;
  }

  function buildSnippet(style, theme) {
    const asset = ASSETS[style] || ASSETS.pill;
    const href = "https://home-assistant.my/projects.html";
    if (theme === "light") {
      return [
        `<a href="${href}">`,
        `  <img`,
        `    alt="${asset.alt}"`,
        `    src="${asset.light}"`,
        `    width="${asset.width}">`,
        `</a>`,
      ].join("\n");
    }
    if (theme === "dark") {
      return [
        `<a href="${href}">`,
        `  <img`,
        `    alt="${asset.alt}"`,
        `    src="${asset.dark}"`,
        `    width="${asset.width}">`,
        `</a>`,
      ].join("\n");
    }
    return [
      `<a href="${href}">`,
      `  <picture>`,
      `    <source media="(prefers-color-scheme: dark)"`,
      `      srcset="${asset.dark}">`,
      `    <source media="(prefers-color-scheme: light)"`,
      `      srcset="${asset.light}">`,
      `    <img alt="${asset.alt}"`,
      `      src="${asset.light}" width="${asset.width}">`,
      `  </picture>`,
      `</a>`,
    ].join("\n");
  }

  function updateBadgeWidget() {
    const style = getSelected("badgeStyle", "pill");
    const theme = getSelected("badgeTheme", "auto");
    const asset = ASSETS[style] || ASSETS.pill;

    const isDark = theme === "dark";
    previewStage.classList.toggle("is-dark", isDark);
    previewStage.classList.toggle("is-light", !isDark);

    previewImg.src = isDark ? asset.localDark : asset.localLight;
    previewImg.alt = asset.alt;
    previewImg.style.width = `${asset.width}px`;

    if (previewHint) {
      if (theme === "auto") {
        previewHint.textContent = "Adapts automatically to GitHub Light & Dark mode.";
      } else if (theme === "dark") {
        previewHint.textContent = "Dark badge preview on a dark surface.";
      } else {
        previewHint.textContent = "Light badge preview on a light surface.";
      }
    }

    codeOut.textContent = buildSnippet(style, theme);
  }

  styleGroup?.addEventListener("change", updateBadgeWidget);
  themeGroup?.addEventListener("change", updateBadgeWidget);

  copyBtn?.addEventListener("click", async () => {
    const snippet = codeOut.textContent || "";
    try {
      await navigator.clipboard.writeText(snippet);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = snippet;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const prev = copyBtn.textContent;
    copyBtn.textContent = "✓ Copied!";
    setTimeout(() => {
      copyBtn.textContent = prev;
    }, 1800);
  });

  updateBadgeWidget();
}

initBadgeCustomizer();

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

      const safeLink = safeHttpsUrl(post.link);
      if (safeLink) {
        const link = document.createElement("a");
        link.href = safeLink;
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
  { src: "assets/tt/tt-2022-08-1.jpg", caption: "First Group TT — Aug 2022" },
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

// Live Home Assistant Core version pill in header (cached in community-projects/projects.json)
function updateHaVersionPill(haRelease) {
  const pill = document.getElementById("haVersionPill");
  if (!pill || !haRelease?.version) return;

  const version = haRelease.version;
  let title = `Latest version ${version}`;
  if (haRelease.published_at) {
    const dateStr = new Date(`${haRelease.published_at}T00:00:00Z`).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
    title = `Latest version ${version} released ${dateStr}`;
  }

  pill.textContent = version;
  pill.title = title;
  try {
    sessionStorage.setItem("ha_latest_version_v1", JSON.stringify({ version, title, ts: Date.now() }));
  } catch {}
}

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
    const res = await fetch(PROJECTS_FEED_URL);
    if (!res.ok) return;
    const payload = await res.json();
    if (payload?.ha_release?.version) {
      updateHaVersionPill(payload.ha_release);
    }
  } catch {}
}

loadHaVersion();

// EN / BM language toggle
const I18N = {
  en: {
    "nav.community": "Community",
    "nav.meetups": "TT Meetups",
    "nav.highlights": "Highlights",
    "nav.projects": "MY Projects",
    "nav.rules": "Rules & Contact",
    "btn.telegram": "Telegram",
    "btn.join_fb": "Join FB Group",
    "hero.title": "The Home Assistant Community Malaysia",
    "hero.lead": "From first-time smart switches and solar monitoring to late-night Teh Tarik sessions — jom kongsi setup, troubleshoot bersama, and build a local smart home that truly works for you.",
    "hero.btn_fb": "Join Facebook Group",
    "hero.btn_guides": "Learning Guides",
    "hero.btn_tg": "Join Telegram",
    "community.title": "Inside Our Community",
    "community.subtitle": "Whether you're renovating a new house, monitoring TNB solar bills, or tinkering with ESPHome — you're in the right place.",
    "community.c1_title": "Bilingual & Friendly",
    "community.c1_body": "Discussions flow naturally in English and Bahasa Melayu. Beginners and veterans alike help troubleshoot wiring, YAML, and device choices.",
    "community.c2_title": "Community Learning Guides",
    "community.c2_body": "Step-by-step tutorials contributed by members — covering Huawei Solar, Shelly Energy Dashboard, remote access, and local setups.",
    "community.c3_title": "Built for Local Needs",
    "community.c3_body": "Members actively build and share open-source tools for Malaysian homes: TNB tariffs, Daikin MY, Proton cars, JAKIM prayer times, and more.",
    "meetups.title": "Teh Tarik (TT) Meetups",
    "meetups.desc": "Casual late-night mamak sessions where members share setups, debug YAML, and talk smart homes face-to-face.",
    "meetups.btn_gallery": "View All TT Gallery →",
    "meetups.btn_join": "Join Next TT (Telegram)",
    "highlights.title": "Highlights from the Group",
    "highlights.desc": "Popular posts, tutorials, and showcases from our private Facebook group. Sign in to Facebook to join the full thread.",
    "highlights.btn_feed": "Open Live Feed →",
    "projects.title": "Community-Built Malaysian Integrations & Projects",
    "projects.desc": "Open-source integrations, utilities, and guides built by Malaysians for Malaysian homes.",
    "projects.btn_submit": "+ Submit Project",
    "page.back_home": "← Back to Home",
    "projects_page.title": "Malaysian Integrations & Projects",
    "badge.title": "Add a badge to your repository",
    "badge.lead": "Listed in our directory? Add a badge to your GitHub <code>README.md</code> or website so visitors can discover your project on Home Assistant Malaysia.",
    "badge.style_label": "Badge style",
    "badge.theme_label": "Theme",
    "badge.copy_title": "Copy this code",
    "badge.copy_btn": "Copy code",
    "badge.submit_btn": "Not listed yet? Submit project →",
    "gallery_page.title": "Teh Tarik (TT) Meetups Gallery",
    "gallery_page.desc": "Memories from our late-night mamak sessions across Malaysia.",
    "gallery_page.btn_join": "Join Next TT (Telegram) →",
    "gallery_page.consent": "All meetup photos are shared with member consent. Need a photo blurred or removed? Contact our moderators via <a href=\"https://t.me/HAssMalaysia\" target=\"_blank\" rel=\"noopener\">Telegram (@HAssMalaysia)</a> or the <a href=\"https://www.facebook.com/groups/homeassistantmalaysia\" target=\"_blank\" rel=\"noopener\">Facebook Group</a>.",
    "banner.title": "Have a question or a smart home build to share?",
    "banner.desc": "Start with the community's curated Learning Content or ask directly in the Facebook Group & Telegram.",
    "banner.btn_guides": "Browse Learning Guides",
    "banner.btn_fb": "Open FB Group",
    "rules.title": "📜 Community Rules",
    "rules.r1": "<strong>No promotions or spam</strong> — Give more to this group than you take. Self-promotion and irrelevant links aren't allowed.",
    "rules.r2": "<strong>Be kind and courteous</strong> — Create a welcoming environment; healthy debates are natural, kindness is required.",
    "rules.r3": "<strong>No hate speech or bullying</strong> — Everyone should feel safe; degrading comments are not tolerated.",
    "rules.r4": "<strong>Respect everyone's privacy</strong> — Personal discussions in the group stay in the group.",
    "rules.note": "Only open-source projects, community meetups, and admin-selected highlights are featured on this hub.",
    "mods.title": "📬 Reach Out to Our Moderators",
    "mods.body": "Need help with a post, want to report spam, or have a Malaysian integration/guide you'd like featured on this hub?",
    "mods.btn_fb": "Message via Facebook Group",
    "mods.btn_tg": "Chat on Telegram (@HAssMalaysia)",
  },
  ms: {
    "nav.community": "Komuniti",
    "nav.meetups": "Sesi TT",
    "nav.highlights": "Sorotan",
    "nav.projects": "Projek MY",
    "nav.rules": "Peraturan & Hubungi",
    "btn.telegram": "Telegram",
    "btn.join_fb": "Sertai Grup FB",
    "hero.title": "Komuniti Home Assistant Malaysia",
    "hero.lead": "Dari suis pintar pertama dan pemantauan solar hingga sesi Teh Tarik lewat malam — jom kongsi setup, selesaikan masalah bersama, dan bina rumah pintar tempatan mengikut cara anda.",
    "hero.btn_fb": "Sertai Grup Facebook",
    "hero.btn_guides": "Panduan Belajar",
    "hero.btn_tg": "Sertai Telegram",
    "community.title": "Apa Ada dalam Komuniti Kami",
    "community.subtitle": "Sama ada anda tengah ubah suai rumah baharu, pantau bil solar TNB, atau bereksperimen dengan ESPHome — anda di tempat yang betul.",
    "community.c1_title": "Dwibahasa & Mesra",
    "community.c1_body": "Perbincangan berlangsung santai dalam Bahasa Melayu dan Inggeris. Ahli baharu dan otai sama-sama membantu bab pendawaian, YAML, dan pilihan peranti.",
    "community.c2_title": "Panduan Belajar Komuniti",
    "community.c2_body": "Tutorial langkah demi langkah sumbangan ahli — meliputi Huawei Solar, Shelly Energy Dashboard, akses jarak jauh, dan setup tempatan.",
    "community.c3_title": "Dibina untuk Keperluan Tempatan",
    "community.c3_body": "Ahli aktif membina dan berkongsi projek sumber terbuka untuk rumah di Malaysia: tarif TNB, Daikin MY, kereta Proton, waktu solat JAKIM, dan banyak lagi.",
    "meetups.title": "Sesi Teh Tarik (TT)",
    "meetups.desc": "Sesi santai lewat malam di kedai mamak untuk berkongsi setup, selesaikan YAML, dan bersembang tentang rumah pintar secara bersemuka.",
    "meetups.btn_gallery": "Lihat Semua Galeri TT →",
    "meetups.btn_join": "Sertai TT Seterusnya (Telegram)",
    "highlights.title": "Sorotan daripada Grup",
    "highlights.desc": "Hantaran popular, tutorial, dan perkongsian daripada grup Facebook peribadi kami. Log masuk Facebook untuk sertai perbincangan.",
    "highlights.btn_feed": "Buka Suapan Langsung →",
    "projects.title": "Integrasi & Projek Komuniti Malaysia",
    "projects.desc": "Integrasi sumber terbuka, utiliti, dan panduan yang dibina oleh rakyat Malaysia untuk rumah di Malaysia.",
    "projects.btn_submit": "+ Hantar Projek",
    "page.back_home": "← Kembali ke Utama",
    "projects_page.title": "Integrasi & Projek Malaysia",
    "badge.title": "Tambah lencana ke repositori anda",
    "badge.lead": "Tersenarai dalam direktori kami? Tambah lencana pada <code>README.md</code> GitHub atau laman web anda supaya pelawat dapat menemui projek anda di Home Assistant Malaysia.",
    "badge.style_label": "Gaya lencana",
    "badge.theme_label": "Tema",
    "badge.copy_title": "Salin kod ini",
    "badge.copy_btn": "Salin kod",
    "badge.submit_btn": "Belum tersenarai? Hantar projek →",
    "gallery_page.title": "Galeri Sesi Teh Tarik (TT)",
    "gallery_page.desc": "Kenangan daripada sesi mamak lewat malam kami di seluruh Malaysia.",
    "gallery_page.btn_join": "Sertai TT Seterusnya (Telegram) →",
    "gallery_page.consent": "Semua foto pertemuan dikongsi dengan keizinan ahli. Ingin foto dikaburkan atau dipadam? Hubungi moderator kami melalui <a href=\"https://t.me/HAssMalaysia\" target=\"_blank\" rel=\"noopener\">Telegram (@HAssMalaysia)</a> atau <a href=\"https://www.facebook.com/groups/homeassistantmalaysia\" target=\"_blank\" rel=\"noopener\">Grup Facebook</a>.",
    "banner.title": "Ada soalan atau projek rumah pintar untuk dikongsi?",
    "banner.desc": "Mulakan dengan Panduan Belajar komuniti atau terus bertanya di Grup Facebook & Telegram.",
    "banner.btn_guides": "Lihat Panduan Belajar",
    "banner.btn_fb": "Buka Grup FB",
    "rules.title": "📜 Peraturan Komuniti",
    "rules.r1": "<strong>Tiada promosi atau spam</strong> — Kongsi lebih daripada meminta. Promosi diri dan pautan tidak berkaitan tidak dibenarkan.",
    "rules.r2": "<strong>Berbudi bahasa &amp; hormat</strong> — Wujudkan suasana mesra; perbincangan sihat dialu-alukan, hormat sesama ahli diutamakan.",
    "rules.r3": "<strong>Tiada ujaran kebencian atau buli</strong> — Semua ahli berhak rasa selamat; komen merendahkan orang lain tidak akan diterima.",
    "rules.r4": "<strong>Hormati privasi semua</strong> — Perbincangan peribadi dalam grup kekal dalam grup.",
    "rules.note": "Hanya projek sumber terbuka, sesi pertemuan komuniti, dan sorotan pilihan admin dipaparkan di hab ini.",
    "mods.title": "📬 Hubungi Moderator Kami",
    "mods.body": "Perlukan bantuan dengan hantaran, ingin lapor spam, atau ada integrasi/panduan Malaysia untuk dipaparkan di hab ini?",
    "mods.btn_fb": "Mesej melalui Grup Facebook",
    "mods.btn_tg": "Sembang di Telegram (@HAssMalaysia)",
  },
};

function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang === "ms" ? "ms" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
  try {
    localStorage.setItem("ha_my_lang", lang);
  } catch {}
  if (allProjects.length > 0 && !isFeaturedMode) {
    renderProjects();
  }
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang || "en"));
});

const savedLang = (() => {
  try {
    return localStorage.getItem("ha_my_lang") || "en";
  } catch {
    return "en";
  }
})();
if (savedLang === "ms") applyLang("ms");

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
