// Data consistency check for data/projects.js, publications.js, media.js and profile.js
// Usage: node tools/check.js [--skip-assets]   (--skip-assets: do not check that asset files exist)
//
// id = pages_detail/{kind}/{category}/{id}.html = assets/{kind}/{category}/{id}/
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const KINDS = ["projects", "publications"];
const ENUMS = {
  projects:     { category: ["personal", "team"] },
  publications: { category: ["domestic", "international"], type: ["conference", "journal", "patent"] },
};
const REQUIRED = {
  projects:     ["id", "category", "title", "members", "period", "summary", "keywords"],
  publications: ["id", "category", "type", "title", "authors", "date", "summary", "keywords"],
};
const PLACEHOLDERS = ["sdfsdf", "\"Test\"", "format-project", "format-publication"];

const SKIP_ASSETS = process.argv.includes("--skip-assets");

// Set: the same message (e.g. thumbnail = fig1) is reported once
const errors = new Set();
const warnings = new Set();
const error = (where, msg) => errors.add(`✗ ${where}: ${msg}`);
const warn = (where, msg) => warnings.add(`! ${where}: ${msg}`);

// load browser data files the same way the page does
const context = { window: {}, console };
context.window = context;
vm.createContext(context);

for (const name of ["db", "profile", "projects", "publications", "media"])
{
  const file = path.join(ROOT, "data", `${name}.js`);
  try
  {
    vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
  }
  catch (e)
  {
    error(`data/${name}.js`, `failed to load — ${e.message}`);
  }
}

const DB = context.DB || {};

function assetUrl(kind, item, p)
{
  if (/^(https?:)?\/\//.test(p)) return null;  // external
  if (p.startsWith("/")) return p;
  return `/assets/${kind}/${item.category}/${item.id}/${p}`;
}

function checkFile(where, url)
{
  if (!SKIP_ASSETS && url && !fs.existsSync(path.join(ROOT, url))) error(where, `file not found ${url}`);
}

let count = 0;

for (const kind of KINDS)
{
  const items = DB[kind];
  if (!Array.isArray(items))
  {
    error(`data/${kind}.js`, `DB.${kind} is not an array`);
    continue;
  }

  const seen = new Set();

  for (const item of items)
  {
    count++;
    const where = `${kind}/${item.id}`;

    for (const field of REQUIRED[kind])
    {
      if (item[field] === undefined) error(where, `missing field "${field}"`);
    }

    for (const [field, allowed] of Object.entries(ENUMS[kind]))
    {
      if (item[field] !== undefined && !allowed.includes(item[field])) error(where, `${field} "${item[field]}" not in ${allowed.join(" | ")}`);
    }

    for (const flag of ["selected", "visible", "detail"])
    {
      if (item[flag] !== undefined && typeof item[flag] !== "boolean") error(where, `${flag} must be true / false`);
    }

    if (seen.has(item.id)) error(where, "duplicate id");
    seen.add(item.id);

    if (!/^[a-z0-9-]+$/.test(item.id || "")) error(where, "id must be lowercase letters, digits and '-'");

    // publication id code vs category / type: 2026-dj-... = domestic journal
    if (kind === "publications")
    {
      const code = (item.id.match(/^\d{4}-([di])([cj])-/) || []).slice(1);
      if (code.length && (code[0] !== item.category[0] || code[1] !== item.type[0])) error(where, `id code "${code.join("")}" does not match ${item.category} / ${item.type}`);
      if (item.date && !item.id.startsWith(item.date.slice(0, 4)) && code.length) warn(where, `id year differs from date ${item.date}`);
    }

    // detail page and its figure references
    if (item.detail !== false)
    {
      const page = path.join(ROOT, "pages_detail", kind, item.category, `${item.id}.html`);

      if (!fs.existsSync(page))
      {
        error(where, `detail page not found pages_detail/${kind}/${item.category}/${item.id}.html`);
      }
      else
      {
        const html = fs.readFileSync(page, "utf8");
        const figures = item.figures || [];

        for (const m of html.matchAll(/data-figs="([^"]*)"/g))
        {
          for (const token of m[1].split(",").map(t => t.trim()).filter(Boolean))
          {
            const ok = /^\d+$/.test(token) ? Number(token) < figures.length : figures.some(f => f.key === token);
            if (!ok && figures.length) warn(where, `data-figs "${token}" matches no figure`);
          }
        }
      }
    }

    // assets
    const paths = [
      item.thumbnail,
      ...(item.video || []).filter(v => v.type === "file").map(v => v.src),
      ...(item.figures || []).map(f => f.src),
      ...Object.values(item.assets || {}),
    ].filter(Boolean);

    for (const p of paths) checkFile(where, assetUrl(kind, item, p));

    // dates: projects "YYYY-MM" period, publications "YYYY-MM" date
    const dates = kind === "projects" ? [item.period?.start, item.period?.end] : [item.date];
    for (const d of dates) if (d && !/^\d{4}-\d{2}$/.test(d)) error(where, `date "${d}" must be YYYY-MM`);

    if ((item.keywords || []).some(k => !k || !k.trim())) warn(where, "keywords contains an empty string");

    // related ids
    for (const [relKind, ids] of Object.entries(item.related || {}))
    {
      for (const id of ids)
      {
        if (!(DB[relKind] || []).some(other => other.id === id)) error(where, `related ${relKind}/${id} not found`);
      }
    }

    if (item.visible !== false)
    {
      const text = JSON.stringify(item);
      for (const ph of PLACEHOLDERS) if (text.includes(ph)) warn(where, `placeholder ${ph} in a visible item`);
      if (!item.summary) warn(where, "visible item has an empty summary");
    }
  }

  // cross-item checks
  const titles = new Map();
  for (const item of items)
  {
    if (titles.has(item.title)) warn(`${kind}/${item.id}`, `same title as ${titles.get(item.title)}`);
    else titles.set(item.title, item.id);
  }

  const selectedCount = items.filter(i => i.selected && i.visible !== false).length;
  if (selectedCount > 4) warn(`data/${kind}.js`, `${selectedCount} items are selected; Home shows 4`);

  // detail pages without a data entry
  const dir = path.join(ROOT, "pages_detail", kind);
  if (fs.existsSync(dir))
  {
    for (const category of fs.readdirSync(dir))
    {
      for (const file of fs.readdirSync(path.join(dir, category)).filter(f => f.endsWith(".html")))
      {
        const id = file.replace(/\.html$/, "");
        const item = items.find(i => i.id === id);
        if (!item) error(`pages_detail/${kind}/${category}/${file}`, "no data entry with this id");
        else if (item.category !== category) error(`${kind}/${id}`, `page is in "${category}/" but category is "${item.category}"`);
      }
    }
  }
}

// ---- media ----
const MEDIA_TYPES = ["news", "magazine", "tv", "youtube", "other"];
const mediaSeen = new Set();

for (const item of DB.media || [])
{
  count++;
  const where = `media/${item.id}`;

  for (const field of ["id", "type", "title", "date", "url"]) if (!item[field]) error(where, `missing field "${field}"`);
  if (item.type && !MEDIA_TYPES.includes(item.type)) error(where, `type "${item.type}" not in ${MEDIA_TYPES.join(" | ")}`);
  if (item.date && !/^\d{4}-\d{2}$/.test(item.date)) error(where, `date "${item.date}" must be YYYY-MM`);
  if (mediaSeen.has(item.id)) error(where, "duplicate id");
  mediaSeen.add(item.id);

  for (const [relKind, ids] of Object.entries(item.related || {}))
  {
    for (const id of ids) if (!(DB[relKind] || []).some(other => other.id === id)) error(where, `related ${relKind}/${id} not found`);
  }
}

// ---- profile ----
const profile = DB.profile;
if (!profile) error("data/profile.js", "DB.profile is missing");
else
{
  for (const field of ["name", "image", "cv"])
  {
    if (!profile[field]) error("profile", `missing field "${field}"`);
    else checkFile(`profile.${field}`, profile[field].startsWith("/") ? profile[field] : `/${profile[field]}`);
  }

  // mission patches
  (profile.patches || []).forEach(patch => {
    const where = `profile.patches/${patch.name}`;
    if (!patch.file) error(where, "missing file");
    else checkFile(where, `/assets/common/mission_patch/${patch.file}`);
    if (patch.project && !(DB.projects || []).some(p => p.id === patch.project)) error(where, `project ${patch.project} not found`);
  });

  // about.journey
  const journey = profile.about?.journey || [];
  const years = new Set();
  journey.forEach(entry => {
    const where = `profile.about.journey/${entry.year}`;
    if (!Number.isInteger(entry.year)) error(where, "year must be an integer");
    if (years.has(entry.year)) error(where, "duplicate year");
    years.add(entry.year);
    if (!entry.milestones || entry.milestones.length === 0) warn(where, "no milestones (Home row would be empty)");
    if (!entry.question) warn(where, "no question (About shows the milestones as the title)");
  });

  // about.explore
  const explore = profile.about?.explore;
  if (explore)
  {
    const ids = new Set(explore.nodes.map(n => n.id));
    if (ids.size !== explore.nodes.length) error("profile.about.explore", "duplicate node id");
    explore.nodes.forEach(n => {
      const where = `profile.about.explore/${n.id}`;
      if (n.parent && !ids.has(n.parent)) error(where, `parent ${n.parent} not found`);
      if (n.parent && (explore.nodes.find(x => x.id === n.parent)?.parent)) error(where, "only two levels (area -> topic) are drawn");
      if (n.parent && (!n.keywords || n.keywords.length === 0)) warn(where, "topic has no keywords (no related work)");
    });
    (explore.links || []).forEach(([a, b]) => {
      for (const id of [a, b]) if (!ids.has(id)) error("profile.about.explore.links", `unknown node ${id}`);
    });
  }

  (profile.experience || []).forEach(exp => {
    for (const [relKind, ids] of Object.entries(exp.related || {}))
    {
      for (const id of ids) if (!(DB[relKind] || []).some(other => other.id === id)) error(`profile.experience/${exp.org}`, `related ${relKind}/${id} not found`);
    }
  });
}

[...errors, ...warnings].forEach(line => console.log(line));
console.log(`${errors.size ? "✗" : "✓"} ${count} items, ${errors.size} errors, ${warnings.size} warnings`);
process.exit(errors.size ? 1 : 0);
