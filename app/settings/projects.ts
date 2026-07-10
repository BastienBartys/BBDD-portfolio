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
}

export const projects: EntryProject[] = [
  {
    slug: "holoffice",
    title: "Designing Human Remote Collaboration",
    company: "Holoffice",
    date:"2021–2024",
    scopes:"Branding · Product Design",
    description: "Holoffice is a virtual workspace designed to recreate the social dynamics of a physical office for remote teams through shared digital spaces.",
    ctaLabel: "Read case study →",
    ctaLink: "/holoffice",
    imageSrc: "/images/projects/holoffice/holoffice-thumbnail.png",
    imageAlt: "Project thumbnail",
  },
  {
    slug: "debby-drago",
    title: "Crafting an Artist’s E-Commerce",
    company: "Debby Drago",
    date:"2022–Present",
    scopes:"Branding · E-Commerce",
    description: "Transforming an artist’s activity into a structured online business. I defined the branding, create product listings and manage customers’ orders.",
    ctaLabel: "Read case study →",
    ctaLink: "/debbydrago",
    imageSrc: "/images/projects/debby/debby-thumbnail.png",
    imageAlt: "Project thumbnail",
  },
  {
    slug: "seve",
    title: "Simplifying Fashion Project Management",
    company: "Sève",
    date:"2021–2023",
    scopes:"Product Design",
    description: "Collaborated with an innovative platform to support stylists and PR teams. I designed features to streamline collaboration, information access, and runway organisation.",
    ctaLabel: "Read case study →",
    ctaLink: "/seve",
    imageSrc: "/images/projects/seve/seve-thumbnail.png",
    imageAlt: "Project thumbnail",
  },
  {
    slug: "armoni",
    title: "Simplifying Fashion Project Management",
    company: "ARMoni",
    date:"2024–2025",
    scopes:"Product Design · Business Management",
    description: "Collaborated with an innovative platform to support stylists and PR teams. I designed features to streamline collaboration, information access, and runway organisation.",
    ctaLabel: "Read case study →",
    ctaLink: "/armoni",
    imageSrc: "/images/projects/armoni/armoni-thumbnail.png",
    imageAlt: "Project thumbnail",
  },
];
