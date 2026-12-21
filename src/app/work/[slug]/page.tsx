import { PaperHeader } from "@/components/ui/PaperHeader";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/primitives/Container";
import { Snapshot } from "@/components/ui/Snapshot";
import { Tag } from "@/components/ui/Tag";
import { projects } from "@/content/projects";

export function generateStaticParams() {
    return projects.map((p) => ({ slug: p.slug }));
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);
    if (!project) notFound();

    return (
        <main className="py-page">
            <Container>
                <Link href="/#work" className="text-sm text-ink-soft hover:text-ink">← Back to work</Link>
                <PaperHeader title={project.title} />
                <header className="mt-section">
                    <div className="flex flex-wrap gap-2">
                        {project.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                    </div>
                    <h1 className="mt-pad font-display text-5xl">{project.title}</h1>
                    <p className="mt-pad max-w-2xl text-lg text-ink-soft">{project.summary}</p>
                </header>

                <div className="mt-section">
                    <Snapshot project={project} />
                </div>

                {project.sections?.map((s) => (
                    <section key={s.heading} className="mt-rhythm max-w-2xl">
                        <h2 className="font-display text-3xl">{s.heading}</h2>
                        <p className="mt-pad leading-relaxed">{s.body}</p>
                    </section>
                ))}
            </Container>
        </main>
    );
}