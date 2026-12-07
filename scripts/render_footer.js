/*
File Name: ./scripts/render_footer.js
Description:
  Renders the site footer into <footer id="footer"></footer>.
  - Structure : components/footer.html
  - Data      : DB.config.site.brand (fallback: title), current year

  Required load order: data/db.js -> data/config.js -> scripts/component.js -> scripts/render_footer.js
*/

const FOOTER_COMPONENT_PATH = "/components/footer.html";

async function renderFooter()
{
  const footer = document.getElementById("footer");
  if (!footer) return;

  const site = window.DB && window.DB.config && window.DB.config.site;
  if (!site)
  {
    console.error("[footer] DB.config is not loaded. Load data/db.js and data/config.js before render_footer.js");
    return;
  }

  try
  {
    const fragment = await loadComponentFragment(FOOTER_COMPONENT_PATH);
    const inner = fragment.querySelector(".footer-inner").cloneNode(true);

    fillSlot(inner, "year", String(new Date().getFullYear()));
    fillSlot(inner, "name", site.brand || site.title);

    footer.replaceChildren(inner);
  }
  catch (error)
  {
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", renderFooter);