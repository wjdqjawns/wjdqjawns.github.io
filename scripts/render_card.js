/*
File Name: ./scripts/render_card.js
Description:
  Builds a project / publication card from components/card.html.
  Needs render_detail.js (assetUrl, detailUrl, escapeHtml, openCitationModal).

  createCard(kind, item, metaParts) -> <article>
    metaParts: array of strings / Nodes shown under the title, joined by " · ".
  createChip(label, href) -> <a class="chip">
*/

const CARD_COMPONENT_PATH = "/components/card.html";

// Order of the link chips on a card. key = field in item.assets.
const CARD_ASSET_LINKS = [
  ["paper", "Paper"],
  ["report", "Report"],
  ["arxiv", "arXiv"],
  ["poster", "Poster"],
  ["slides", "Slides"],
  ["code", "Code"],
  ["website", "Website"],
];

async function createChip(label, href)
{
  const fragment = await loadComponentFragment(CARD_COMPONENT_PATH);
  const chip = cloneItem(fragment, "chip");

  chip.textContent = label;
  chip.setAttribute("href", href);
  if (href.startsWith("mailto:")) chip.removeAttribute("target");

  return chip;
}

function fillMeta(card, metaParts)
{
  const parts = (metaParts || []).filter(Boolean);
  if (parts.length === 0) { removePart(card, "meta"); return; }

  const meta = card.querySelector('[data-slot="meta"]');
  meta.textContent = "";

  parts.forEach((part, index) => {
    if (index > 0) meta.append(" · ");
    meta.append(part);
  });
}

// hrefOverride: link the title somewhere else (e.g. media -> external article)
async function createCard(kind, item, metaParts, hrefOverride)
{
  const fragment = await loadComponentFragment(CARD_COMPONENT_PATH);
  const card = cloneItem(fragment, "card");

  // title (+ link to the detail page when there is one)
  const href = hrefOverride || detailUrl(kind, item);
  const titleEl = card.querySelector('[data-slot="title"]');
  titleEl.textContent = item.title;
  if (href)
  {
    titleEl.setAttribute("href", href);
    if (hrefOverride) { titleEl.setAttribute("target", "_blank"); titleEl.setAttribute("rel", "noopener noreferrer"); }
  }
  else titleEl.replaceWith(item.title);

  // square thumbnail on the left; removed when there is none or the file fails to load
  const thumbUrl = item.thumbnail ? assetUrl(kind, item, item.thumbnail) : null;
  if (thumbUrl)
  {
    fillAttr(card, "thumb", "src", thumbUrl);
    card.querySelector('[data-slot="thumb"]').addEventListener("error", () => removePart(card, "thumb"));
  }
  else
  {
    removePart(card, "thumb");
  }

  fillMeta(card, metaParts);

  if (item.summary) fillSlot(card, "summary", item.summary);
  else removePart(card, "summary");

  if ((item.keywords || []).length) fillSlot(card, "keywords", item.keywords.join(", "));
  else removePart(card, "keywords");

  // link chips
  const linksEl = card.querySelector('[data-slot="links"]');
  const assets = item.assets || {};

  for (const [key, label] of CARD_ASSET_LINKS)
  {
    if (!assets[key]) continue;
    linksEl.appendChild(await createChip(label, assetUrl(kind, item, assets[key])));
  }

  if (item.citation)
  {
    const button = cloneItem(fragment, "citation");
    button.addEventListener("click", () => openCitationModal(item.title, item.citation));
    linksEl.appendChild(button);
  }

  if (!linksEl.children.length) removePart(card, "links");

  return card;
}

// Append cards for `items` in order (cards are built in parallel).
// buildHref (optional): item -> URL for the title link
async function appendCards(container, kind, items, buildMeta, buildHref)
{
  const cards = await Promise.all(items.map(item => createCard(kind, item, buildMeta(item), buildHref && buildHref(item))));
  cards.forEach(card => container.appendChild(card));
}
