/** 
File Name: ./data/projects.js
Author: Beomjun Chung
Updated: 2026-12-06

Description:
  This file contains the data for the projects section of the portfolio website.
  Each project is represented as an object with the following properties:

  """
      id: string; // YYYY-category-name (e.g., "2026-personal-thermoviz")
      category: "personal" | "team";

      selected: boolean; // shown on the home page (default false)
      visible: boolean; // shown in lists (default true) — NOT private, the data file is public

      title: string;
      members: Person[];                              // { name: "Beomjun Chung", me: true } | { name: "Coperator", corresponding: true }
      organization?: string | null;                   // null = no organization
      period: { start: string; end: string | null };  // YYYYMM, end null = ongoing
      related?: Related;

      keywords: string[]; // ["key01", "key02"],
      summary: string; // "One-line summary of the project.",

      thumbnail: string;      // relative path to the thumbnail image
      figures: Figure[]; // [{ key: "fig-key", src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." }, ...]
      video?: Video[];   // { type: "youtube" | "file" , src: "https://www.youtube.com/watch?v=bEWrhnyPSZs" }
      assets?: Assets;   // report | paper | arxiv | poster | slides | website | code | code
  """
*/

/** @type {Project[]} */
DB.projects = [
  // 2022
  { // 2026-thermoviz
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2022-gbsat",
    category: "team",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2022-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-team-spacedyn",
    category: "team",

    selected: true,
    visible: true,

    title: "SpaceDyn",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-02", end: "2026-10" },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  // 2023
  { // 2026-thermoviz
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  // 2024
  { // 2026-thermoviz
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  // 2025
  { // 2026-thermoviz
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  // 2026
  { // 2026-thermoviz
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },

  { // 2026-spacedyn
    id: "2026-thermoviz",
    category: "personal",

    selected: true,
    visible: true,

    title: "ThermoViz",
    members: [{ name: "Beomjun Chung", me: true }],
    organization: null,
    period: { start: "2026-01", end: null },
    // related: { publications: [] },

    keywords: ["Thermal Analysis", "Siemens NX", "CAE", ""],
    summary: "Structured relay architecture for USB, UART, and CAN with task-based routing and packet parsing.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. Concept or architecture figure." },
      { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
      { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
    ],
    video: [
      { type: "youtube", src: "" }
    ],
    assets: {
      paper:  "documents/20260317_project_paper.pdf",
      code: "",
    },
  },
];