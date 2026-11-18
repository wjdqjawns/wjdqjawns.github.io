function createPublicationCard(publication)
{
  const metaHtml = [
    formatPeople(publication.authors),
    escapeHtml(publication.venue?.short),
    escapeHtml(formatMonth(publication.date)),
    publication.status && publication.status !== "published" ? escapeHtml(publication.status) : "",
  ].filter(Boolean).join(" · ");

  return createItemCard("publications", publication, metaHtml);
}

function getPublicationCategoryFromUrl()
{
  const params = new URLSearchParams(window.location.search);
  return params.get("category");
}

function createPublicationTypeGroup(title, items)
{
  if (!items || items.length === 0) return null;

  const section = document.createElement("section");
  section.className = "pub-type-group";

  const heading = document.createElement("h3");
  heading.className = "pub-type-heading";
  heading.textContent = title;
  section.appendChild(heading);

  const list = document.createElement("div");
  list.className = "stack-list";

  items.forEach(publication => {
    list.appendChild(createPublicationCard(publication));
  });

  section.appendChild(list);
  return section;
}

function renderPublicationTypeGroups(container, items)
{
  if (!container) return;

  const conferenceGroup = createPublicationTypeGroup("Conference", items.filter(item => item.type === "conference"));
  const journalGroup = createPublicationTypeGroup("Journal", items.filter(item => item.type === "journal"));

  if (conferenceGroup) container.appendChild(conferenceGroup);
  if (journalGroup) container.appendChild(journalGroup);
}

function createPublicationScopeBlock(scopeTitle, items)
{
  if (!items || items.length === 0) return null;

  const wrapper = document.createElement("section");
  wrapper.className = "pub-scope-block";

  const heading = document.createElement("h2");
  heading.className = "pub-scope-heading";
  heading.textContent = scopeTitle;
  wrapper.appendChild(heading);

  renderPublicationTypeGroups(wrapper, items);
  return wrapper;
}

function renderPublicationPage()
{
  const container = document.getElementById("publications-container");
  if (!container) return;

  const publications = sortByDateDesc(getVisibleItems("publications"));
  const category = getPublicationCategoryFromUrl();
  const titleEl = document.getElementById("publications-title");
  const descEl = document.getElementById("publications-description");

  container.innerHTML = "";

  if (category === "international" || category === "domestic")
  {
    const label = category === "international" ? "International" : "Domestic";

    if (titleEl) titleEl.textContent = `${label} Publications`;
    if (descEl) descEl.textContent = `${label} publications grouped by conference and journal.`;

    renderPublicationTypeGroups(container, publications.filter(pub => pub.category === category));
    return;
  }

  if (titleEl) titleEl.textContent = "Publications";
  if (descEl) descEl.textContent = "Domestic and international publications grouped by conference and journal.";

  const internationalBlock = createPublicationScopeBlock("International", publications.filter(pub => pub.category === "international"));
  const domesticBlock = createPublicationScopeBlock("Domestic", publications.filter(pub => pub.category === "domestic"));

  if (internationalBlock) container.appendChild(internationalBlock);
  if (domesticBlock) container.appendChild(domesticBlock);
}

function renderSelectedPublications()
{
  const selectedContainer = document.getElementById("selected-publications");
  if (!selectedContainer) return;

  selectedContainer.innerHTML = "";

  sortByDateDesc(getVisibleItems("publications"))
    .filter(pub => pub.selected)
    .forEach(pub => selectedContainer.appendChild(createPublicationCard(pub)));
}

document.addEventListener("DOMContentLoaded", () => {
  renderPublicationPage();
  renderSelectedPublications();
});
