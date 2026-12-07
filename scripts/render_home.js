/*
File Name: ./scripts/render_home.js
Description:
  Renders pages/home.html from DB:
    hero            photo, name, short intro, research blocks (top-level explore nodes), mission patches
    My Journey      compact (render_journey.js)
    Selected Projects / Publications / Media
  Sections are built with block / card / photo components and inserted before #footer.
*/

const HOME_SELECTED_LIMIT = 4;

async function renderPatches(profile)
{
  const row = document.getElementById("hero-patches");
  const patches = profile.patches || [];

  if (patches.length === 0) { row.remove(); return; }

  for (const patch of patches)
  {
    const photo = await createPhoto({
      src: `/assets/common/mission_patch/${patch.file}`,
      alt: patch.name,
      className: "patch__img",
    });
    photo.classList.add("patch");
    photo.title = patch.name;

    const image = photo.querySelector("img");
    image.addEventListener("error", () => photo.remove());   // missing file -> hidden

    const project = patch.project && findItemById("projects", patch.project);
    const href = project && detailUrl("projects", project);

    if (href)
    {
      const link = document.createElement("a");
      link.href = href;
      link.className = "patch-link";
      link.appendChild(photo);
      row.appendChild(link);
    }
    else
    {
      row.appendChild(photo);
    }
  }
}

async function renderHero(profile)
{
  const slot = document.getElementById("hero-photo");
  const title = document.getElementById("hero-name");
  const intro = document.getElementById("hero-intro");
  const research = document.getElementById("hero-research");

  title.textContent = profile.name;
  intro.textContent = profile.introduction?.short || "";

  const photo = await createPhoto({
    src: rootPath(profile.image),
    alt: profile.name,
    className: "hero__photo",
  });
  slot.replaceWith(photo);

  const areas = (profile.about?.explore?.nodes || []).filter(node => !node.parent);
  if (areas.length === 0) research.remove();
  for (const area of areas)
  {
    research.appendChild(await createTag(area.name, "/pages/about.html#explore"));
  }

  await renderPatches(profile);
}

async function renderSelectedBlock(kind, title, moreHref, moreLabel, buildMeta, buildHref)
{
  const items = sortByDateDesc(getVisibleItems(kind))
    .filter(item => item.selected)
    .slice(0, HOME_SELECTED_LIMIT);
  if (items.length === 0) return null;

  const { element, body } = await createBlock({ title, moreHref, moreLabel });
  await appendCards(body, kind, items, buildMeta, buildHref);

  return element;
}

async function renderHome()
{
  const profile = DB.profile;
  const footer = document.getElementById("footer");

  await renderHero(profile);

  const blocks = await Promise.all([
    renderJourney(profile, "compact"),
    renderSelectedBlock("projects", "Selected Projects", "/pages/projects.html", "All projects", projectMeta),
    renderSelectedBlock("publications", "Selected Publications", "/pages/publications.html", "All publications", publicationMeta),
    renderSelectedBlock("media", "Selected Media", "/pages/media.html", "All media", mediaMeta, item => item.url),
  ]);

  blocks.filter(Boolean).forEach(block => footer.before(block));
}

document.addEventListener("DOMContentLoaded", renderHome);
