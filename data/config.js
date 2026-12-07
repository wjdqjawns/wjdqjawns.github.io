/** @type {Config} */
DB.config = {
  site: {
    title: "Portfolio",
    brand: "Beomjun Chung",   // text shown at the left of the header
    description: "Portfolio website of Beomjun Chung",
    url: "https://wjdqjawns.github.io",
    language: "en",
    theme: "auto",
    favicon: "/assets/common/favicon.ico",
  },

  navigation: [
    { label: "Home",          href: "/pages/home.html",            visible: true  },
    { label: "About",         href: "/pages/about.html",          visible: true  },
    { label: "Research",      href: "/pages/research.html",       visible: false },
    { label: "Projects",      href: "/pages/projects.html",       visible: true,
      children: [
        { label: "Personal",      href: "/pages/projects.html?category=personal" },
        { label: "Team",          href: "/pages/projects.html?category=team" },
      ],
    },
    { label: "Publications",  href: "/pages/publications.html",   visible: true,
      children: [
        { label: "International", href: "/pages/publications.html?category=international" },
        { label: "Domestic",      href: "/pages/publications.html?category=domestic" },
      ],
    },
    { label: "Media",         href: "/pages/media.html",          visible: true  },
    { label: "Contact",       href: "/pages/contact.html",        visible: true  },
    { label: "CV",            href: "/assets/common/resume.pdf",  visible: true  },
  ],
};