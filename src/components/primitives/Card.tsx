export function Card({ children }: { children: React.ReactNode }) {
    return <div className="rounded-card bg-surface p-pad shadow-paper">{children}</div>;
}