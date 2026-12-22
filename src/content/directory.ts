export type DirectoryItem = { title: string; meta: string; date: string; href?: string };

export const directory: DirectoryItem[] = [
    { title: "figma summer camp '26 showcase", meta: "mobile design • interaction design • figma", date: "september 2026", href: "/work/figma-summer-camp" },
    { title: "lamp v2", meta: "music platform • next.js • interaction design", date: "august 2026", href: "/work/lamp" },
    { title: "puterbook", meta: "ipad app • swift ui", date: "july 2026", href: "/work/puterbook" },
    { title: "pokelens", meta: "pokédex app • next.js", date: "june 2026" }, // no href = "coming soon"
    { title: "uideaslab rebrand", meta: "branding & identity", date: "feb 2026", href: "/work/uideas-rebrand" },
    { title: "spark emotion garden", meta: "research case study", date: "fall 2025", href: "/work/spark" },
];