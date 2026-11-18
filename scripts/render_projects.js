function createProjectCard(project)
{
  const metaHtml = [
    escapeHtml(formatPeriod(project.period)),
    escapeHtml(project.category),
  ].filter(Boolean).join(" · ");

  return createItemCard("projects", project, metaHtml);
}

function getProjectCategoryFromUrl()
{
  const params = new URLSearchParams(window.location.search);
  return params.get("category");
}

function createProjectScopeBlock(scopeTitle, items)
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

  items.forEach(project => {
    list.appendChild(createProjectCard(project));
  });

  wrapper.appendChild(list);
  return wrapper;
}

function renderProjectPage()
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

    projects
      .filter(prj => prj.category === category)
      .forEach(prj => container.appendChild(createProjectCard(prj)));
    return;
  }

  if (titleEl) titleEl.textContent = "Projects";
  if (descEl) descEl.textContent = "Personal and team projects with dedicated detail pages.";

  const personalBlock = createProjectScopeBlock("Personal", projects.filter(prj => prj.category === "personal"));
  const teamBlock = createProjectScopeBlock("Team", projects.filter(prj => prj.category === "team"));

  if (personalBlock) container.appendChild(personalBlock);
  if (teamBlock) container.appendChild(teamBlock);
}

function renderSelectedProjects()
{
  const selectedContainer = document.getElementById("selected-projects");
  if (!selectedContainer) return;

  selectedContainer.innerHTML = "";

  sortByDateDesc(getVisibleItems("projects"))
    .filter(prj => prj.selected)
    .forEach(prj => selectedContainer.appendChild(createProjectCard(prj)));
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjectPage();
  renderSelectedProjects();
});
