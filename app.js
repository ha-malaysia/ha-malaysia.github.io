const PROJECTS_FEED_URL =
  "https://raw.githubusercontent.com/ha-malaysia/community-projects/main/projects.json";
const PROJECTS_CACHE_KEY = "ha_my_projects_v1";
const PROJECTS_CACHE_TTL_MS = 10 * 60 * 1000;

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
let activeSort = "stars";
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
    if (total > 0) {
      projectsCountLabel.textContent =
        showing === total
          ? `${total} open-source integrations, utilities, cards, and guides built by Malaysians for Malaysian homes.`
          : `Showing ${showing} of ${total} Malaysian Home Assistant projects.`;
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
  activeSort = btn.dataset.sort || "stars";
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
        timeZone: "UTC",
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
