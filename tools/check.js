// Data consistency check for data/projects.js and data/publications.js
// Usage: node tools/check.js
//
// id = pages_detail/{kind}/{category}/{id}.html = assets/{kind}/{category}/{id}/
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const KINDS = ["projects", "publications"];
const ENUMS = {
  projects:     { category: ["personal", "team"] },
  publications: { category: ["domestic", "international"], type: ["conference", "journal"], status: ["published", "accepted", "in-review"] },
};
const REQUIRED = {
  projects:     ["id", "category", "title", "members", "period", "summary", "keywords"],
  publications: ["id", "category", "type", "status", "title", "authors", "venue", "date", "summary", "keywords"],
};
const PLACEHOLDERS = ["sdfsdf", "\"Test\"", "format-project", "format-publication"];

const errors = [];
const warnings = [];
const error = (where, msg) => errors.push(`✗ ${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`! ${where}: ${msg}`);

// load browser data files the same way the page does
const context = { window: {}, console };
context.window = context;
vm.createContext(context);

for (const kind of KINDS)
{
  const file = path.join(ROOT, "data", `${kind}.js`);
  try
  {
    vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
  }
  catch (e)
  {
    error(`data/${kind}.js`, `failed to load — ${e.message}`);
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
  if (url && !fs.existsSync(path.join(ROOT, url))) error(where, `file not found ${url}`);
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
      item.demo && item.demo.type === "video" ? item.demo.src : null,
      ...(item.figures || []).map(f => f.src),
      ...Object.values(item.links || {}),
    ].filter(Boolean);

    for (const p of paths) checkFile(where, assetUrl(kind, item, p));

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

[...errors, ...warnings].forEach(line => console.log(line));
console.log(`${errors.length ? "✗" : "✓"} ${count} items, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
