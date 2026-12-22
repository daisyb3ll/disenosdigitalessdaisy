"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useDragControls, useMotionValue } from "motion/react";
import { site } from "@/content/site";

const linkStyle = "text-ink-soft transition-colors hover:text-ink";
const KEY = "nav-position";

export function Nav() {
    const bounds = useRef<HTMLDivElement>(null);
    const controls = useDragControls();
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // restore saved position
    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
            if (saved) { x.set(saved.x); y.set(saved.y); }
        } catch { }
    }, [x, y]);

    const save = () => {
        try { localStorage.setItem(KEY, JSON.stringify({ x: x.get(), y: y.get() })); } catch { }
    };
    const reset = () => { x.set(0); y.set(0); save(); };

    return (
        <div ref={bounds} className="pointer-events-none fixed inset-pad z-50 flex items-start justify-center">
            <motion.nav
                aria-label="Main"
                drag
                dragControls={controls}
                dragListener={false}
                dragConstraints={bounds}
                dragMomentum={false}
                whileDrag={{ scale: 1.03 }}
                style={{ x, y, background: "rgb(255 255 255 / 0.3)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
                onDragEnd={save}
                className="glass pointer-events-auto flex items-center gap-pad rounded-full px-pad py-detail"
            >
                <button
                    type="button"
                    aria-label="Drag to move navigation. Double-click to reset."
                    onPointerDown={(e) => controls.start(e)}
                    onDoubleClick={reset}
                    className="cursor-grab touch-none text-ink-soft active:cursor-grabbing"
                >
                    ⋮⋮
                </button>
                <Link href="/" className="font-pixel text-sm">daisy</Link>
                <ul className="flex gap-pad text-sm">
                    {site.nav.map((item) => (
                        <li key={item.href}>
                            {item.href.endsWith(".pdf") ? (
                                <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkStyle}>{item.label}</a>
                            ) : (
                                <Link href={item.href} className={linkStyle}>{item.label}</Link>
                            )}
                        </li>
                    ))}
                    <li><a href={`mailto:${site.email}`} className={linkStyle}>Contact</a></li>
                </ul>
            </motion.nav>
        </div>
    );
}