"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { staggerChildren, fadeUp } from "@/lib/motion";
import { useReducedMotion } from "@/components/accessibility/useReducedMotion";

export function Hero() {
  const reduced = useReducedMotion();
  const animate = reduced ? undefined : "visible";

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center pt-[var(--nav-height)]"
    >
      <div className="shell w-full">
        <motion.div
          className="max-w-4xl"
          variants={staggerChildren}
          initial={reduced ? false : "hidden"}
          animate={animate}
        >
          <motion.p
            variants={fadeUp}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/50 px-4 py-1.5 text-xs text-ink-soft"
          >
            <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-cobalt" />
            {site.status.label} · {site.status.detail}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            id="hero-heading"
            className="font-display text-hero-xl font-medium text-balance text-ink"
          >
            {site.tagline}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl"
          >
            {site.description}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#platform">
              Explore the platform
              <ArrowRight size={16} aria-hidden />
            </Button>
            <Button href="#investors" variant="secondary">
              Investor briefing
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#opportunity"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-ink-muted transition-colors hover:text-cobalt sm:flex"
      >
        <span>Scroll</span>
        <ArrowDown size={16} aria-hidden className={reduced ? "" : "animate-bounce"} />
      </a>
    </section>
  );
}
