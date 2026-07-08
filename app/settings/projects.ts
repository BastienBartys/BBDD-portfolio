export interface EntryProject {
  slug: string;
  title: string;
  originAndDate: string;
  description: string;
  ctaLabel: string;
  ctaLink?: string;
  imageSrc: string;
  imageAlt: string;
}

export const projects: EntryProject[] = [
  {
    slug: "holoffice",
    title: "Designing Human Remote Collaboration",
    originAndDate: "Holoffice — 2021/24",
    description: "Holoffice is a virtual workspace designed to recreate the social dynamics of a physical office for remote teams through shared digital spaces.",
    ctaLabel: "Read case study →",
    ctaLink: "/holoffice",
    imageSrc: "/images/projects/holoffice/holoffice-thumbnail.png",
    imageAlt: "Project thumbnail",
  },
  {
    slug: "debby-drago",
    title: "Crafting an Artist’s E-Commerce",
    originAndDate: "Debby Drago — 2025/26",
    description: "Transforming an artist’s activity into a structured online business. I defined the branding, create product listings and manage customers’ orders.",
    ctaLabel: "Read case study →",
    ctaLink: "/debbydrago",
    imageSrc: "/images/projects/debby/debby-thumbnail.png",
    imageAlt: "Project thumbnail",
  },
  {
    slug: "seve",
    title: "Simplifying Fashion Project Management",
    originAndDate: "Sève — 2022/23",
    description: "Collaborated with an innovative platform to support stylists and PR teams. I designed features to streamline collaboration, information access, and runway organisation.",
    ctaLabel: "Read case study →",
    ctaLink: "/seve",
    imageSrc: "/images/projects/seve/seve-thumbnail.png",
    imageAlt: "Project thumbnail",
  },
];
