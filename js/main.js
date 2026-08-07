/* ==========================================================================
   RAILS Lab — shared rendering logic
   ========================================================================== */

/* Mobile nav toggle */
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
  }

  renderNews();
  renderProjects();
  renderPublications();
});

/* Highlight lab head's name in author strings */
function highlightMe(authors) {
  return authors.replace(/K\. Ji/g, '<span class="me">K. Ji</span>');
}

/* ---- News --------------------------------------------------------------- */
function renderNews() {
  const list = document.querySelector("[data-news-list]");
  if (!list || typeof NEWS === "undefined") return;
  const limit = parseInt(list.getAttribute("data-limit") || "0", 10);
  const items = limit > 0 ? NEWS.slice(0, limit) : NEWS;
  list.innerHTML = items
    .map(
      (n) => `
    <li class="news-item">
      <div class="news-date">${n.date}</div>
      <div class="news-body">
        <span class="news-tag">${n.tag}</span>
        <h3>${n.title}</h3>
        <p>${n.body}</p>
      </div>
    </li>`
    )
    .join("");
}

/* ---- Projects ----------------------------------------------------------- */
function renderProjects() {
  const wrap = document.querySelector("[data-project-list]");
  if (!wrap || typeof PROJECTS === "undefined") return;
  wrap.innerHTML = PROJECTS.map((p) => {
    const roleClass = p.role === "PI" ? "role-pi" : "role-subpi";
    return `
    <div class="project-card">
      <div class="project-year">${p.year}</div>
      <div class="project-body">
        <h3><span class="role-badge ${roleClass}">${p.role}</span>${p.title}</h3>
        <p class="p-meta">${p.funder} · ${p.amount}</p>
        <p class="p-meta">${p.desc}</p>
      </div>
    </div>`;
  }).join("");
}

/* ---- Publications ------------------------------------------------------- */
function renderPublications() {
  const wrap = document.querySelector("[data-pub-list]");
  if (!wrap || typeof PUBLICATIONS === "undefined") return;

  const items = PUBLICATIONS.map((p) => {
    let badge = "";
    if (p.status === "review")
      badge = '<span class="status-badge status-review">Under Review</span>';
    if (p.status === "prep")
      badge = '<span class="status-badge status-prep">In Preparation</span>';
    const venue = p.venue
      ? `<span class="venue">${p.venue}</span>, <span class="year">${p.year}</span>`
      : `<span class="year">${p.year}</span>`;
    return `
      <li class="pub-item">
        <span class="authors">${highlightMe(p.authors)}</span>
        <span class="title">${p.title}${badge}</span>
        ${venue}
      </li>`;
  }).join("");

  wrap.innerHTML = `<ul class="pub-list">${items}</ul>`;

  /* stats */
  const pub = PUBLICATIONS.filter((p) => p.status === "published").length;
  const rev = PUBLICATIONS.filter((p) => p.status === "review").length;
  const prep = PUBLICATIONS.filter((p) => p.status === "prep").length;
  const el = (sel, v) => {
    const e = document.querySelector(sel);
    if (e) e.textContent = v;
  };
  el("[data-stat-published]", pub);
  el("[data-stat-review]", rev);
  el("[data-stat-prep]", prep);
}
