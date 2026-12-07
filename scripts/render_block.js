/*
File Name: ./scripts/render_block.js
Description:
  Builds a section block from components/block.html.
  createBlock({ title, moreHref, moreLabel }) -> { element, body }
  Append content to `body`, then append `element` to the page.
*/

const BLOCK_COMPONENT_PATH = "/components/block.html";

async function createBlock({ title, moreHref, moreLabel })
{
  const fragment = await loadComponentFragment(BLOCK_COMPONENT_PATH);
  const element = cloneItem(fragment, "block");

  fillSlot(element, "title", title);

  if (moreHref)
  {
    fillSlot(element, "more", moreLabel || "All");
    fillAttr(element, "more", "href", moreHref);
  }
  else
  {
    removePart(element, "more");
  }

  return { element, body: element.querySelector('[data-slot="body"]') };
}

// Small bordered block (e.g. a research area on Home). href is optional.
async function createTag(label, href)
{
  const fragment = await loadComponentFragment(BLOCK_COMPONENT_PATH);
  const tag = cloneItem(fragment, "tag");

  tag.textContent = label;
  if (href) tag.setAttribute("href", href);

  return tag;
}
