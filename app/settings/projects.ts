export interface EntryProject {
  slug: string;
  title: string;
  company: string;
  date: string;
  scopes: string;
  description: string;
  ctaLabel: string;
  ctaLink?: string;
  imageSrc: string;
  imageAlt: string;
  /** Position in Selected Work on the homepage, 1 first. */
  homeOrder: number;
  /** Pills on the homepage card (scope and tools). Defaults to the scopes, then the stack. */
  cardTags?: string[];
  /** Side project shown in the "More Work" gray-card section instead of Selected Work. */
  isSideProject?: boolean;
  /** Case study video in public/, named after the page (/videos/<page>.mp4). */
  caseStudyVideo?: string;
  previewTitle?: string;
  previewIntro?: string[];
  previewCaseStudyLink?: string;
  previewClient?: string;
  previewTeam?: string[];
  previewRole?: string[];
  previewScope?: string[];
  previewStack?: string[];
}

export const projects: EntryProject[] = [
  {
    slug: "holoffice",
    homeOrder: 3,
    cardTags: ["Product Design", "Figma", "After Effect", "3D"],
    title: "Designing Human Remote Collaboration",
    company: "Holoffice",
    date: "2021–2024",
    scopes: "Branding · Product Design",
    description:
      "Holoffice is a virtual workspace that recreates\nthe social dynamics of a physical office for remote teams\nthrough shared digital spaces.",
    ctaLabel: "Read case study →",
    ctaLink: "/projects/holoffice",
    caseStudyVideo: "/videos/holoffice.mp4",
    imageSrc: "/images/projects/holoffice/holoffice-thumbnail.png",
    imageAlt: "Project thumbnail",

    previewIntro: [
      "Holoffice is a virtual workspace that recreates the social dynamics of a physical office for remote teams through shared digital spaces.",
      "Partnering with the CEO and engineers, I translated user research into user journeys, product features, and prototypes that emphasized collective awareness and cross-team collaboration.",
    ],
    previewCaseStudyLink: "/projects/holoffice",
    previewTeam: [
      "1 CEO", 
      "3 Engineers", 
      "1 Designer (me)"
    ],
    previewRole: [
      "Product designer",
      "3D designer",
      "UX/UI designer",
      "Brand designer",
    ],
    previewScope: ["Owned branding and UX design for Holoffice"],
    previewStack: [
      "Holoffice", 
      "Jira", 
      "Figma", 
      "Wordpress", 
      "After Effect", 
      "Blender"
    ],
  },
  {
    slug: "debby-drago",
    homeOrder: 4,
    title: "Crafting an Artist’s E-Commerce",
    company: "Debby Drago",
    date: "2022–Present",
    scopes: "Branding · E-Commerce",
    description:
      "Debby Drago is an independent artist creating\nhandmade dragons, jewelry, and collectible pieces\nfor an international audience.",
    ctaLabel: "Read case study →",
    ctaLink: "/projects/debbydrago",
    imageSrc: "/images/projects/debby/debby-thumbnail.png",
    imageAlt: "Project thumbnail",

    previewIntro: [
      "Debby Drago is an independent artist creating handmade dragons, jewelry, and collectible pieces for an international audience.",
      "Working closely with the artist, I developed the brand identity, the online store and the product presentation that turned a long-time hobby into a structured business.",
    ],
    previewCaseStudyLink: "/projects/debbydrago",
    previewTeam: [
      "1 Artist",
      "1 Designer (me)"
    ],
    previewRole: ["Brand designer", "E-commerce designer"],
    previewScope: ["Create brand identity", "and build online store"],
    previewStack: [
      "Figma",
      "Shopify"
    ],
  },
  {
    slug: "seve",
    homeOrder: 2,
    cardTags: ["Product Design", "Figma"],
    title: "Simplifying Fashion Project Management",
    company: "Sève",
    date: "2021–2023",
    scopes: "Product Design",
    description:
      "Sève is a SaaS platform that helps fashion stylists\nmanage the logistics behind their work,\nfrom garment loans to brand contacts and returns.",
    ctaLabel: "Read case study →",
    ctaLink: "/projects/seve",
    caseStudyVideo: "/videos/seve.mp4",
    imageSrc: "/images/projects/seve/seve-thumbnail.png",
    imageAlt: "Project thumbnail",

    previewIntro: [
      "Sève is a SaaS platform that helps fashion stylists manage the logistics behind their work, from garment loans to brand contacts and returns.",
      "Working alongside the founders, I translated user research into intuitive workflows, user journeys, wireframes, and interactive prototypes that streamlined day-to-day operations for an early-stage startup.",
    ],
    previewCaseStudyLink: "/projects/seve",
    previewTeam: [
      "2 Co-Founders", 
      "1 Designer (me)"
    ],
    previewRole: ["Product design consultant"],
    previewScope: ["Review user flows", "and build new UX paths."],
    previewStack: [
      "Figma",
      "Bubble.io"
      ],
  },
  {
    slug: "armoni",
    homeOrder: 1,
    cardTags: ["Product Design", "Business Management", "Figma", "Excel"],
    title: "Designing for Faster Emergency Decisions",
    company: "ARMoni",
    date: "2024–2025",
    scopes: "Product Design · Business Management",
    description:
      "ARMoni is a decision making platform that helps\nemergency dispatch operators take important decisions\nin critical situations by sharing key information in real-time.",
    ctaLabel: "Read case study →",
    ctaLink: "/projects/armoni",
    imageSrc: "/images/projects/armoni/armoni-thumbnail.png",
    imageAlt: "Project thumbnail",
    
    previewIntro: [
      "ARMoni is a decision making platform that helps emergency dispatch operators take important decisions in critical situations by sharing key information in real-time.",
      "As CPO, I defined the product vision, strategy, and set the building foundations.",
    ],
    previewCaseStudyLink: "/projects/armoni",
    previewTeam: ["3 Co-Founders (me → CPO)"],
    previewRole: [
      "Product vision",
      "Product engineering",
      "Business management",
      "UX-UI designer",
    ],
    previewScope: ["Create a meaningful product."],
    previewStack: [
      "Figma", 
      "Excel", 
      "Cursor"
    ],
  },
  {
    slug: "nozaiko",
    homeOrder: 5,
    isSideProject: true,
    title: "Making Stock Feel Obvious",
    company: "Nozaiko",
    date: "2026",
    scopes: "Product Design · Development",
    description:
      "Nozaiko is a small inventory workspace for teams\nthat need to know what they have, what is running\nlow, and who changed what — without a spreadsheet.",
    ctaLabel: "Preview case study →",
    ctaLink: "/projects/nozaiko",
    imageSrc: "/images/projects/nozaiko/nozaiko-thumbnail.svg",
    imageAlt: "Nozaiko placeholder visual",

    previewIntro: [
      "Nozaiko is a multi-user inventory app for small teams: items, quantities, low-stock alerts and an activity trail, designed to work as well on a phone as on a laptop.",
      "I designed and built the first version end to end — data model, flows, interface and the installable PWA — as a solo side project.",
    ],
    previewCaseStudyLink: "/projects/nozaiko",
    previewTeam: ["Solo project"],
    previewRole: ["Product designer", "Developer"],
    previewScope: ["Design and build a multi-user inventory app"],
    previewStack: ["Next.js", "Supabase", "Tailwind CSS"],
  },
  {
    slug: "nippit",
    homeOrder: 6,
    isSideProject: true,
    title: "A Studio Desk for Digital Music",
    company: "Nippit",
    date: "2026",
    scopes: "Product Design · Development",
    description:
      "Nippit is a desktop music library that turns a\nfolder of downloads into a tidy archive: trim,\ntag, sort by tempo, and export playlists.",
    ctaLabel: "Preview case study →",
    ctaLink: "/projects/nippit",
    imageSrc: "/images/projects/nippit/nippit-thumbnail.svg",
    imageAlt: "Nippit placeholder visual",

    previewIntro: [
      "Nippit is a single-user desktop app for collecting music from YouTube, trimming intros and outros, fixing tags with AI help, measuring BPM and building tempo-ordered playlists.",
      "It is a personal tool built around a keyboard-heavy workflow: bulk downloads, a waveform trimmer, and plain JSON data that stays next to the music.",
    ],
    previewCaseStudyLink: "/projects/nippit",
    previewTeam: ["Solo project"],
    previewRole: ["Product designer", "Developer"],
    previewScope: ["Design and build a personal music library tool"],
    previewStack: ["HTML", "CSS", "JavaScript", "yt-dlp", "FFmpeg"],
  },
  {
    slug: "tastd",
    homeOrder: 7,
    isSideProject: true,
    title: "A City Kept Like a Stamp Collection",
    company: "TASTd",
    date: "2026",
    scopes: "Product Design · Mobile Development",
    description:
      "TASTd is a city-exploration app: stamp the places\nyou love, build a personal map, and see what your\ncircle is discovering.",
    ctaLabel: "Preview case study →",
    ctaLink: "/projects/tastd",
    imageSrc: "/images/projects/tastd/tastd-thumbnail.svg",
    imageAlt: "TASTd placeholder visual",

    previewIntro: [
      "TASTd is a personal map of the places you have been: save and stamp them, group them into themed collections, and follow what friends are finding.",
      "It ships as an iOS app in SwiftUI and an Android app in Flutter, sharing one Supabase backend and localized in five languages.",
    ],
    previewCaseStudyLink: "/projects/tastd",
    previewTeam: ["Solo project"],
    previewRole: ["Product designer", "Mobile developer"],
    previewScope: ["Design and build a cross-platform city-exploration app"],
    previewStack: ["SwiftUI", "Flutter", "Supabase", "Mapbox"],
  },
  {
    slug: "tree-of-chess",
    homeOrder: 8,
    isSideProject: true,
    title: "Seeing Chess Openings as a Tree",
    company: "Tree of Chess",
    date: "2026",
    scopes: "Data Visualization · Product Design",
    description:
      "Tree of Chess turns PGN collections into a\nnavigable 3D map of openings, with the games\nand stats behind every move.",
    ctaLabel: "Preview case study →",
    ctaLink: "/projects/tree-of-chess",
    imageSrc: "/images/projects/tree-of-chess/tree-of-chess-thumbnail.svg",
    imageAlt: "Tree of Chess placeholder visual",

    previewIntro: [
      "Tree of Chess turns a collection of PGN games into an interactive 3D tree: each move is a node, each branch an opening, and every node carries the games and statistics behind it.",
      "Built as a prototype to explore how chess players read opening data — a three-dimensional graph, filters, and a dashboard for the selected move.",
    ],
    previewCaseStudyLink: "/projects/tree-of-chess",
    previewTeam: ["Solo project"],
    previewRole: ["Product designer", "Developer"],
    previewScope: ["Design and build an opening-analysis prototype"],
    previewStack: ["Nuxt 4", "Three.js", "chess.js", "PostgreSQL"],
  },
];

export function getProject(slug: string): EntryProject | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The project whose case study lives at /projects/<page> (its `ctaLink`). */
export function getProjectByPage(page: string): EntryProject | undefined {
  return projects.find((p) => p.ctaLink === `/projects/${page}`);
}
