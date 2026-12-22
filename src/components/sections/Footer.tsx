import { site } from "@/content/site";

export function Footer() {
    const linkedin = site.socials.find((s) => s.label === "LinkedIn");

    return (
        <footer className="mt-page flex items-center justify-between bg-mist px-pad py-pad text-xs">
            <div className="space-y-2">
                <p className="text-ink-soft">{site.footerNote}</p>
                <p className="text-ink-soft">©daisy fernandez-reyes 2026</p>
                <p>
                    <a href={`mailto:${site.email}`} className="text-link hover:underline">email</a>
                    {site.socials.map((s) => (
                        <span key={s.href}>
                            <span className="mx-1 text-ink-soft">•</span>
                            <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-link hover:underline">
                                {s.label.toLowerCase()}
                            </a>
                        </span>
                    ))}
                </p>
            </div>

            <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 rounded-full bg-link-soft px-pad py-2 text-sm font-medium text-link transition hover:brightness-95"
            >
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
                </svg>
                resume
            </a>
        </footer>
    );
}