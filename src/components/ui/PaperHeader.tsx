import Link from "next/link";
import { Today } from "./Today";

export function PaperHeader({ title }: { title: string }) {
    return (
        <div className="text-sm leading-relaxed">
            <Link href="/" className="text-link hover:underline">daisy z. fernandez-reyes</Link>
            <p>{title}</p>
            <Today />
        </div>
    );
}