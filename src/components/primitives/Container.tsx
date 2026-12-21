export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return <div className={`mx-auto w-full max-w-5xl px-pad ${className}`}>{children}</div>;
}