/*
File Name: ./scripts/render_journey.js
Description:
  "My Journey" timeline, built from components/timeline.html. One data source, two modes:

    compact (Home)  year + milestones (big events written in profile.about.journey)
    full    (About) year + question as the row title; the row opens (cursor / focus / tap)
                    and lists what I did that year, collected automatically:
                    projects, publications, experience, selected courses.

  Things that span years (a project 2022-2026) appear in every year they cover:
  "started" in the first year, dimmed "ongoing" in between, "completed" in the last.

  Needs: component.js, render_block.js, render_detail.js (getVisibleItems, detailUrl, findItemById)
         and data/profile.js, projects.js, publications.js.
*/

const TIMELINE_COMPONENT_PATH = "/components/timeline.html";
const JOURNEY_STATE_LABEL = { start: "started", ongoing: "ongoing", end: "completed" };

// "2026-03" | 202609 | 2026 -> 2026
function yearOf(value)
{
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "number") return value > 9999 ? Math.floor(value / 100) : value;
  return Number(String(value).slice(0, 4));
}

// "start" | "ongoing" | "end" | "single" (started and finished in one year) | null (not active)
function periodState(period, year)
{
  const from = yearOf(period?.start);
  const to = yearOf(period?.end);                   // null = still going
  const last = to ?? new Date().getFullYear();

  if (from === null || year < from || year > last) return null;
  if (to !== null && from === to) return "single";
  if (year === from) return "start";
  if (to !== null && year === to) return "end";
  return "ongoing";
}

// [{ label, href, state }] per group for one year
function collectJourneyYear(profile, year)
{
  const groups = [];

  const projects = getVisibleItems("projects")
    .map(item => ({ item, state: periodState(item.period, year) }))
    .filter(entry => entry.state)
    .map(({ item, state }) => ({ label: item.title, href: detailUrl("projects", item), state }));

  const publications = getVisibleItems("publications")
    .filter(item => yearOf(item.date) === year)
    .map(item => ({ label: item.title, href: detailUrl("publications", item), state: null }));

  const experience = (profile.experience || [])
    .map(item => ({ item, state: periodState(item.period, year) }))
    .filter(entry => entry.state)
    .map(({ item, state }) => ({ label: `${item.org} · ${item.title}`, href: null, state }));

  const courses = (profile.courses || [])
    .filter(entry => entry.year === year)
    .flatMap(entry => entry.courses)
    .filter(course => course.selected)
    .map(course => ({ label: course.title, href: null, state: null }));

  [["Projects", projects], ["Publications", publications], ["Experience", experience], ["Courses", courses]]
    .forEach(([label, items]) => { if (items.length) groups.push({ label, items }); });

  return groups;
}

function createJourneyItem(fragment, { label, href, state })
{
  const li = cloneItem(fragment, "item");
  const name = li.querySelector('[data-slot="name"]');

  if (href)
  {
    name.textContent = label;
    name.setAttribute("href", href);
  }
  else
  {
    name.replaceWith(label);
  }

  const stateLabel = JOURNEY_STATE_LABEL[state];
  if (stateLabel) fillSlot(li, "state", stateLabel);
  else removePart(li, "state");

  if (state === "ongoing") li.classList.add("is-continuing");
  return li;
}

// One row open at a time. Pointer: the row under the cursor. Keyboard: the focused row.
// Touch: tap toggles. Rows keep a fixed top edge, so the open row never jumps away from the cursor.
function bindTimeline(list)
{
  const rows = [...list.children];
  const activate = active => rows.forEach(row => row.classList.toggle("is-active", row === active));

  rows.forEach(row => {
    row.addEventListener("pointerenter", event => {
      if (event.pointerType !== "touch") activate(row);
    });

    row.addEventListener("focus", () => activate(row));

    row.addEventListener("pointerup", event => {
      if (event.pointerType === "touch") activate(row.classList.contains("is-active") ? null : row);
    });
  });

  list.addEventListener("pointerleave", event => {
    if (event.pointerType !== "touch") activate(null);
  });
}

// mode: "compact" | "full"
async function renderJourney(profile, mode = "full")
{
  const journey = profile.about?.journey;
  if (!journey || journey.length === 0) return null;

  const compact = mode === "compact";
  const fragment = await loadComponentFragment(TIMELINE_COMPONENT_PATH);
  const { element, body } = await createBlock({
    title: "My Journey",
    moreHref: compact ? "/pages/about.html#journey" : null,
    moreLabel: "Questions & details",
  });
  element.id = "journey";

  const list = document.createElement("ol");
  list.className = compact ? "tl tl--compact" : "tl";

  [...journey].sort((a, b) => b.year - a.year).forEach(entry => {
    const row = cloneItem(fragment, "year");
    fillSlot(row, "year", String(entry.year));

    if (compact)
    {
      const milestonesEl = row.querySelector('[data-slot="milestones"]');
      (entry.milestones || []).forEach(text => {
        const li = cloneItem(fragment, "milestone");
        li.textContent = text;
        milestonesEl.appendChild(li);
      });

      removePart(row, "title");
      removePart(row, "detail");
      row.removeAttribute("tabindex");
    }
    else
    {
      fillSlot(row, "title", entry.question || (entry.milestones || []).join(" · "));
      removePart(row, "milestones");

      const groupsEl = row.querySelector('[data-slot="groups"]');
      collectJourneyYear(profile, entry.year).forEach(group => {
        const groupEl = cloneItem(fragment, "group");
        fillSlot(groupEl, "label", group.label);

        const itemsEl = groupEl.querySelector('[data-slot="items"]');
        group.items.forEach(item => itemsEl.appendChild(createJourneyItem(fragment, item)));
        groupsEl.appendChild(groupEl);
      });

      if (!groupsEl.children.length) removePart(row, "detail");
    }

    list.appendChild(row);
  });

  if (!compact) bindTimeline(list);
  body.appendChild(list);
  return element;
}
