export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  tags: string[];
  cover?: string;
  timeline?: string;
  tools?: string[];
  outcome?: string;
  sections?: { heading: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: "uideas-rebrand",
    title: "UIdeaS Lab Rebrand",
    summary: "Your summary.",
    role: "Brand & web designer",
    year: "2026",
    tags: ["Branding", "Web"],
  },
  {
    slug: "spark",
    title: "Spark!",
    summary: "Your summary.",
    role: "Product designer",
    year: "2025",
    tags: ["Research", "Accessibility"],
    timeline: "10 weeks",
    tools: ["Figma", "Swift"],
    outcome: "Your outcome.",
    sections: [
      { heading: "The problem", body: "Your text." },
      { heading: "Research", body: "Your text." },
    ],
  },
  {
    slug: "lamp",
    title: "LAMP",
    summary: "Your summary.",
    role: "Designer & engineer",
    year: "2025",
    tags: ["Product", "Social"],
  },
];