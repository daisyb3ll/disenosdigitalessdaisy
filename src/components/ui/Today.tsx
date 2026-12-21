"use client";
import { useSyncExternalStore } from "react";

const format = () =>
    new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export function Today() {
    const date = useSyncExternalStore(() => () => { }, format, () => "");
    return <time className="block min-h-[1.5em]">{date}</time>;
}