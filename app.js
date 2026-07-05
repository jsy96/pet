const state = { data: null, feed: null, filter: "全部" };
const $ = (id) => document.getElementById(id);
const fallbackThumb = "assets/facility-types/5宠物游乐设施.jpeg";

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function photoForPlace(place) {
  return state.data.photos.find((item) => item.place === place)?.image || fallbackThumb;
}

function categories() {
  return ["全部", ...Array.from(new Set(state.data.photos.map((item) => item.category)))];
}

function renderStats() {
  $("photoCount").textContent = state.data.photos.length;
  $("placeCount").textContent = state.data.places.length;
  $("categoryCount").textContent = categories().length - 1;
}

function renderStandards() {
  $("standardGrid").innerHTML = state.data.standards.map((item) => `
    <article class="card">
      <h3>${item.title}</h3>
      <p>${item.body}</p>
    </article>
  `).join("");
}

function renderPlaces() {
  $("placeGrid").innerHTML = state.data.places.map((place) => `
    <article class="place-card">
      <img class="thumb" src="${photoForPlace(place.name)}" alt="${place.name}" loading="lazy">
      <div class="place-body">
        <div class="meta">${place.district} · ${place.type}</div>
        <h3>${place.name}</h3>
        <p>${place.summary}</p>
        <div class="tags">${place.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      </div>
    </article>
  `).join("");
}

function renderEvents() {
  $("eventList").innerHTML = state.data.events.map((event) => `
    <article class="event-card">
      <span class="event-status">${event.status}</span>
      <div class="meta">${event.category} · ${event.place}</div>
      <h3>${event.title}</h3>
      <p>${event.note}</p>
    </article>
  `).join("");
}

function renderFacilities() {
  $("facilityGrid").innerHTML = state.data.facilities.map((facility) => `
    <article class="facility-card">
      <img src="${facility.image}" alt="${facility.name}" loading="lazy">
      <h3>${facility.name}</h3>
    </article>
  `).join("");
}

function renderFilters() {
  $("filters").innerHTML = categories().map((category) => `
    <button class="filter-btn ${state.filter === category ? "active" : ""}" type="button" data-filter="${category}">${category}</button>
  `).join("");
  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      renderFilters();
      renderGallery();
    });
  });
}

function renderGallery() {
  const photos = state.filter === "全部"
    ? state.data.photos
    : state.data.photos.filter((item) => item.category === state.filter);

  $("galleryGrid").innerHTML = photos.map((photo) => `
    <figure class="photo-card">
      <img src="${photo.image}" alt="${photo.place} ${photo.topic}" loading="lazy">
      <figcaption class="photo-caption">
        <strong>${photo.place}</strong>
        <span>${photo.category} / ${photo.topic}</span>
      </figcaption>
    </figure>
  `).join("");
}

function renderRules() {
  $("lawList").innerHTML = state.data.lawHighlights.map((rule) => `<li>${rule}</li>`).join("");
}

function renderFeedMeta(source = "local") {
  const meta = $("feedMeta");
  if (!meta || !state.feed) return;
  const updated = state.feed.updatedAt
    ? new Date(state.feed.updatedAt).toLocaleString("zh-CN", { hour12: false })
    : "未知时间";
  const label = source === "api" ? "实时接口" : "本地兜底";
  meta.textContent = `数据来源：${label} · 最近更新：${updated}`;
}

function renderLiveFeed() {
  const grid = $("liveFeedGrid");
  if (!grid || !state.feed?.sections) return;
  grid.innerHTML = state.feed.sections.map((section) => {
    const body = renderLiveFeedSection(section);
    const extraClass = ["community", "booking"].includes(section.id) ? ` ${section.id}` : "";
    return `
      <article class="update-panel${extraClass}">
        <div class="update-panel-head">
          <span>${escapeHtml(section.number || "")}</span>
          <h3>${escapeHtml(section.title || "")}</h3>
        </div>
        ${body}
      </article>
    `;
  }).join("");
}

function renderLiveFeedSection(section) {
  if (section.layout === "links") {
    return `
      <div class="community-links">
        ${(section.items || []).map((item) => `
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.title)}</a>
        `).join("")}
      </div>
    `;
  }
  if (section.layout === "booking") {
    return `
      <div class="booking-grid">
        ${(section.items || []).map((item) => `
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.summary || item.source || "")}</span>
          </a>
        `).join("")}
      </div>
    `;
  }
  return `
    <div class="update-list">
      ${(section.items || []).map((item) => `
        <a class="update-item" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml([item.date, item.status, item.source, item.summary].filter(Boolean).join(" · "))}</span>
        </a>
      `).join("")}
    </div>
  `;
}

async function loadLiveFeed() {
  if (location.protocol.startsWith("http")) {
    try {
      const response = await fetch("/api/live-feed", { cache: "no-store" });
      if (response.ok) {
        state.feed = await response.json();
        renderFeedMeta("api");
        return;
      }
    } catch {
      // Local static previews and non-Vercel hosts fall back to bundled data.
    }
  }
  state.feed = window.LIVE_FEED || { sections: [] };
  renderFeedMeta("local");
}

async function init() {
  if (window.SITE_DATA) {
    state.data = window.SITE_DATA;
  } else {
    const response = await fetch("data/site-data.json");
    state.data = await response.json();
  }
  renderStats();
  renderStandards();
  renderPlaces();
  renderEvents();
  renderFacilities();
  renderFilters();
  renderGallery();
  renderRules();
  await loadLiveFeed();
  renderLiveFeed();
  window.setInterval(async () => {
    await loadLiveFeed();
    renderLiveFeed();
  }, 15 * 60 * 1000);
}

init().catch((error) => {
  document.body.insertAdjacentHTML("afterbegin", `<p style="padding:16px;background:#e36b47;color:white">数据加载失败：${error.message}</p>`);
});
