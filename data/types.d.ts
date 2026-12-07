/* 
File Name: ./data/types.d.ts
Author: Beomjun Chung
Updated: 2026-11-30

Description:
  This file defines the data types used in the database for the protfolio website.
*/

type Related = {
    projects?: string[];      // IDs in DB.projects
    publications?: string[];  // IDs in DB.publications
};

type NavItem = {
  label: "Home" | "About" | "Research" | "Projects" | "Publications" | "Media" | "Contact" | "CV";
  href: string;
  visible: boolean;
  children?: { label: string; href: string }[];  // dropdown items
};

type About = {
  journey: { year: number; events: string[]; question?: string }[];
  explore?: {
    center: string;
    tagline?: string;
    methods: { name: string; detail?: string; links?: string[] }[];  // links = names in fields
    fields: { name: string; detail?: string }[];
  };
  beyond?: { title: string; text: string }[];
};

type Education = {
  institution: string;
  degree: string;
  period: {start: number; end: number | null};
}

type Experience = {
  type: "undergraduate_researcher" | "internship" | "startup" | "team" | "other";
  title: string;
  org: string;
  period: {start: number; end: number | null};
  description?: string;
  location?: string;
  link?: string;
  related?: Related;
}

type Award = {
  title: string;
  issuer: string;
  category: "competition" | "academic" | "scholarship" | "other";
    // Competition	공모전·경진대회 수상	금상, 은상, 우수상
    // Academic	학술 활동 관련 수상	학술대회 우수논문상
    // Scholarship	장학금	성적우수장학금, 연구장학금
    // Other	기타 수상 및 선정	특별상, 공로상 등
  date: number; // YYYYMMDD
  image?: string;
  related?: Related;
}

type Certification = {
    type: "language" | "certification" | "course";
    title: string;
    issuer: string;
    date: number; // YYYYMMDD
    image?: string;

    // Language test
    score?: number;

    // Certificate
    credential_url?: string;
};

type Course = {
  title: string;
  code: string;
  category: "bs" | "me" | "ee" | "cse" | "rs" | "intern" | "etc";
  year: number;
  term: 1 | 2 | 3 | 4; // 1 = Spring, 2 = Summer, 3 = Fall, 4 = Winter
  credits: number;
  gpa: number | null;
}

type Person = {
  name: string;
  me?: boolean;              // highlighted as yourself
  corresponding?: boolean;   // marked with *
};

type Figure = {
  key?: string;
  src: string;
  caption?: string;
}

type Video = {
  type: "youtube" | "file"; // youtube: watch / youtu.be URL, file: mp4 file
  src: string;
};

type Assets = {
  report?: string;   // report PDF file
  paper?: string;    // url to the published paper
  arxiv?: string;    // arxiv url to the preprint paper
  poster?: string;   // poster using the conference
  slides?: string;   // relative path to the slides PDF file
  website?: string;  // URL to the project website for demo and explanation
  code?: string;     // URL to the code repository (e.g., GitHub)
}


/**
 * Database Entity Types Defintion - Top-level types representing the main entities of the database.
*/
type Config = {
  site: {
    title: string;
    brand?: string;        // header text (falls back to title)
    description?: string;
    url?: string;
    language?: string;     // e.g., "en", "ko"
    theme?: "light" | "dark" | "auto";
    favicon?: string;
  };

  navigation: NavItem[];
};

type Profile = {
  name: string;
  image: string;
  cv: string;

  introduction: {short: string; long?: string};
  contact: {email?: string; website?: string; github?: string; scholar?: string; linkedin?: string};
  research: {interests: string[]; focus?: string, statement?: string};
  about?: About;
  education: Education[];
  experience: Experience[];
  skills: { name: string; skills: string[] }[];
  awards: Award[];
  certifications: Certification[];
  courses: { year: number; courses: Course[] }[];
};

type Project = {
  id: string;
  category: "personal" | "team";

  selected: boolean;                              // shown on the home page (default false)
  visible: boolean;                               // shown in lists (default true) — NOT private, the data file is public

  title: string;
  members: Person[];                              // { name: "Beomjun Chung", me: true } | { name: "Coperator", corresponding: true }
  organization?: string | null;                   // null = no organization
  period: { start: string; end: string | null };  // YYYYMM, end null = ongoing
  related?: Related;

  keywords: string[];
  summary: string;

  thumbnail: string;      // relative path to the thumbnail image
  figures: Figure[];
  video?: Video[];        // YouTube URL or relative path to the video file
  assets?: Assets;
};

type Publication = {
  id: string;             // yyyy-type-venue-name
  category: "domestic" | "international";
  type: "conference" | "journal" | "patent";

  selected?: boolean;     // shown on the home page (default false)
  visible?: boolean;      // shown in lists (default true) — NOT private, the data file is public
  
  title: string;
  authors: Person[];

  venue?: {
    publisher?: string;    // publisher (e.g., "IEEE", "ACM", "Springer")
    name?: string;         // journal or conference name (e.g., "IEEE Transactions on Robotics", "ICRA")
    format?: "oral" | "poster" | "demo" | "workshop" | "competition" | "other";
    volume?: string;
    doi?: string;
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
  
  thumbnail?: string;      // relative path to the thumbnail image
  figures?: Figure[];
  video?: Video[];        // relative path to the video file
  assets?: Assets;
    // report?: string;   // report PDF file
    // paper?: string;    // url to the published paper
    // arxiv?: string;    // arxiv url to the preprint paper
    // poster?: string;   // poster using the conference
    // slides?: string;   // relative path to the slides PDF file
    // website?: string;  // URL to the project website for demo and explanation
    // code?: string;     // URL to the code repository (e.g., GitHub)

  citation?: string;
};

type Media = {
  id: string; // yyyy-project-podcase
  type: "news" | "magazine" | "tv" | "youtube" | "other";

  title: string;
  date: string;           // "YYYY-MM"
  url: string;
  related?: Related;
};

/** Database structure */
declare var DB: {
  config?: Config;
  profile?: Profile;
  projects?: Project[];
  publications?: Publication[];
  media?: Media[];
};