export type Project = {
    slug: string;
    title: string;
    summary: string;
    role: string;
    year: string;
    tags: string[];
    cover?: string; // e.g. "/projects/spark.png" in /public
};

export const projects: Project[] = [
    { slug: "uideas-rebrand", title: "UIdeaS Lab Rebrand", summary: "Your summary.", role: "Brand & web designer", year: "2026", tags: ["Branding", "Web"] },
    { slug: "spark", title: "Spark!", summary: "Your summary.", role: "Product designer", year: "2025", tags: ["Research", "Accessibility"] },
    { slug: "lamp", title: "LAMP", summary: "Your summary.", role: "Designer & engineer", year: "2025", tags: ["Product", "Social"] },
];