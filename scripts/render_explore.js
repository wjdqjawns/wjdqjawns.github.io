/*
File Name: ./scripts/render_explore.js
Description:
  "What I Explore" graph (About). Data: profile.about.explore { center, nodes, links }.
    - nodes without `parent` are research areas; nodes with `parent` are topics.
    - `keywords` connect a node to projects / publications (word-prefix match on title + keywords).
    - `links` = extra connections [idA, idB].
  Hover / focus a node: neighbours stay, the rest dims. Click / Enter: the panel lists related work.
  On narrow screens (and for keyboard / screen readers) the same data is a nested list.
  Needs: component.js, render_block.js, render_detail.js.
*/

const EXPLORE_COMPONENT_PATH = "/components/explore.html";
const SVG_NS = "http://www.w3.org/2000/svg";

const EXPLORE_VIEW = { w: 760, h: 500, cx: 380, cy: 250, areaR: [150, 95], topicR: [300, 190], spread: 24 };

function svgEl(name, attrs = {}, parent)
{
  const el = document.createElementNS(SVG_NS, name);
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  if (parent) parent.appendChild(el);
  return el;
}

// "Optimal Control" -> ["Optimal", "Control"]; wraps at a space once longer than 14 chars
function wrapLabel(text)
{
  if (text.length <= 14 || !text.includes(" ")) return [text];

  const words = text.split(" ");
  let best = 1, gap = Infinity;
  for (let i = 1; i < words.length; i++)
  {
    const diff = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (diff < gap) { gap = diff; best = i; }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

// positions: areas on an inner ellipse, topics on an outer one around their parent's angle
function layoutExplore(nodes)
{
  const { cx, cy, areaR, topicR, spread } = EXPLORE_VIEW;
  const areas = nodes.filter(node => !node.parent);
  const pos = {};

  areas.forEach((area, index) => {
    const angle = -Math.PI / 2 + (index / areas.length) * 2 * Math.PI;
    pos[area.id] = { x: cx + areaR[0] * Math.cos(angle), y: cy + areaR[1] * Math.sin(angle), angle };

    const children = nodes.filter(node => node.parent === area.id);
    children.forEach((child, i) => {
      const offset = children.length === 1 ? 0 : ((i / (children.length - 1)) - 0.5) * 2 * spread * Math.PI / 180;
      const a = angle + offset;
      pos[child.id] = { x: cx + topicR[0] * Math.cos(a), y: cy + topicR[1] * Math.sin(a), angle: a };
    });
  });

  return pos;
}

function nodeKeywords(node, nodes)
{
  if (node.parent) return node.keywords || [];
  return nodes.filter(child => child.parent === node.id).flatMap(child => child.keywords || []);
}

// word-prefix match: "estimation" matches "State Estimation", "ert" does not match "alert"
function matchesKeyword(text, keyword)
{
  const escaped = keyword.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}`).test(text.toLowerCase());
}

function relatedWork(node, nodes)
{
  const keywords = nodeKeywords(node, nodes);
  if (keywords.length === 0) return [];

  return ["projects", "publications"].flatMap(kind =>
    sortByDateDesc(getVisibleItems(kind))
      .filter(item => {
        const text = [item.title, ...(item.keywords || [])].join(" ");
        return keywords.some(keyword => matchesKeyword(text, keyword));
      })
      .map(item => ({ kind, item }))
  );
}

function neighborsOf(id, nodes, links)
{
  const set = new Set([id]);
  nodes.forEach(node => {
    if (node.parent === id) set.add(node.id);
    if (node.id === id && node.parent) set.add(node.parent);
  });
  links.forEach(([a, b]) => {
    if (a === id) set.add(b);
    if (b === id) set.add(a);
  });
  return set;
}

function buildExploreSvg(explore, onSelect, onHover)
{
  const { w, h, cx, cy } = EXPLORE_VIEW;
  const { nodes, links = [], center } = explore;
  const pos = layoutExplore(nodes);

  const svg = svgEl("svg", { viewBox: `0 0 ${w} ${h}`, role: "group", "aria-label": "Research map" });
  const edgeLayer = svgEl("g", { class: "gedges" }, svg);
  const nodeLayer = svgEl("g", {}, svg);
  const edges = [];

  const addEdge = (a, b, curved) => {
    const p = a === "center" ? { x: cx, y: cy } : pos[a];
    const q = pos[b];
    if (!p || !q) return;

    const d = curved
      ? `M${p.x},${p.y} Q${(p.x + q.x) / 2 + (cy - (p.y + q.y) / 2) * 0.25},${(p.y + q.y) / 2 + ((p.x + q.x) / 2 - cx) * 0.25} ${q.x},${q.y}`
      : `M${p.x},${p.y} L${q.x},${q.y}`;
    const path = svgEl("path", { d, class: curved ? "gedge gedge--link" : "gedge" }, edgeLayer);
    edges.push({ path, a, b });
  };

  nodes.filter(node => !node.parent).forEach(node => addEdge("center", node.id));
  nodes.filter(node => node.parent).forEach(node => addEdge(node.parent, node.id));
  links.forEach(([a, b]) => addEdge(a, b, true));

  const gnodes = {};
  const addNode = (id, label, x, y, kind) => {
    const g = svgEl("g", { class: `gnode gnode--${kind}`, tabindex: id === "center" ? "-1" : "0", role: "button", "data-id": id, "aria-label": label }, nodeLayer);
    const lines = wrapLabel(label);
    const width = Math.max(...lines.map(line => line.length)) * 7.2 + 24;
    const height = lines.length * 16 + 14;

    svgEl("rect", { x: x - width / 2, y: y - height / 2, width, height, rx: height / 2 }, g);
    lines.forEach((line, i) => {
      const t = svgEl("text", { x, y: y + (i - (lines.length - 1) / 2) * 16, "text-anchor": "middle", "dominant-baseline": "central" }, g);
      t.textContent = line;
    });

    gnodes[id] = g;
    return g;
  };

  addNode("center", center.name, cx, cy, "center");
  nodes.forEach(node => addNode(node.id, node.name, pos[node.id].x, pos[node.id].y, node.parent ? "topic" : "area"));

  Object.entries(gnodes).forEach(([id, g]) => {
    if (id === "center") return;
    g.addEventListener("pointerenter", () => onHover(id));
    g.addEventListener("pointerleave", () => onHover(null));
    g.addEventListener("focus", () => onHover(id));
    g.addEventListener("blur", () => onHover(null));
    g.addEventListener("click", event => { event.stopPropagation(); onSelect(id); });
    g.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect(id); }
    });
  });

  svg.addEventListener("click", () => onSelect(null));
  return { svg, gnodes, edges };
}

async function renderExplore(profile)
{
  const explore = profile.about?.explore;
  if (!explore || !explore.nodes?.length) return null;

  const fragment = await loadComponentFragment(EXPLORE_COMPONENT_PATH);
  const { element, body } = await createBlock({ title: "What I Explore" });
  element.id = "explore";

  const root = cloneItem(fragment, "explore");
  const nodes = explore.nodes;
  const links = explore.links || [];
  const byId = Object.fromEntries(nodes.map(node => [node.id, node]));

  if (explore.center.tagline) fillSlot(root, "tagline", explore.center.tagline);
  else removePart(root, "tagline");

  const panelTitle = root.querySelector('[data-slot="panel-title"]');
  const panelList = root.querySelector('[data-slot="panel-list"]');
  let selected = null;

  const showHover = id => {
    const focusId = id || selected;
    const near = focusId ? neighborsOf(focusId, nodes, links) : null;

    Object.entries(graph.gnodes).forEach(([nodeId, g]) => {
      g.classList.toggle("is-near", !!near && near.has(nodeId) && nodeId !== focusId);
      g.classList.toggle("is-dim", !!near && !near.has(nodeId) && nodeId !== "center");
      g.classList.toggle("is-selected", nodeId === selected);
    });
    graph.edges.forEach(({ path, a, b }) => {
      path.classList.toggle("is-dim", !!near && !(near.has(a) && near.has(b) && (a === focusId || b === focusId || a === "center")));
    });
  };

  const select = async id => {
    selected = id === selected ? null : id;
    showHover(null);
    panelList.textContent = "";

    if (!selected)
    {
      panelTitle.textContent = "Select a topic to see related work";
      return;
    }

    const node = byId[selected];
    const related = relatedWork(node, nodes);
    panelTitle.textContent = related.length ? `${node.name} · ${related.length}` : `${node.name} · no related work yet`;

    const itemFragment = fragment;
    related.forEach(({ kind, item }) => {
      const li = cloneItem(itemFragment, "panel-item");
      const name = li.querySelector('[data-slot="name"]');
      const href = detailUrl(kind, item);

      name.textContent = item.title;
      if (href) name.setAttribute("href", href);
      li.querySelector('[data-slot="meta"]').textContent = `${kind === "projects" ? "Project" : "Publication"} · ${formatMonth(item.date || item.period?.start)}`;
      panelList.appendChild(li);
    });
  };

  const graph = buildExploreSvg(explore, select, showHover);
  root.querySelector('[data-slot="graph"]').appendChild(graph.svg);

  // list version: mobile + keyboard / screen reader alternative
  const tree = root.querySelector('[data-slot="tree"]');
  nodes.filter(node => !node.parent).forEach(area => {
    const item = cloneItem(fragment, "tree-item");
    const button = item.querySelector('[data-slot="name"]');
    button.textContent = area.name;
    button.addEventListener("click", () => select(area.id));

    const childrenEl = item.querySelector('[data-slot="children"]');
    nodes.filter(node => node.parent === area.id).forEach(child => {
      const sub = cloneItem(fragment, "tree-item");
      const subButton = sub.querySelector('[data-slot="name"]');
      subButton.textContent = child.name;
      subButton.addEventListener("click", () => select(child.id));
      sub.querySelector('[data-slot="children"]').remove();
      childrenEl.appendChild(sub);
    });
    if (!childrenEl.children.length) childrenEl.remove();
    tree.appendChild(item);
  });

  panelTitle.textContent = "Select a topic to see related work";
  body.appendChild(root);
  return element;
}
