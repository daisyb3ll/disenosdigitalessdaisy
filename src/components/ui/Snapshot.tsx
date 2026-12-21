import type { Project } from "@/content/projects";

export function Snapshot({ project }: { project: Project }) {
    const items = [
        { label: "Role", value: project.role },
        { label: "Timeline", value: project.timeline },
        { label: "Tools", value: project.tools?.join(", ") },
        { label: "Outcome", value: project.outcome },
    ].filter((i) => i.value);

    return (
        <dl className="grid gap-pad rounded-card bg-surface p-pad shadow-paper sm:grid-cols-2">
            {items.map((i) => (
                <div key={i.label}>
                    <dt className="text-xs text-ink-soft">{i.label}</dt>
                    <dd className="mt-1">{i.value}</dd>
                </div>
            ))}
        </dl>
    );
}