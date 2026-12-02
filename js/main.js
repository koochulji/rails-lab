/* ==========================================================================
   RAILS Lab — shared rendering logic
   Every rendered string is written in both languages; CSS shows only the
   active one (html[data-lang]), so switching language needs no re-render.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* Mobile nav toggle */
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", function () {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* KO / EN switch */
  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-set-lang"));
    });
  });
  syncLangButtons();

  renderNews();
  renderProjects();
  renderPublications();
});

function setLang(lang) {
  if (lang !== "ko" && lang !== "en") return;
  const html = document.documentElement;
  html.setAttribute("data-lang", lang);
  html.lang = lang;
  try {
    localStorage.setItem("rails-lang", lang);
  } catch (e) {}
  /* A ?lang= in the address bar would override this choice on reload. */
  try {
    const u = new URL(window.location.href);
    if (u.searchParams.has("lang")) {
      u.searchParams.set("lang", lang);
      history.replaceState(history.state, "", u.toString());
    }
  } catch (e) {}
  const t = document.querySelector("title");
  if (t && t.getAttribute("data-" + lang)) document.title = t.getAttribute("data-" + lang);
  syncLangButtons();
}

function syncLangButtons() {
  const lang = document.documentElement.getAttribute("data-lang") || "ko";
  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    const on = btn.getAttribute("data-set-lang") === lang;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const tg = document.querySelector(".nav-toggle");
  if (tg) tg.setAttribute("aria-label", lang === "ko" ? "메뉴" : "Menu");
  const sw = document.querySelector(".lang-switch");
  if (sw) sw.setAttribute("aria-label", lang === "ko" ? "언어 선택" : "Language");
}

/* Pages restored from the back/forward cache skip lang-init.js. */
window.addEventListener("pageshow", function (e) {
  if (!e.persisted) return;
  let saved = null;
  try {
    saved = localStorage.getItem("rails-lang");
  } catch (err) {}
  if ((saved === "ko" || saved === "en") && saved !== document.documentElement.getAttribute("data-lang")) setLang(saved);
});

/* Bilingual field: reads key_ko / key_en (or plain key) and falls back to
   whichever one exists, so an entry written in only one language still shows. */
function bi(obj, key) {
  const ko = obj[key + "_ko"] || obj[key] || obj[key + "_en"] || "";
  const en = obj[key + "_en"] || obj[key] || obj[key + "_ko"] || "";
  if (ko === en) return ko;
  return `<span lang="ko">${ko}</span><span lang="en">${en}</span>`;
}

function biText(ko, en) {
  return `<span lang="ko">${ko}</span><span lang="en">${en}</span>`;
}

/* Highlight lab head's name in author strings */
function highlightMe(authors) {
  return authors.replace(/K\. Ji/g, '<span class="me">K. Ji</span>');
}

/* ---- News --------------------------------------------------------------- */
const NEWS_TAGS = {
  Paper: "논문",
  Award: "수상",
  Lab: "연구실",
  Recruiting: "모집",
  Service: "학회활동",
  Project: "과제"
};

function renderNews() {
  const list = document.querySelector("[data-news-list]");
  if (!list || typeof NEWS === "undefined") return;
  const limit = parseInt(list.getAttribute("data-limit") || "0", 10);
  const items = limit > 0 ? NEWS.slice(0, limit) : NEWS;
  list.innerHTML = items
    .map((n) => {
      const tag = NEWS_TAGS[n.tag] ? biText(NEWS_TAGS[n.tag], n.tag) : n.tag;
      return `
    <li class="news-item">
      <div class="news-date">${n.date}</div>
      <div class="news-body">
        <span class="news-tag">${tag}</span>
        <h3>${bi(n, "title")}</h3>
        <p>${bi(n, "body")}</p>
      </div>
    </li>`;
    })
    .join("");
}

/* ---- Projects ----------------------------------------------------------- */
function renderProjects() {
  const wrap = document.querySelector("[data-project-list]");
  if (!wrap || typeof PROJECTS === "undefined") return;
  wrap.innerHTML = PROJECTS.map((p) => {
    const isPI = p.role === "PI";
    const roleClass = isPI ? "role-pi" : "role-subpi";
    const roleLabel = isPI ? biText("연구책임자", "PI") : biText("세부책임자", "Sub-PI");
    return `
    <div class="project-card">
      <div class="project-year">${p.year}</div>
      <div class="project-body">
        <h3><span class="role-badge ${roleClass}">${roleLabel}</span>${bi(p, "title")}</h3>
        <p class="p-meta">${bi(p, "funder")} · ${bi(p, "amount")}</p>
        <p class="p-meta">${bi(p, "desc")}</p>
      </div>
    </div>`;
  }).join("");
}

/* ---- Publications ------------------------------------------------------- */
/* JCR line for published papers whose journal is listed in JOURNAL_METRICS */
function jcrLine(p) {
  if (p.status !== "published" || typeof JOURNAL_METRICS === "undefined") return "";
  const m = JOURNAL_METRICS[p.venue];
  if (!m || !m.quartile) return "";
  const q = m.quartile.toLowerCase();
  const rank = m.rank && m.total ? `${m.rank}/${m.total}` : "";
  const parts = [rank, m.category, m.impact_factor ? `IF ${m.impact_factor}` : ""].filter(Boolean).join(" · ");
  return `
        <span class="jcr-line"><span class="jcr-q jcr-${q}">${m.quartile}</span><span class="jcr-detail">JCR ${parts}</span></span>`;
}

function renderPublications() {
  const wrap = document.querySelector("[data-pub-list]");
  if (!wrap || typeof PUBLICATIONS === "undefined") return;

  const items = PUBLICATIONS.map((p) => {
    let badge = "";
    if (p.status === "review")
      badge = `<span class="status-badge status-review">${biText("심사 중", "Under Review")}</span>`;
    if (p.status === "prep")
      badge = `<span class="status-badge status-prep">${biText("준비 중", "In Preparation")}</span>`;
    const venue = p.venue
      ? `<span class="venue">${p.venue}</span>, <span class="year">${p.year}</span>`
      : `<span class="year">${p.year}</span>`;
    const doi = p.doi
      ? ` <a class="doi" href="https://doi.org/${p.doi}" target="_blank" rel="noopener">doi:${p.doi}</a>`
      : "";
    return `
      <li class="pub-item">
        <span class="authors">${highlightMe(p.authors)}</span>
        <span class="title">${p.title}${badge}</span>
        ${venue}${doi}${jcrLine(p)}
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
