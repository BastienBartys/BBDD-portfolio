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
  previewTitle?: string;
  previewIntro?: string[];
  previewCaseStudyLink?: string;
  previewClient?: string;
  previewTeam?: string[];
  previewRole?: string[];
  previewScope?: string[];
  previewStack?: string[];
}

export const previewTemplateProject: EntryProject = {
  slug: "case-study-preview-template",
  title: "Template project",
  company: "Client name",
  date: "20XX–20XX",
  scopes: "Product Design",
  description:
    "Short project summary. Describe the context, the challenge, and the outcome in two or three sentences.",
  ctaLabel: "Read case study →",
  imageSrc: "/images/alt.jpg",
  imageAlt: "Project thumbnail",
  previewTitle: "Project name",
  previewIntro: [
    "Short project summary. Describe the context, the challenge, and the outcome in two or three sentences.",
  ],
  previewCaseStudyLink: "/case-study-template",
  previewTeam: ["1 Product manager", "2 Engineers", "1 Designer (me)"],
  previewRole: ["Product designer", "UX/UI designer"],
  previewScope: ["End-to-end product design"],
  previewStack: ["Figma", "Tool name", "Tool name"],
};

export const projects: EntryProject[] = [
  {
    slug: "holoffice",
    title: "Designing Human Remote Collaboration",
    company: "Holoffice",
    date: "2021–2024",
    scopes: "Branding · Product Design",
    description:
      "Holoffice is a virtual workspace designed to recreate\nthe social dynamics of a physical office for remote teams\nthrough shared digital spaces.",
    ctaLabel: "Read case study →",
    ctaLink: "/projects/holoffice",
    imageSrc: "/images/projects/holoffice/holoffice-thumbnail.png",
    imageAlt: "Project thumbnail",

    previewIntro: [
      "Holoffice is a virtual workspace designed to recreate the social dynamics of a physical office for remote teams through shared digital spaces.",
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
      "Working closely with the artist (my fiancee), we developed the brand identity, e-commerce presence, and product presentation to transform a long-time hobby into a structured business.",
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
    title: "Simplifying Fashion Project Management",
    company: "Sève",
    date: "2021–2023",
    scopes: "Product Design",
    description:
      "Sève is a SaaS platform that helps fashion stylists\nmanage the logistical complexity behind their work,\nfrom garment loans to brand contacts and returns.",
    ctaLabel: "Read case study →",
    ctaLink: "/projects/seve",
    imageSrc: "/images/projects/seve/seve-thumbnail.png",
    imageAlt: "Project thumbnail",

    previewIntro: [
      "Sève is a SaaS platform that helps fashion stylists manage the logistical complexity behind their work, from garment loans to brand contacts and returns.",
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
    title: "Designing Faster Emergency Decisions",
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
];

export function getProject(slug: string): EntryProject | undefined {
  if (slug === "template" || slug === "case-study-preview-template") {
    return previewTemplateProject;
  }
  return projects.find((p) => p.slug === slug);
}
