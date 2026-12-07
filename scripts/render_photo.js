/*
File Name: ./scripts/render_photo.js
Description:
  Builds a figure from components/photo.html.
  createPhoto({ src, alt, caption, className }) -> <figure>
  className is added to the <img> so each page can size it.
*/

const PHOTO_COMPONENT_PATH = "/components/photo.html";

async function createPhoto({ src, alt, caption, className })
{
  const fragment = await loadComponentFragment(PHOTO_COMPONENT_PATH);
  const element = cloneItem(fragment, "photo");
  const image = element.querySelector('[data-slot="image"]');

  image.src = src;
  image.alt = alt || "";
  if (className) image.classList.add(className);

  if (caption) fillSlot(element, "caption", caption);
  else removePart(element, "caption");

  return element;
}