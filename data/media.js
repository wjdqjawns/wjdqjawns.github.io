/**
File Name: ./data/media.js
Author: Beomjun Chung
Updated: 2026-12-06

Description:
  This file contains the data for the media section of the portfolio website.
  Each media item is represented as an object with the following properties:

  """
      id: string;    // yyyy-project-source (e.g., "2026-gbsat-kari")
      type: "news" | "magazine" | "tv" | "youtube" | "other";
      selected?: boolean;  // shown on the home page (default false)

      title: string;
      source?: string;     // outlet name (e.g. "연합뉴스")
      date: string;  // "YYYY-MM"
      url: string;
      related?: Related;
  """
*/

/** @type {Media[]} */
DB.media = [
  {
    id: "2026-gbsat-kari",
    type: "youtube",
    selected: true,
    
    title: "항공우주연구원 KARI TV | [누리호5차] 대학 1학년 때 시작한 위성 개발, 이제 누리호와 우주로 🚀 | 대학연합팀 GBSAT", 
    date: "2026-09",
    url: "https://www.youtube.com/watch?v=-AmrrPdtlcI&t=3s",
    related: {
      projects: ["2022-team-gbsat"],
    }
  },
  {
    id: "2026-gbsat-ksas",
    type: "youtube",
    selected: true,
    
    title: "우주항공청 | K-우주시대를 여는 숨은 주역! 누리호 탑재 위성 ‘지비샛(GBSAT)’ 제작팀을 만나다🛰️", 
    date: "2026-09",
    url: "https://www.youtube.com/watch?v=ghQdkw-sipY",
    related: {
      projects: ["2022-team-gbsat"],
    }
  },
  { 
    id: "2026-gbsat-youquiz",
    type: "tv",
    
    title: "유퀴즈 | “위성이나 만들어볼까?” 과학고 동창 7명의 스케일 남다른 팀플🚀", 
    date: "2026-10",
    url: "https://www.youtube.com/watch?v=8FLl3O7J7cw",
    related: {
      projects: ["2022-team-gbsat"],
    }
  },
  { 
    id: "2026-gbsat-ytn",
    type: "tv",
    
    title: "YTN 사이언스 | [다큐S프라임] 대한민국, 우주로 가는 문을 열다", 
    date: "2026-11",
    url: "https://www.youtube.com/watch?v=diJ_r_dFFHE",
    related: {
      projects: ["2022-team-gbsat"],
    }
  },
  { 
    id: "2026-gbsat-yna",
    type: "news",
    
    title: "연합뉴스 | [발사D-4] 지하철로 나르던 위성, 이제 누리호 타고 우주로", 
    date: "2026-10",
    url: "https://www.yna.co.kr/view/AKR20261002166400017",
    related: {
      projects: ["2022-team-gbsat"],
    }
  },
  { 
    id: "2026-gbsat-imaeil",
    type: "news",
    
    title: "매일신문 | 살아만 있어라 기도했죠 5년간 만든 위성, 우주서 생존 신호 보냈다", 
    date: "2026-10",
    url: "https://www.imaeil.com/page/view/2026100715023418616",
    related: {
      projects: ["2022-team-gbsat"],
    }
  },
  { 
    id: "2026-gbsat-koreajoongangdaily",
    type: "news",
    
    title: "중앙데일리 | They watched Nuri launch in high school. Five years later, their own satellite was on board.", 
    date: "2026-10",
    url: "https://www.koreajoongangdaily.com/business/they-watched-nuri-launch-in-high-school-five-years-later-their-own-satellite-was-on-board/12912017",
    related: {
      projects: ["2022-team-gbsat"],
    }
  },
  { 
    id: "2026-gbsat-dongascience",
    type: "magazine",
    selected: true,
    
    title: "어린이 과학동아 | 우주로 출근 완료…위성들의 별별 사연", 
    date: "2026-11",
    url: "https://www.dongascience.com/ko/news/80941",
    related: {
      projects: ["2022-team-gbsat"],
    }
  },
];