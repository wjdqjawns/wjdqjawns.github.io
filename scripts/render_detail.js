function createLinkChip(label, href) {
  if (!href) return "";
  return `<a class="chip" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

function createCitationButton() {
  return `<button type="button" class="chip chip-button citation-open">Citation</button>`;
}

function getYoutubeEmbedUrl(url)
{
  try
  {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtube.com"))
    {
      const videoId = parsed.searchParams.get("v");
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }

    if (parsed.hostname.includes("youtu.be"))
    {
      const videoId = parsed.pathname.replace("/", "");
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }
  }
  catch (error)
  {
    console.error("Invalid YouTube URL:", url);
  }

  return null;
}

function renderDemo(demo, containerId = "project-demo", sectionId = "demo-section")
{
  const container = document.getElementById(containerId);
  const section = document.getElementById(sectionId);

  if (!container || !section) return;

  if (!demo || !demo.type || !demo.src)
  {
    section.style.display = "none";
    return;
  }

  if (demo.type === "youtube")
  {
    const embedUrl = getYoutubeEmbedUrl(demo.src);

    if (!embedUrl)
    {
      section.style.display = "none";
      return;
    }

    container.innerHTML = `
      <div class="video-wrapper">
        <iframe
          src="${embedUrl}"
          title="Project Demo"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen>
        </iframe>
      </div>
    `;
    return;
  }

  if (demo.type === "video")
  {
    container.innerHTML = `
      <div class="video-wrapper">
        <video controls>
          <source src="${demo.src}" />
          Your browser does not support the video tag.
        </video>
      </div>
    `;
    return;
  }

  section.style.display = "none";
}

function setImage(id, src, altText = "")
{
  const el = document.getElementById(id);
  if (!el) return;

  if (src)
  {
    el.src = src;
    el.alt = altText;
  }
  else
  {
    const figure = el.closest("figure");

    if (figure)
    {
      figure.style.display = "none";
    }
    else
    {
      el.style.display = "none";
    }
  }
}

function ensureCitationModal()
{
  if (document.getElementById("citation-modal")) return;

  const modal = document.createElement("div");
  modal.id = "citation-modal";
  modal.className = "citation-modal hidden";
  modal.innerHTML = `
    <div class="citation-modal-backdrop"></div>
    <div class="citation-modal-dialog">
      <div class="citation-modal-header">
        <h3 id="citation-modal-title">Citation</h3>
        <button type="button" id="citation-modal-close" class="citation-modal-close">×</button>
      </div>
      <pre id="citation-modal-body" class="citation-modal-body"></pre>
    </div>
  `;
  document.body.appendChild(modal);

  modal.querySelector(".citation-modal-backdrop").addEventListener("click", closeCitationModal);
  modal.querySelector("#citation-modal-close").addEventListener("click", closeCitationModal);
}

function openCitationModal(title, citationText)
{
  ensureCitationModal();

  const modal = document.getElementById("citation-modal");
  const titleEl = document.getElementById("citation-modal-title");
  const bodyEl = document.getElementById("citation-modal-body");

  if (titleEl) titleEl.textContent = `${title} · Citation`;
  if (bodyEl) bodyEl.textContent = citationText || "Citation is not available.";

  modal.classList.remove("hidden");
  document.body.classList.add("modal-open");
}

function closeCitationModal()
{
  const modal = document.getElementById("citation-modal");
  if (!modal) return;

  modal.classList.add("hidden");
  document.body.classList.remove("modal-open");
}


// ---------------------------------------------------------------------------
// Shared data helpers — id = detail HTML file name = asset folder name
// ---------------------------------------------------------------------------

const KIND_LABEL = { projects: "Project", publications: "Publication" };
const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };

function escapeHtml(text)
{
  return String(text ?? "").replace(/[&<>"']/g, ch => HTML_ESCAPES[ch]);
}

function getItems(kind)
{
  return (window.DB && window.DB[kind]) || [];
}

function getVisibleItems(kind)
{
  return getItems(kind).filter(item => item.visible !== false);
}

function findItemById(kind, id)
{
  return getItems(kind).find(item => item.id === id) || null;
}

// /pages_detail/projects/personal/2026-thermoviz(.html) -> "2026-thermoviz"
function getCurrentId()
{
  const file = window.location.pathname.split("/").pop() || "";
  return decodeURIComponent(file).replace(/\.html$/, "");
}

// "fig/fig1.png" -> /assets/{kind}/{category}/{id}/fig/fig1.png ; "/..." and "http..." unchanged
function assetUrl(kind, item, path)
{
  if (!path) return null;
  if (/^(https?:)?\/\//.test(path) || path.startsWith("/")) return path;
  return `/assets/${kind}/${item.category}/${item.id}/${path}`;
}

function detailUrl(kind, item)
{
  if (item.detail === false) return null;
  return `/pages_detail/${kind}/${item.category}/${item.id}.html`;
}

// "YYYY-MM" -> "Mar 2026"
function formatMonth(value)
{
  if (!value) return "";

  const [year, month] = value.split("-");
  if (!month) return year;

  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${names[Number(month) - 1] || ""} ${year}`.trim();
}

function formatPeriod(period)
{
  if (!period) return "";
  return `${formatMonth(period.start)} – ${period.end ? formatMonth(period.end) : "Present"}`;
}

function formatPeople(people)
{
  return (people || []).map(person => {
    const name = escapeHtml(person.name) + (person.corresponding ? "*" : "");
    return person.me ? `<strong>${name}</strong>` : name;
  }).join(", ");
}

// newest first: projects by period.start, publications by date
function sortByDateDesc(items)
{
  const key = item => item.date || item.period?.start || "";
  return [...items].sort((a, b) => key(b).localeCompare(key(a)));
}

function createItemLinks(kind, item)
{
  const links = item.links || {};

  return [
    createLinkChip("Paper", assetUrl(kind, item, links.paper)),
    createLinkChip("Poster", assetUrl(kind, item, links.poster)),
    createLinkChip("Slides", assetUrl(kind, item, links.slides)),
    createLinkChip("Code", links.code),
    createLinkChip("Website", links.website),
    createLinkChip("Demo", item.demo ? assetUrl(kind, item, item.demo.src) : null),
    item.citation ? createCitationButton() : ""
  ].join("");
}

function bindCitation(scope, item)
{
  const citationBtn = scope.querySelector(".citation-open");
  if (!citationBtn) return;

  citationBtn.addEventListener("click", () => {
    openCitationModal(item.title, item.citation || "");
  });
}

// metaHtml: kind-specific line under the title (already escaped)
function createItemCard(kind, item, metaHtml)
{
  const article = document.createElement("article");
  article.className = "entry-card";

  const href = detailUrl(kind, item);
  const title = escapeHtml(item.title);
  const keywordText = escapeHtml((item.keywords || []).join(", "));

  article.innerHTML = `
    <div class="entry-main">
      <div class="entry-headline">
        <h3>
          ${href ? `<a class="text-link strong" href="${href}">${title}</a>` : title}
        </h3>
        ${metaHtml ? `<p class="meta">${metaHtml}</p>` : ""}
      </div>

      ${item.summary ? `<p>${escapeHtml(item.summary)}</p>` : ""}

      ${keywordText ? `<p class="keyword-line"><strong>Keywords:</strong> ${keywordText}</p>` : ""}

      <div class="link-row">${createItemLinks(kind, item)}</div>
    </div>
  `;

  bindCitation(article, item);
  return article;
}

// ---------------------------------------------------------------------------
// Detail page helpers
// ---------------------------------------------------------------------------

function getCurrentItem(kind)
{
  const id = getCurrentId();
  const item = findItemById(kind, id);

  if (!item)
  {
    console.error(`[${kind}] no data entry for id "${id}". Add it to data/${kind}.js`);
  }

  return item;
}

function hideEmptyMetaBlock(el, value)
{
  const block = el.closest(".meta-block");
  if (block) block.style.display = value ? "" : "none";
}

function setText(id, text)
{
  const el = document.getElementById(id);
  if (!el) return;

  el.textContent = text || "";
  hideEmptyMetaBlock(el, text);
}

function setHtml(id, html)
{
  const el = document.getElementById(id);
  if (!el) return;

  el.innerHTML = html || "";
  hideEmptyMetaBlock(el, html);
}

function figureCaption(figure, index)
{
  return figure.caption || `Figure ${String(index + 1).padStart(2, "0")}.`;
}

// <div class="figure-group" data-figs="arch,result"> — keys or 0-based indices
function renderFigureGroups(kind, item)
{
  const figures = (item.figures || []).map(figure => ({ ...figure, src: assetUrl(kind, item, figure.src) }));

  document.querySelectorAll(".figure-group").forEach(group => {
    const raw = group.dataset.figs || group.dataset.figIndices || "";
    const indices = raw
      .split(",")
      .map(token => token.trim())
      .filter(Boolean)
      .map(token => /^\d+$/.test(token) ? Number(token) : figures.findIndex(figure => figure.key === token))
      .filter(index => index >= 0 && index < figures.length);

    if (indices.length === 0)
    {
      group.style.display = "none";
      return;
    }

    // single image
    if (indices.length === 1)
    {
      const idx = indices[0];
      group.innerHTML = `
        <figure class="figure-block">
          <img src="${figures[idx].src}" alt="${escapeHtml(item.title)} figure ${idx + 1}" class="detail-image" />
          <figcaption class="figure-caption">${escapeHtml(figureCaption(figures[idx], idx))}</figcaption>
        </figure>
      `;
      return;
    }

    // slider
    group.innerHTML = `
      <div class="figure-slider">
        <button type="button" class="figure-nav prev">‹</button>

        <figure class="figure-block slider-figure">
          <img class="detail-image figure-slider-main" alt="" />
          <figcaption class="figure-caption figure-slider-caption"></figcaption>
        </figure>

        <button type="button" class="figure-nav next">›</button>
      </div>

      <div class="figure-thumbs"></div>
    `;

    const mainImage = group.querySelector(".figure-slider-main");
    const mainCaption = group.querySelector(".figure-slider-caption");
    const thumbWrap = group.querySelector(".figure-thumbs");

    let current = 0;

    function update(localIndex)
    {
      current = localIndex;
      const figIndex = indices[localIndex];

      mainImage.src = figures[figIndex].src;
      mainImage.alt = `${item.title} figure ${figIndex + 1}`;
      mainCaption.textContent = figureCaption(figures[figIndex], figIndex);

      thumbWrap.querySelectorAll(".figure-thumb").forEach((btn, i) => { btn.classList.toggle("active", i === localIndex); });
    }

    thumbWrap.innerHTML = indices.map((figIndex, i) => `
      <button type="button" class="figure-thumb" data-local-index="${i}">
        <img src="${figures[figIndex].src}" alt="Thumbnail ${figIndex + 1}" />
      </button>
    `).join("");

    thumbWrap.querySelectorAll(".figure-thumb").forEach(btn => {
      btn.addEventListener("click", () => update(Number(btn.dataset.localIndex)));
    });

    group.querySelector(".figure-nav.prev").addEventListener("click", () => update((current - 1 + indices.length) % indices.length));
    group.querySelector(".figure-nav.next").addEventListener("click", () => update((current + 1) % indices.length));

    update(0);
  });
}

// related: { projects: [ids], publications: [ids] } — hidden items are skipped
function renderRelated(item)
{
  const entries = [];

  ["projects", "publications"].forEach(kind => {
    (item.related?.[kind] || []).forEach(id => {
      const target = findItemById(kind, id);

      if (!target)
      {
        console.warn(`[related] ${kind}/${id} not found (is data/${kind}.js loaded on this page?)`);
        return;
      }
      if (target.visible === false) return;

      entries.push({ kind, target });
    });
  });

  if (entries.length === 0) return;

  const section = document.createElement("section");
  section.className = "section";
  section.innerHTML = `
    <h2>Related</h2>
    <ul class="plain-list">
      ${entries.map(({ kind, target }) => {
        const href = detailUrl(kind, target);
        const title = escapeHtml(target.title);
        return `<li>${KIND_LABEL[kind]} · ${href ? `<a class="text-link" href="${href}">${title}</a>` : title}</li>`;
      }).join("")}
    </ul>
  `;

  const footer = document.getElementById("footer");
  if (footer) footer.before(section);
  else document.querySelector("main")?.appendChild(section);
}

// shared part of a detail page; kind-specific metadata is filled by the caller
function renderItemDetail(kind, item, prefix)
{
  document.title = `${item.title} | Beomjun Chung`;

  setText(`${prefix}-title`, item.title);
  setText(`${prefix}-summary`, item.summary);
  setText(`${prefix}-keyword-text`, (item.keywords || []).join(", "));

  const keywordLine = document.getElementById(`${prefix}-keyword-text`)?.closest(".keyword-line");
  if (keywordLine) keywordLine.style.display = (item.keywords || []).length ? "" : "none";

  const linksEl = document.getElementById(`${prefix}-links`);
  if (linksEl)
  {
    linksEl.innerHTML = createItemLinks(kind, item);
    bindCitation(linksEl, item);
  }

  setImage(`${prefix}-thumbnail`, assetUrl(kind, item, item.thumbnail), `${item.title} thumbnail`);
  renderFigureGroups(kind, item);
  renderDemo(item.demo ? { ...item.demo, src: assetUrl(kind, item, item.demo.src) } : null, `${prefix}-demo`, "demo-section");
  renderRelated(item);
}