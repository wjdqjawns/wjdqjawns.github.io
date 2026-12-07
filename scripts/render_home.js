/*
File Name: ./scripts/render_home.js
Description:
  Renders pages/home.html from DB: hero (photo, name, intro, contact chips),
  Research Focus, Selected Projects, Selected Publications.
  Sections are built with block / card / photo components and inserted before #footer.
*/

const HOME_SELECTED_LIMIT = 4;

function homeContactLinks(profile)
{
  const contact = profile.contact || {};

  return [
    ["Email", contact.email && `mailto:${contact.email}`],
    ["GitHub", contact.github],
    ["Scholar", contact.scholar],
    ["CV", rootPath(profile.cv)],
  ].filter(([, href]) => href);
}

async function renderHero(profile)
{
  const slot = document.getElementById("hero-photo");
  const title = document.getElementById("hero-name");
  const intro = document.getElementById("hero-intro");
  const links = document.getElementById("hero-links");

  title.textContent = profile.name;
  intro.textContent = profile.introduction?.short || "";

  const photo = await createPhoto({
    src: rootPath(profile.image),
    alt: profile.name,
    className: "hero__photo",
  });
  slot.replaceWith(photo);

  for (const [label, href] of homeContactLinks(profile))
  {
    links.appendChild(await createChip(label, href));
  }
}

async function renderResearchFocus(profile)
{
  const text = profile.research?.focus;
  if (!text) return null;

  const { element, body } = await createBlock({ title: "Research Focus" });
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  body.appendChild(paragraph);

  return element;
}

async function renderSelectedBlock(kind, title, moreHref, moreLabel, buildMeta)
{
  const items = sortByDateDesc(getVisibleItems(kind))
    .filter(item => item.selected)
    .slice(0, HOME_SELECTED_LIMIT);
  if (items.length === 0) return null;

  const { element, body } = await createBlock({ title, moreHref, moreLabel });
  await appendCards(body, kind, items, buildMeta);

  return element;
}

async function renderHome()
{
  const profile = DB.profile;
  const footer = document.getElementById("footer");

  await renderHero(profile);

  const blocks = await Promise.all([
    renderResearchFocus(profile),
    renderSelectedBlock("projects", "Selected Projects", "/pages/projects.html", "All projects", projectMeta),
    renderSelectedBlock("publications", "Selected Publications", "/pages/publications.html", "All publications", publicationMeta),
  ]);

  blocks.filter(Boolean).forEach(block => footer.before(block));
}

document.addEventListener("DOMContentLoaded", renderHome);
