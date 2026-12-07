/*
File Name: ./scripts/render_header.js
Description:
  Renders the site header into <header id="topbar"></header>.
  - Structure : components/header.html
  - Data      : DB.config.site.brand, DB.config.navigation (data/config.js)
  - Behavior  : active link marking, dropdown, collapse-to-toggle when the nav does not fit

  Required load order: data/db.js -> data/config.js -> scripts/component.js -> scripts/render_header.js
*/

const HEADER_COMPONENT_PATH = "/components/header.html";
const HEADER_FIT_MARGIN = 32;  // minimum free space (px) between brand and nav before collapsing

// Fill label/href into the element's [data-slot="label"] (or the element itself).
function fillLink(element, label, href)
{
  const slot = element.matches('[data-slot="label"]') ? element : element.querySelector('[data-slot="label"]');

  slot.textContent = label;
  slot.setAttribute("href", href);

  if (/\.pdf($|\?)/i.test(href))
  {
    slot.setAttribute("target", "_blank");
    slot.setAttribute("rel", "noopener noreferrer");
  }
}

// "/pages/projects.html" -> "projects"
function pageStem(href)
{
  const file = href.split("?")[0].split("/").pop() || "";
  return file.replace(/\.html$/, "");
}

function isActiveItem(item, currentPath)
{
  const path = item.href.split("?")[0];
  const stem = pageStem(item.href);
  const isHome = stem === "home" || stem === "index";

  if (currentPath === path) return true;
  if (isHome) return currentPath === "/" || currentPath === "/index.html";

  // detail pages: /pages_detail/projects/... keeps "Projects" active
  return currentPath.startsWith(`/pages_detail/${stem}/`);
}

function buildNav(fragment, navItems)
{
  const currentPath = window.location.pathname.replace(/\\/g, "/");
  const nodes = [];

  navItems.filter(item => item.visible !== false).forEach(item => {
    const hasChildren = Array.isArray(item.children) && item.children.length > 0;
    const node = cloneItem(fragment, hasChildren ? "group" : "link");

    fillLink(node, item.label, item.href);

    if (hasChildren)
    {
      const childBox = node.querySelector('[data-slot="children"]');

      item.children.forEach(child => {
        const childNode = cloneItem(fragment, "child");
        fillLink(childNode, child.label, child.href);
        childBox.appendChild(childNode);
      });
    }

    if (isActiveItem(item, currentPath))
    {
      node.classList.add("active");
      node.querySelector?.(".nav-link")?.classList.add("active");
    }

    nodes.push(node);
  });

  return nodes;
}

// Show every item when there is room, otherwise switch to the toggle layout.
function fitHeader(topbar)
{
  const inner = topbar.querySelector(".topbar-inner");
  const brand = topbar.querySelector(".topbar-brand");
  const nav = topbar.querySelector(".topbar-nav");
  if (!inner || !brand || !nav) return;

  const wasCollapsed = topbar.classList.contains("is-collapsed");

  topbar.classList.remove("is-collapsed");  // measure the expanded layout
  const needed = brand.offsetWidth + nav.offsetWidth + HEADER_FIT_MARGIN;
  const collapse = needed > inner.clientWidth;

  topbar.classList.toggle("is-collapsed", collapse);

  if (!collapse && wasCollapsed) setMenuOpen(topbar, false);
}

function setMenuOpen(topbar, open)
{
  topbar.classList.toggle("is-open", open);
  topbar.querySelector(".topbar-toggle")?.setAttribute("aria-expanded", String(open));
}

function bindHeaderEvents(topbar)
{
  const toggle = topbar.querySelector(".topbar-toggle");

  toggle.addEventListener("click", () => setMenuOpen(topbar, !topbar.classList.contains("is-open")));

  document.addEventListener("click", event => {
    if (!topbar.contains(event.target)) setMenuOpen(topbar, false);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenuOpen(topbar, false);
  });

  const inner = topbar.querySelector(".topbar-inner");
  new ResizeObserver(() => fitHeader(topbar)).observe(inner);

  // web font changes text width after the first measurement
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitHeader(topbar));
}

async function renderHeader()
{
  const topbar = document.getElementById("topbar");
  if (!topbar) return;

  const config = window.DB && window.DB.config;
  if (!config)
  {
    console.error("[header] DB.config is not loaded. Load data/db.js and data/config.js before render_header.js");
    return;
  }

  try
  {
    const fragment = await loadComponentFragment(HEADER_COMPONENT_PATH);
    const inner = fragment.querySelector(".topbar-inner").cloneNode(true);

    const brand = inner.querySelector('[data-slot="brand"]');
    brand.textContent = config.site.brand || config.site.title;

    const home = config.navigation.find(item => item.label === "Home");
    if (home) brand.setAttribute("href", home.href);

    const nav = inner.querySelector('[data-slot="nav"]');
    buildNav(fragment, config.navigation).forEach(node => nav.appendChild(node));

    topbar.replaceChildren(inner);
    bindHeaderEvents(topbar);
    fitHeader(topbar);
  }
  catch (error)
  {
    console.error(error);
  }
}

// Every page renders the header, so the favicon is attached here instead of in each <head>.
function ensureFavicon()
{
  if (document.querySelector('link[rel~="icon"]')) return;

  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/png";
  link.href = "/assets/common/favicon.png";
  document.head.appendChild(link);
}

document.addEventListener("DOMContentLoaded", () => {
  ensureFavicon();
  renderHeader();
});
