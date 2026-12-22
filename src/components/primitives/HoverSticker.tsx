"use client";
import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";

export function HoverSticker({ children, label }: { children: React.ReactNode; label: string }) {
    const [show, setShow] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 400, damping: 30 });
    const sy = useSpring(y, { stiffness: 400, damping: 30 });

    return (
        <div
            className="relative"
            onPointerEnter={() => setShow(true)}
            onPointerLeave={() => setShow(false)}
            onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                x.set(e.clientX - r.left);
                y.set(e.clientY - r.top);
            }}
        >
            {children}
            <AnimatePresence>
                {show && (
                    <motion.span
                        aria-hidden="true"
                        style={{ x: sx, y: sy }}
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: -8 }}
                        exit={{ scale: 0 }}
                        className="pointer-events-none absolute left-0 top-0 z-10 -ml-10 -mt-10 flex size-20 items-center justify-center rounded-full bg-sticker p-2 text-center font-pixel text-[10px] leading-tight text-ink shadow-paper"
                    >
                        {label}
                    </motion.span>
                )}
            </AnimatePresence>
        </div>
    );
}