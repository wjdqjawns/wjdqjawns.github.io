// @ts-check
/// <reference path="./types.d.ts" />
window.DB = window.DB || {};

// id = pages_detail/projects/{category}/{id}.html = assets/projects/{category}/{id}/
// Field reference: data/types.d.ts  |  Check: node tools/check.js

/** @type {Project[]} */
DB.projects = [
  { // template — copy this block for a new project
    id: "project-multi-format",
    category: "personal",
    visible: false,

    title: "Format Project",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: "Organization",
    role: "Role",
    period: { start: "2026-01", end: "2026-12" },

    keywords: ["key01", "key02"],
    summary: "One-line summary of the project.",

    thumbnail: "/assets/projects/personal/format-project/fig/fig1.png",
    figures: [
      { key: "arch",   src: "/assets/projects/personal/format-project/fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "/assets/projects/personal/format-project/fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "/assets/projects/personal/format-project/fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],

    links: {
      paper:  "/assets/projects/personal/format-project/documents/20260317_project_paper.pdf",
      poster: "/assets/projects/personal/format-project/documents/20260317_project_poster.pdf",
      slides: "/assets/projects/personal/format-project/documents/20260317_project_presentation.pdf",
      code:   "https://github.com/wjdqjawns/f1tenth_rl_personal_2026",
    },
    demo: { type: "youtube", src: "https://www.youtube.com/watch?v=bEWrhnyPSZs" },

    citation: `@misc{chung2026formatproject,
  author       = {Beomjun Chung},
  title        = {Format Project},
  year         = {2026},
  howpublished = {Personal portfolio project}
}`,
  },

  { // thermoviz
    id: "2026-thermoviz",
    category: "personal",
    selected: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    period: { start: "2026-01", end: null },

    keywords: ["STM32", "FreeRTOS", "USB CDC", "CAN"],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],

    links: {
      paper:  "documents/20260317_project_paper.pdf",
      poster: "documents/20260317_project_poster.pdf",
      slides: "documents/20260317_project_presentation.pdf",
    },
  },

  { // spacedyn
    id: "2026-spacedyn",
    category: "personal",
    selected: true,

    title: "SpaceDyn",
    members: [{ name: "Beomjun Chung", me: true }],
    period: { start: "2026-01", end: null },

    keywords: [],
    summary: "",
  },

  { // residual rl — content TBD
    id: "2026-residualrl",
    category: "personal",
    visible: false,

    title: "Residual RL",
    members: [{ name: "Beomjun Chung", me: true }],
    period: { start: "2026-01", end: null },

    keywords: [],
    summary: "",
  },

  { // matlab thermal — content TBD
    id: "2024-matlabthermal",
    category: "personal",
    visible: false,

    title: "MATLAB Thermal",
    members: [{ name: "Beomjun Chung", me: true }],
    period: { start: "2024-01", end: "2024-12" },

    keywords: [],
    summary: "",
  },

  { // medguard
    id: "2026-medguard",
    category: "team",

    title: "MedGuard",
    members: [
      { name: "Hyebin Kim" },
      { name: "Huidam Woo" },
      { name: "Beomjun Chung", me: true },
    ],
    period: { start: "2025-09", end: "2026-02" },

    keywords: ["Medication Management", "OCR", "DDI", "YOLOv11", "On-device AI"],
    summary: "End-to-end medication management system integrating prescription OCR, DUR-based drug-drug interaction analysis, and YOLOv11-based pill counting.",

    related: { publications: ["2026-dj-kitpa-medguard"] },
  },

  { // assistance — content TBD
    id: "2025-assistance",
    category: "team",
    visible: false,

    title: "Assistance",
    members: [{ name: "Beomjun Chung", me: true }],
    period: { start: "2025-01", end: "2025-12" },

    keywords: [],
    summary: "",
  },
];
