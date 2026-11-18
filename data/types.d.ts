// Editor-only type definitions for data/*.js (the browser never loads this file).
// Each data file starts with `// @ts-check`, so VS Code flags typos, wrong enum values,
// undefined identifiers (e.g. FALSE) and missing required fields before you save.
//
// Path rule for thumbnail / figures / links / demo.src:
//   "fig/fig1.png"          -> /assets/{kind}/{category}/{id}/fig/fig1.png
//   "/assets/common/x.png"  -> used as-is (starts with "/")
//   "https://..."           -> used as-is (external)

type Person = {
  name: string;
  me?: boolean;              // highlighted as yourself
  corresponding?: boolean;   // marked with *
};

type Figure = {
  key?: string;              // referenced from HTML: <div class="figure-group" data-figs="arch,result">
  src: string;
  caption?: string;
};

type Links = {
  paper?: string;
  poster?: string;
  slides?: string;
  code?: string;
  website?: string;
};

type Demo = {
  type: "youtube" | "video"; // youtube: watch / youtu.be URL, video: mp4 file
  src: string;
};

type Related = {
  projects?: string[];       // ids in DB.projects
  publications?: string[];   // ids in DB.publications
};

type BaseItem = {
  id: string;                // = detail HTML file name = asset folder name (lowercase, digits, "-")
  title: string;
  summary: string;
  keywords: string[];

  selected?: boolean;        // shown on the home page (default false)
  visible?: boolean;         // shown in lists (default true) — NOT private, the data file is public
  detail?: boolean;          // has a detail page (default true)

  thumbnail?: string;
  figures?: Figure[];
  links?: Links;
  demo?: Demo;
  citation?: string;         // BibTeX
  related?: Related;
};

type Project = BaseItem & {
  category: "personal" | "team";
  members: Person[];
  organization?: string;
  role?: string;
  period: { start: string; end: string | null };   // "YYYY-MM", end null = ongoing
};

type Publication = BaseItem & {
  category: "domestic" | "international";
  type: "conference" | "journal";
  status: "published" | "accepted" | "in-review";
  authors: Person[];
  venue: { short: string; full?: string; volume?: string; number?: string; pages?: string };
  date: string;              // "YYYY-MM"
};

declare var DB: {
  projects?: Project[];
  publications?: Publication[];
};
