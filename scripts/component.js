/*
File Name: ./scripts/component.js
Description:
  Shared helpers for components/*.html.
  A component file holds structure only: markup with data-slot attributes and
  <template data-item="..."> blocks. Scripts (render_header.js, render_footer.js, ...)
  load a component with loadComponentFragment() and fill its slots from DB.
*/

const componentCache = {};

// Fetch a component file once and return it as a DocumentFragment.
function loadComponentFragment(path)
{
  if (!componentCache[path])
  {
    componentCache[path] = fetch(path)
      .then(response => {
        if (!response.ok) throw new Error(`Failed to fetch ${path}: ${response.status}`);
        return response.text();
      })
      .then(html => {
        const holder = document.createElement("template");
        holder.innerHTML = html;
        return holder.content;
      });
  }

  return componentCache[path];
}

// Clone <template data-item="name"> and return its first element.
function cloneItem(fragment, name)
{
  const template = fragment.querySelector(`template[data-item="${name}"]`);
  return template.content.firstElementChild.cloneNode(true);
}

// Set text of every [data-slot="name"] inside root.
function fillSlot(root, name, text)
{
  root.querySelectorAll(`[data-slot="${name}"]`).forEach(el => { el.textContent = text; });
}

// Set an attribute on every [data-slot="name"] inside root.
function fillAttr(root, name, attr, value)
{
  root.querySelectorAll(`[data-slot="${name}"]`).forEach(el => { el.setAttribute(attr, value); });
}

// Remove every [data-part="name"] inside root (optional parts with no data).
function removePart(root, name)
{
  root.querySelectorAll(`[data-part="${name}"]`).forEach(el => el.remove());
}

// Data stores paths like "assets/common/resume.pdf"; pages need "/assets/...".
// URLs (http, mailto) and paths that already start with "/" are returned unchanged.
function rootPath(path)
{
  if (!path) return null;
  return /^(https?:|mailto:|\/)/.test(path) ? path : `/${path}`;
}
