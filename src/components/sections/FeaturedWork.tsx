import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/content/projects";

export function FeaturedWork() {
    return (
        <section id="work" className="pb-page">
            <Container>
                <h2 className="font-display text-3xl">Selected work</h2>
                <div className="mt-section grid gap-pad md:grid-cols-2">
                    {projects.map((p, i) => (
                        <Reveal key={p.slug} delay={i * 0.08}>
                            <ProjectCard project={p} />
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}