"use client";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/primitives/Container";
import { site } from "@/content/site";

export function Hero() {
    const reduce = useReducedMotion();

    const fadeUp = (delay: number) => ({
        initial: { opacity: 0, y: reduce ? 0 : 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
    });

    return (
        <section className= "py-page" >
        <Container>
        <motion.p { ...fadeUp(0) } className = "font-pixel text-sm text-ink-soft" >
            { site.eyebrow }
            </motion.p>
            < motion.h1 {...fadeUp(0.1) } className = "mt-detail max-w-3xl font-display text-5xl leading-tight md:text-6xl" >
                { site.headline }
                </motion.h1>
                < motion.p {...fadeUp(0.2) } className = "mt-pad max-w-2xl text-lg text-ink-soft" >
                    { site.intro }
                    </motion.p>
                    </Container>
                    </section>
  );
}