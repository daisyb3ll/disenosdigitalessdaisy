import Link from "next/link";
import Image from "next/image";
import { Tag } from "./Tag";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
    return (
        <Link
            href={`/work/${project.slug}`}
            className="group block h-full rounded-card bg-surface p-pad shadow-paper transition duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-ink"
        >
            {project.cover && (
                <div className="mb-pad overflow-hidden rounded-[14px] bg-mist">
                    <Image src={project.cover} alt="" width={1200} height={800}
                        className="h-auto w-full transition duration-500 group-hover:scale-[1.03]" />
                </div>
            )}
            <p className="text-xs text-ink-soft">{project.role} · {project.year}</p>
            <h3 className="mt-1 font-display text-2xl">{project.title}</h3>
            <p className="mt-detail text-ink-soft">{project.summary}</p>
            <div className="mt-pad flex flex-wrap gap-2">
                {project.tags.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
        </Link>
    );
}