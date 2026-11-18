// Detail page: data entry is found by file name (pages_detail/projects/{category}/{id}.html)
function renderProjectDetailFromCurrentPage()
{
  const project = getCurrentItem("projects");
  if (!project) return;

  setText("project-eyebrow", `PROJECT · ${project.category || ""}`);
  setText("project-period", formatPeriod(project.period));
  setHtml("project-members", formatPeople(project.members));
  setText("project-organization", project.organization);
  setText("project-role", project.role);

  renderItemDetail("projects", project, "project");
}
