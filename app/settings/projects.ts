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
    title: "Redefining the Meaning of Remote Work",
    originAndDate: "Holoffice — 2021/24",
    description: "Growing adoption of remote work increased burnouts. I designed features to increase natural interactions between colleagues.",
    ctaLabel: "Read case study →",
    ctaLink: "/holoffice",
    imageSrc: "/images/projects/holoffice/holoffice-thumbnail.png",
    imageAlt: "Project thumbnail",
  },
  {
    slug: "debby-drago",
    title: "Launching an Online Shop from Scratch",
    originAndDate: "Debby Drago — 2025/26",
    description: "Transforming an artist’s activity into a structured online business. I defined the branding, create product listings and manage customers’ orders.",
    ctaLabel: "Read case study →",
    ctaLink: "/debbydrago",
    imageSrc: "/images/projects/debby/debby-thumbnail.png",
    imageAlt: "Project thumbnail",
  },
  {
    slug: "seve",
    title: "Spearheading Runways’ Digital Era",
    originAndDate: "Sève — 2022/23",
    description: "Collaborated with an innovative platform to support stylists and PR teams. I designed features to streamline collaboration, information access, and runway organisation.",
    ctaLabel: "Read case study →",
    ctaLink: "/seve",
    imageSrc: "/images/projects/seve/seve-thumbnail.png",
    imageAlt: "Project thumbnail",
  },
];
