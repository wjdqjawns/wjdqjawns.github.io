// @ts-check
/// <reference path="./types.d.ts" />
window.DB = window.DB || {};

// id = pages_detail/publications/{category}/{id}.html = assets/publications/{category}/{id}/
// id rule: YYYY-{d|i}{c|j}-venue-slug  (d/i = domestic/international, c/j = conference/journal)
// Field reference: data/types.d.ts  |  Check: node tools/check.js

const FORMAT_PUB_ASSETS = "/assets/publications/domestic/format-publication";

/** @type {Publication[]} */
DB.publications = [
  { // template — copy this block for a new publication
    id: "domestic-format-c",
    category: "domestic",
    type: "conference",
    status: "published",
    visible: false,

    title: "Format Publication (Domestic Conference)",
    authors: [
      { name: "Beomjun Chung", me: true },
      { name: "Co Author", corresponding: true },
    ],
    venue: { short: "VENUE", full: "Full Venue Name" },
    date: "2026-01",

    keywords: ["key01", "key02"],
    summary: "Format publication landing page with direct links to paper, poster, slides, code, and demo.",

    thumbnail: `${FORMAT_PUB_ASSETS}/fig/fig1.png`,
    figures: [
      { key: "arch",   src: `${FORMAT_PUB_ASSETS}/fig/fig1.png`, caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: `${FORMAT_PUB_ASSETS}/fig/fig2.png`, caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: `${FORMAT_PUB_ASSETS}/fig/fig3.png`, caption: "Figure 03. Experimental result." },
    ],

    links: {
      paper:  `${FORMAT_PUB_ASSETS}/documents/20260317_project_paper.pdf`,
      poster: `${FORMAT_PUB_ASSETS}/documents/20260317_project_poster.pdf`,
      slides: `${FORMAT_PUB_ASSETS}/documents/20260317_project_presentation.pdf`,
    },

    citation: `@inproceedings{chung2026format,
  author    = {Chung, Beomjun},
  title     = {Format Publication},
  booktitle = {Full Venue Name},
  year      = {2026}
}`,
  },
  { id: "domestic-format-j",      category: "domestic",      type: "journal",    status: "published", visible: false, title: "Format Publication (Domestic Journal)",      authors: [{ name: "Beomjun Chung", me: true }], venue: { short: "VENUE" }, date: "2026-01", keywords: [], summary: "" },
  { id: "international-format-c", category: "international", type: "conference", status: "published", visible: false, title: "Format Publication (International Conference)", authors: [{ name: "Beomjun Chung", me: true }], venue: { short: "VENUE" }, date: "2026-01", keywords: [], summary: "" },
  { id: "international-format-j", category: "international", type: "journal",    status: "published", visible: false, title: "Format Publication (International Journal)",    authors: [{ name: "Beomjun Chung", me: true }], venue: { short: "VENUE" }, date: "2026-01", keywords: [], summary: "" },

  { // 2026-dj-kitpa-medguard
    id: "2026-dj-kitpa-medguard",
    category: "domestic",
    type: "journal",
    status: "published",
    selected: true,

    title: "An End-to-End Integrated Medication Management and Drug-Drug Interaction Analysis System Based on On-Device AI and Computer Vision",
    authors: [
      { name: "Hyebin Kim" },
      { name: "Huidam Woo" },
      { name: "Beomjun Chung", me: true },
    ],
    venue: { short: "KITPA", full: "KITPA Journal", volume: "3", number: "2", pages: "304-309" },
    date: "2026-02",

    keywords: ["Polypharmacy", "Medication Management", "Optical Character Recognition (OCR)", "Drug-Drug Interaction (DDI)", "On-device AI"],
    summary: "The increasing prevalence of polypharmacy has intensified the risks of adverse drug interactions and poor medication adherence. Existing medication management systems rely on simple reminders or provide prescription OCR, DDI analysis, and medication verification as separate functions, limiting integrated medication management. This paper proposes MedGuard, an end-to-end medication management system integrating prescription OCR, DUR-based DDI analysis, and YOLOv11-based pill counting. Experimental results show that the OCR pipeline achieved an F1-score of 81.80% for medication name extraction, while the pill verification module achieved a final medication verification accuracy of 89.0%. The proposed system performs vision-based verification immediately before medication intake, contributing to safer medication management and improved adherence for patients with polypharmacy.",

    links: {
      paper:   "documents/2026_kitpa_paper.pdf",
      slides:  "documents/2026_kitpa_slide.pdf",
      website: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12936357",
    },

    related: { projects: ["2026-medguard"] },

    citation: `@article{kim2026medguard,
  title     = {An End-to-End Integrated Medication Management and Drug-Drug Interaction Analysis System Based on On-Device AI and Computer Vision},
  author    = {Kim, Hyebin and Woo, Huidam and Chung, Beomjun},
  journal   = {KITPA Journal},
  publisher = {Korea Information Technology Promotion Agency},
  volume    = {3},
  number    = {2},
  pages     = {304--309},
  year      = {2026},
  url       = {https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12936357}
}`,
  },

  { // 2025-dc-kroc-ert
    id: "2025-dc-kroc-ert",
    category: "domestic",
    type: "conference",
    status: "published",
    selected: true,

    title: "Development of ROS Compatible Compact PCB for ERT",
    authors: [
      { name: "Beomjun Chung", me: true },
      { name: "Kyungseo Park" },
    ],
    venue: { short: "KROC", full: "Korea Robotics Society Annual Conference" },
    date: "2025-01",

    keywords: ["Electrical Resistance Tomography (ERT)", "Robot Operating System (ROS)", "Physical Human-Robot Interaction (pHRI)"],
    summary: "In this study, we developed a compact and ROS-compatible board for electrical resistance tomography.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "board",   src: "fig/fig1.png", caption: "Figure 01. The developed ERT operating board." },
      { key: "pattern", src: "fig/fig2.png", caption: "Figure 02. (a) Base pattern pair, (b) Base pattern measurement results, (c) Image reconstruction." },
      { key: "ros",     src: "fig/fig3.png", caption: "Figure 03. ROS system architecture." },
    ],

    links: {
      paper:  "documents/2025_kroc_paper.pdf",
      poster: "documents/2025_kroc_poster.pdf",
    },
  },

  { // 2024-dc-ksas-gbsat — metadata TBD
    id: "2024-dc-ksas-gbsat",
    category: "domestic",
    type: "conference",
    status: "published",
    visible: false,

    title: "GBSAT (KSAS 2024)",
    authors: [{ name: "Beomjun Chung", me: true }],
    venue: { short: "KSAS" },
    date: "2024-01",

    keywords: [],
    summary: "",

    links: { paper: "documents/2024_ksas_paper.pdf" },
  },

  { // 2026-dj-jksas-gbsat — metadata TBD
    id: "2026-dj-jksas-gbsat",
    category: "domestic",
    type: "journal",
    status: "published",
    visible: false,

    title: "GBSAT (JKSAS 2026)",
    authors: [{ name: "Beomjun Chung", me: true }],
    venue: { short: "JKSAS" },
    date: "2026-01",

    keywords: [],
    summary: "",

    links: { paper: "documents/2026_jksas_paper.pdf" },
  },
];
