// Authors as DOM nodes: my name bold, "*" for the corresponding author
function peopleNode(people)
{
  const span = document.createElement("span");

  (people || []).forEach((person, index) => {
    if (index > 0) span.append(", ");
    const name = person.name + (person.corresponding ? "*" : "");

    if (person.me)
    {
      const strong = document.createElement("strong");
      strong.textContent = name;
      span.appendChild(strong);
    }
    else
    {
      span.append(name);
    }
  });

  return span;
}

// Meta line under a publication title: "Authors · Venue · Feb 2025"
function publicationMeta(publication)
{
  return [
    peopleNode(publication.authors),
    publication.venue?.name,
    formatMonth(publication.date),
  ];
}

function getPublicationCategoryFromUrl()
{
  const params = new URLSearchParams(window.location.search);
  return params.get("category");
}

async function createPublicationTypeGroup(title, items)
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

  await appendCards(list, "publications", items, publicationMeta);

  section.appendChild(list);
  return section;
}

async function renderPublicationTypeGroups(container, items)
{
  if (!container) return;

  const conferenceGroup = await createPublicationTypeGroup("Conference", items.filter(item => item.type === "conference"));
  const journalGroup = await createPublicationTypeGroup("Journal", items.filter(item => item.type === "journal"));

  if (conferenceGroup) container.appendChild(conferenceGroup);
  if (journalGroup) container.appendChild(journalGroup);
}

async function createPublicationScopeBlock(scopeTitle, items)
{
  if (!items || items.length === 0) return null;

  const wrapper = document.createElement("section");
  wrapper.className = "pub-scope-block";

  const heading = document.createElement("h2");
  heading.className = "pub-scope-heading";
  heading.textContent = scopeTitle;
  wrapper.appendChild(heading);

  await renderPublicationTypeGroups(wrapper, items);
  return wrapper;
}

async function renderPublicationPage()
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

    await renderPublicationTypeGroups(container, publications.filter(pub => pub.category === category));
    return;
  }

  if (titleEl) titleEl.textContent = "Publications";
  if (descEl) descEl.textContent = "Domestic and international publications grouped by conference and journal.";

  const internationalBlock = await createPublicationScopeBlock("International", publications.filter(pub => pub.category === "international"));
  const domesticBlock = await createPublicationScopeBlock("Domestic", publications.filter(pub => pub.category === "domestic"));

  if (internationalBlock) container.appendChild(internationalBlock);
  if (domesticBlock) container.appendChild(domesticBlock);
}

document.addEventListener("DOMContentLoaded", renderPublicationPage);
