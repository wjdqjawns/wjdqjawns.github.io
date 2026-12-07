/**
File Name: ./data/publications.js
Author: Beomjun Chung
Updated: 2026-12-06

Description:
  This file contains the data for the publications section of the portfolio website.
  Each publication is represented as an object with the following properties:

  """
      id: string; // yyyy-type(domestic and journal -> dj)-venue-name (e.g. "2026-dj-kitpa-medguard")
      category: "domestic" | "international";
      type: "conference" | "journal" | "patent";

      selected?: boolean;     // shown on the home page (default false)
      visible?: boolean;      // shown in lists (default true) — NOT private, the data file is public
      
      title: string;
      authors: Person[]; // [ { name: "first author", me: boolean }, { name: "Co Author", corresponding: boolean }, ],
      venue?: {
        publisher: string;    // publisher (e.g., "IEEE", "ACM", "Springer")
        name: string;         // journal or conference name (e.g., "IEEE Transactions on Robotics", "ICRA")
        volume?: string;
        number?: string;
        pages?: string;
      };
      patent?: {
        number?: string;      // patent number
        country?: string;
        status?: "filed" | "published" | "granted";
      };
      url?: string;           // URL to the publication page
      date: string;           // "YYYY-MM"

      keywords: string[];
      summary: string;
      
      thumbnail: string;      // relative path to the thumbnail image
      figures: Figure[];
      video?: Video[];        // relative path to the video file
      assets?: Assets;

      citation?: string;  
  """
*/

/** @type {Publication[]} */
DB.publications = [
  /** Domestic Conference */
  { // 2025-dc-kroc-ert
    id: "2025-dc-kroc-ert",
    category: "domestic",
    type: "conference",

    selected: true,
    visible: true,

    title: "Development of ROS Compatible Compact PCB for ERT",
    authors: [
      { name: "Chung B.", me: true },
      { name: "Park K.", corresponding: true },
    ],
    venue: {
      publisher: "Korea Robotics Society",
      name: "The 20th Korea Robotics Society Annual Conference (KROC 2025)",
      format: "poster",
    },
    date: "2025-02",

    keywords: ["Electrical Resistance Tomography (ERT)", "Robot Operating System (ROS)", "Physical Human-Robot Interaction (pHRI)"],
    summary: "In this study, we developed a compact and ROS-compatible board for electrical resistance tomography.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "board",   src: "fig/fig1.png", caption: "Figure 01. The developed ERT operating board." },
      { key: "pattern", src: "fig/fig2.png", caption: "Figure 02. (a) Base pattern pair, (b) Base pattern measurement results, (c) Image reconstruction." },
      { key: "ros",     src: "fig/fig3.png", caption: "Figure 03. ROS system architecture." },
    ],

    assets: {
      paper:  "documents/2025_kroc_paper.pdf",
      poster: "documents/2025_kroc_poster.pdf",
    },
  },

  { // 2024-dc-ksas-gbsat
    id: "2024-dc-ksas-gbsat",
    category: "domestic",
    type: "conference",

    selected: false,
    visible: true,

    title: "CubeSat On-Board Computer Design Based On Commercial Development Board",
    authors: [
      { name: "Lee, J.", me: false },
      { name: "Lee, S.", me: false },
      { name: "Chung, B.", me: true },
      { name: "Yang, J.", me: false },
      { name: "Jang, J.", me: false },
      { name: "Yoon, H.", corresponding: true },
    ],
    
    venue: {
      publisher: "The Korean Society for Aeronautical & Space Sciences",
      name: "한국항공우주학회 학술발표회 초록집",
      format: "oral",
      pages: "780-781",
    },
    date: "2024-11",

    keywords: ["CubeSat", "On-Board Computer", "Commercual Development Board", "Arduino", "Thermal Cycling Test"],
    summary: "Development and integration of an Arduino-based On-Board Computer (OBC) for the 3U CubeSat GBSAT, designed for high-energy proton flux observation in low Earth orbit.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "configuration",   src: "fig/fig1.png", caption: "Figure 01. Initial Configuration of the OBC" },
      { key: "test_profile",   src: "fig/fig2.png", caption: "Figure 02. Time-temperature Profile of the 5th Thermal Cycling Test" },
      { key: "test_scene", src: "fig/fig3.png", caption: "Figure 03. Process Scene of the 5th Thermal Cycling Test." },
    ],
  
    assets: {
      paper: "documents/2024_ksas_paper.pdf",
    },

    citation: "@inproceedings__a1___2024 address=, title=CubeSat On-Board Computer Design Based On Commercial Development Board, volume=, url=, DOI= number=, booktitle=한국항공우주학회 학술발표회 초록집, publisher=The Korean Society for Aeronautical & Space Sciences, author=Lee, Jemin, Lee, Sanghun, Chung, Beomjun, Yang, Junyoung, Jang, Jaehun and Yoon, Hyosang year=2024, month=2024, pages=780-781",
  },

  /** Domestic Journal */
  { // 2026-dj-kitpa-medguard
      id: "2026-dj-kitpa-medguard",
      category: "domestic",
      type: "journal",

      selected: true,
      visible: true,

      title: "An End-to-End Integrated Medication Management and Drug-Drug Interaction Analysis System Based on On-Device AI and Computer Vision",
      authors: [
        { name: "Kim H.", me: false },
        { name: "Woo H.", me: false },
        { name: "Chung B.", me: true },
      ],
      venue: {
        publisher: "Korea Information Technology Promotion Agency",
        name: "KITPA Journal",
        volume: "3",
        number: "2",
        pages: "304-309",
      },
      date: "2026-09",

      keywords: ["Polypharmacy", "Medication Management", "Optical Character Recognition (OCR)", "Drug-Drug Interaction (DDI)", "On-device AI"],
      summary: "Development of MedGuard, an integrated medication management system combining prescription OCR, DUR-based drug interaction analysis, and YOLOv11-based pill verification to improve medication safety and adherence.",

      thumbnail: "fig/fig1.png",
      figures: [
        { key: "arch",   src: "fig/fig1.png", caption: "Figure 01. System architecture of MedGuard." },
        { key: "impl",   src: "fig/fig2.png", caption: "Figure 02. Main implementation or result figure." },
        { key: "result", src: "fig/fig3.png", caption: "Figure 03. Experimental result." },
      ],

      assets: {
        paper:   "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12936357",
        slides:  "documents/2026_kitpa_slide.pdf",
        code: "https://github.com/wjdqjawns/pill_count_personal_2026S",
      },

      citation: `@article__a1___2026 address=, title=An End-to-End Integrated Medication Management and Drug-Drug Interaction Analysis System Based on On-Device AI and Computer Vision, volume=3, url=, DOI= number=2, journal=한국정보기술진흥원 학술지, publisher=한국정보기술진흥원, author=Kim, Hyebin, Woo, Huidam and Jeong, Beomjun year=2026, month=2026, pages=304-309`,
  },

  { // 2026-dj-jksas-gbsat
    id: "2026-dj-jksas-gbsat",
    category: "domestic",
    type: "journal",

    selected: true,
    visible: true,

    title: "CubeSat On-Board Computer Design Based On Commercial Development Board",
    authors: [
      { name: "Lee, J.", me: false },
      { name: "Lee, S.", me: false },
      { name: "Chung, B.", me: true },
      { name: "Yang, J.", me: false },
      { name: "Jang, J.", me: false },
      { name: "Yoon, H.", corresponding: true },
    ],

    venue: {
      publisher: "The Korean Society for Aeronautical & Space Sciences",
      name: "Journal of the Korean Society for Aeronautical & Space Sciences",
      volume: "54",
      doi: "10.5139/JKSAS.2026.54.4.431",
      number: "4",
      pages: "431-438",
    },
    date: "2026-04",

    keywords: ["CubeSat", "On-Board Computer", "Commercual Development Board", "Arduino", "Thermal Cycling Test"],
    summary: "Development of a scalable and compatible Arduino-based OBC for the 3U GBSAT CubeSat, with board-level modifications to improve reliability under low-temperature conditions.",

    thumbnail: "fig/fig1.png",
    figures: [
      { key: "configuration",   src: "fig/fig1.png", caption: "Figure 01. Initial Configuration of the OBC" },
      { key: "test_profile",   src: "fig/fig2.png", caption: "Figure 02. Time-temperature Profile of the 5th Thermal Cycling Test" },
      { key: "test_scene", src: "fig/fig3.png", caption: "Figure 03. Process Scene of the 5th Thermal Cycling Test." },
    ],
  
    assets: {
      paper: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12726731",
    },

    citation: `@article__a1___2026 address=, title=CubeSat On-Board Computer Design Based On Commercial Development Board, volume=54, url=, DOI=10.5139/JKSAS.2026.54.4.431 number=4, journal=Journal of the Korean Society for Aeronautical & Space Sciences, publisher=The Korean Society for Aeronautical & Space Sciences, author=Lee, Jemin, Lee, Sanghun, Chung, Beomjun, Yang, Junyoung, Jang, Jaehun and Yoon, Hyosang year=2026, month=2026, pages=431-438`
  },

  /** International Conference */

  /** International Journal */

  /** Patent */
];