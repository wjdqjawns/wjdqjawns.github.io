/*
File Name: ./scripts/render_about.js
Description:
  Renders pages/about.html from DB.profile:
    Who I am            introduction.long (falls back to introduction.short) + CV chip
    My Journey          about.journey   vertical timeline; the row under the cursor expands
    What I Explore      about.explore   methods -> fields, hover highlights connections
    Beyond Engineering  about.beyond    hidden when empty
  Structure: components/timeline.html, components/explore.html, components/block.html.
*/

const TIMELINE_COMPONENT_PATH = "/components/timeline.html";
const EXPLORE_COMPONENT_PATH = "/components/explore.html";

// ---- Who I am ---------------------------------------------------------------

async function renderWho(profile)
{
  const text = profile.introduction?.long || profile.introduction?.short;
  if (!text) return null;

  const { element, body } = await createBlock({ title: "Who I am" });

  text.split(/\n\s*\n/).forEach(paragraph => {
    const p = document.createElement("p");
    p.textContent = paragraph.trim();
    body.appendChild(p);
  });

  return element;
}

// ---- My Journey -------------------------------------------------------------

// Only one row is open. Pointer: the row under the cursor. Keyboard: the focused row.
// Touch: tap toggles. Rows keep a fixed top edge, so the open row never jumps away from the cursor.
function bindTimeline(list)
{
  const rows = [...list.children];

  const activate = active => rows.forEach(row => {
    row.classList.toggle("is-active", row === active);
  });

  rows.forEach(row => {
    row.addEventListener("pointerenter", event => {
      if (event.pointerType !== "touch") activate(row);
    });

    row.addEventListener("focus", () => activate(row));

    row.addEventListener("pointerup", event => {
      if (event.pointerType === "touch")
      {
        activate(row.classList.contains("is-active") ? null : row);
      }
    });
  });

  list.addEventListener("pointerleave", event => {
    if (event.pointerType !== "touch") activate(null);
  });
}

async function renderJourney(profile)
{
  const journey = profile.about?.journey;
  if (!journey || journey.length === 0) return null;

  const fragment = await loadComponentFragment(TIMELINE_COMPONENT_PATH);
  const { element, body } = await createBlock({ title: "My Journey" });

  const list = document.createElement("ol");
  list.className = "tl";

  [...journey].sort((a, b) => b.year - a.year).forEach(entry => {
    const row = cloneItem(fragment, "year");

    fillSlot(row, "year", String(entry.year));
    fillSlot(row, "headline", entry.events[0] || "");

    const eventsEl = row.querySelector('[data-slot="events"]');
    entry.events.slice(1).forEach(text => {   // first event is the headline
      const li = cloneItem(fragment, "event");
      li.textContent = text;
      eventsEl.appendChild(li);
    });

    if (entry.events.length < 2 && !entry.question) row.querySelector(".tl-detail").remove();

    if (entry.question) fillSlot(row, "question", entry.question);
    else removePart(row, "question");

    list.appendChild(row);
  });

  bindTimeline(list);
  body.appendChild(list);
  return element;
}

// ---- What I Explore ---------------------------------------------------------

function createExploreNode(fragment, item)
{
  const node = cloneItem(fragment, "node");

  node.dataset.name = item.name;
  fillSlot(node, "name", item.name);

  if (item.detail) fillSlot(node, "detail", item.detail);
  else removePart(node, "detail");

  return node;
}

// Hover / focus a node -> highlight what it connects to, dim the rest.
function bindExplore(root, methods)
{
  const nodes = [...root.querySelectorAll(".explore-node")];
  const methodNodes = nodes.filter(node => methods.some(method => method.name === node.dataset.name));

  const connectedTo = node => {
    const method = methods.find(item => item.name === node.dataset.name);
    if (method) return new Set(method.links || []);

    // a field: methods that link to it
    return new Set(methods.filter(item => (item.links || []).includes(node.dataset.name)).map(item => item.name));
  };

  const clear = () => nodes.forEach(node => node.classList.remove("is-active", "is-linked", "is-dim"));

  const show = node => {
    const linked = connectedTo(node);
    nodes.forEach(other => {
      const isSelf = other === node;
      const isLinked = linked.has(other.dataset.name);
      other.classList.toggle("is-active", isSelf);
      other.classList.toggle("is-linked", isLinked);
      other.classList.toggle("is-dim", !isSelf && !isLinked);
    });
  };

  nodes.forEach(node => {
    node.addEventListener("pointerenter", () => show(node));
    node.addEventListener("pointerleave", clear);
    node.addEventListener("focus", () => show(node));
    node.addEventListener("blur", clear);
  });

  return methodNodes;
}

async function renderExplore(profile)
{
  const explore = profile.about?.explore;
  if (!explore) return null;

  const fragment = await loadComponentFragment(EXPLORE_COMPONENT_PATH);
  const { element, body } = await createBlock({ title: "What I Explore" });
  const root = cloneItem(fragment, "explore");

  fillSlot(root, "center", explore.center);
  if (explore.tagline) fillSlot(root, "tagline", explore.tagline);
  else removePart(root, "tagline");

  const methodsEl = root.querySelector('[data-slot="methods"]');
  const fieldsEl = root.querySelector('[data-slot="fields"]');
  (explore.methods || []).forEach(item => methodsEl.appendChild(createExploreNode(fragment, item)));
  (explore.fields || []).forEach(item => fieldsEl.appendChild(createExploreNode(fragment, item)));

  bindExplore(root, explore.methods || []);
  body.appendChild(root);
  return element;
}

// ---- Beyond Engineering -----------------------------------------------------

async function renderBeyond(profile)
{
  const items = profile.about?.beyond;
  if (!items || items.length === 0) return null;

  const { element, body } = await createBlock({ title: "Beyond Engineering" });

  items.forEach(item => {
    const wrap = document.createElement("div");
    const title = document.createElement("h3");
    const text = document.createElement("p");
    title.textContent = item.title;
    text.textContent = item.text;
    wrap.append(title, text);
    body.appendChild(wrap);
  });

  return element;
}

// ---- page -------------------------------------------------------------------

async function renderAbout()
{
  const container = document.getElementById("about-container");
  const profile = DB.profile;
  if (!container || !profile) return;

  const blocks = await Promise.all([
    renderWho(profile),
    renderJourney(profile),
    renderExplore(profile),
    renderBeyond(profile),
  ]);

  blocks.filter(Boolean).forEach(block => container.appendChild(block));
}

document.addEventListener("DOMContentLoaded", renderAbout);