import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { HoverSticker } from "@/components/primitives/HoverSticker";
import { directory, type DirectoryItem } from "@/content/directory";

function Row({ item }: { item: DirectoryItem }) {
    const soon = !item.href;
    const content = (
        <div className="flex items-baseline justify-between gap-pad">
            <div>
                <span
                    className={`inline-block origin-left transition-transform duration-200 ease-out group-hover:scale-105 ${soon ? "text-ink-soft" : "text-link group-hover:underline"
                        }`}
                >
                    {item.title}
                </span>
            </div>
            <span className={`shrink-0 text-sm ${soon ? "text-ink-soft" : ""}`}>{item.date}</span>
        </div>
    );

    return item.href ? (
        <Link href={item.href} className="group block">{content}</Link>
    ) : (
        <div>
            {content}
            <span className="sr-only">case study coming soon</span>
        </div>
    );
}

export function ProjectDirectory() {
    return (
        <section className="py-rhythm">
            <Container>
                <div className="mx-auto max-w-3xl">
                    <h2 className="text-center font-sans text-sm text-ink-soft">project directory</h2>
                    <ul className="mt-section space-y-pad">
                        {directory.map((item) => (
                            <li key={item.title}>
                                {item.href ? (
                                    <Row item={item} />
                                ) : (
                                    <HoverSticker label="case study coming soon!"><Row item={item} /></HoverSticker>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </Container>
        </section>
    );
}