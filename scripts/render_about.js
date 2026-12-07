/*
File Name: ./scripts/render_about.js
Description:
  Renders pages/about.html from DB.profile:
    Who I am        introduction.long (falls back to introduction.short)
    My Journey      render_journey.js, mode "full" (question as the title, details on hover)
    What I Explore  render_explore.js (graph)
*/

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

async function renderAbout()
{
  const container = document.getElementById("about-container");
  const profile = DB.profile;
  if (!container || !profile) return;

  const blocks = await Promise.all([
    renderWho(profile),
    renderJourney(profile, "full"),
    renderExplore(profile),
  ]);

  blocks.filter(Boolean).forEach(block => container.appendChild(block));

  // anchors (#journey, #explore) exist only after rendering
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

document.addEventListener("DOMContentLoaded", renderAbout);
