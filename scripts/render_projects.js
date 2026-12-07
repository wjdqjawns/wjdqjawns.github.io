// Meta line under a project title: "Jan 2026 – Present · personal"
function projectMeta(project)
{
  return [formatPeriod(project.period), project.category];
}

function getProjectCategoryFromUrl()
{
  const params = new URLSearchParams(window.location.search);
  return params.get("category");
}

async function createProjectScopeBlock(scopeTitle, items)
{
  if (!items || items.length === 0) return null;

  const wrapper = document.createElement("section");
  wrapper.className = "prj-scope-block";

  const heading = document.createElement("h2");
  heading.className = "prj-scope-heading";
  heading.textContent = scopeTitle;
  wrapper.appendChild(heading);

  const list = document.createElement("div");
  list.className = "stack-list";

  await appendCards(list, "projects", items, projectMeta);

  wrapper.appendChild(list);
  return wrapper;
}

async function renderProjectPage()
{
  const container = document.getElementById("projects-container");
  if (!container) return;

  const projects = sortByDateDesc(getVisibleItems("projects"));
  const category = getProjectCategoryFromUrl();
  const titleEl = document.getElementById("projects-title");
  const descEl = document.getElementById("projects-description");

  container.innerHTML = "";

  if (category === "personal" || category === "team")
  {
    const label = category === "personal" ? "Personal" : "Team";

    if (titleEl) titleEl.textContent = `${label} Projects`;
    if (descEl) descEl.textContent = `${label} projects with dedicated detail pages.`;

    await appendCards(container, "projects", projects.filter(prj => prj.category === category), projectMeta);
    return;
  }

  if (titleEl) titleEl.textContent = "Projects";
  if (descEl) descEl.textContent = "Personal and team projects with dedicated detail pages.";

  const personalBlock = await createProjectScopeBlock("Personal", projects.filter(prj => prj.category === "personal"));
  const teamBlock = await createProjectScopeBlock("Team", projects.filter(prj => prj.category === "team"));

  if (personalBlock) container.appendChild(personalBlock);
  if (teamBlock) container.appendChild(teamBlock);
}

document.addEventListener("DOMContentLoaded", renderProjectPage);
