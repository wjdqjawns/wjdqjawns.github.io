/*
File Name: ./scripts/render_contact.js
Description:
  Renders pages/contact.html from DB.profile.contact (+ profile.cv).
  One "row" per entry, built from components/block.html. Empty entries are skipped.
*/

const CONTACT_ROWS = [
  // [label, getHref(profile), getText(profile)]
  ["Email",          p => p.contact?.email && `mailto:${p.contact.email}`, p => p.contact?.email],
  ["Website",        p => p.contact?.website,  p => p.contact?.website],
  ["GitHub",         p => p.contact?.github,   p => p.contact?.github],
  ["Google Scholar", p => p.contact?.scholar,  () => "Profile"],
  ["LinkedIn",       p => p.contact?.linkedin, p => p.contact?.linkedin],
  ["CV",             p => rootPath(p.cv),      () => "Download PDF"],
];

// "https://github.com/wjdqjawns" -> "github.com/wjdqjawns"
function displayUrl(text)
{
  return String(text).replace(/^https?:\/\//, "").replace(/\/$/, "");
}

async function renderContact()
{
  const container = document.getElementById("contact-container");
  const profile = DB.profile;
  if (!container || !profile) return;

  const fragment = await loadComponentFragment(BLOCK_COMPONENT_PATH);
  const list = document.createElement("section");
  list.className = "section contact-list";

  CONTACT_ROWS.forEach(([label, getHref, getText]) => {
    const href = getHref(profile);
    if (!href) return;

    const row = cloneItem(fragment, "row");
    fillSlot(row, "label", label);
    fillSlot(row, "value", displayUrl(getText(profile)));
    fillAttr(row, "value", "href", href);
    if (/^https?:/.test(href) || href.endsWith(".pdf"))
    {
      fillAttr(row, "value", "target", "_blank");
      fillAttr(row, "value", "rel", "noopener noreferrer");
    }
    list.appendChild(row);
  });

  container.appendChild(list);
}

document.addEventListener("DOMContentLoaded", renderContact);
