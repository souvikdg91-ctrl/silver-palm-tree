"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { SceneFallback } from "./SceneFallback";
import { useWebGLSupport } from "./useWebGLSupport";
import { useReducedMotion } from "@/components/accessibility/useReducedMotion";
import { clamp } from "@/lib/utils";

// Heavy 3D bundle is dynamically imported and never server-rendered.
const SceneCanvas = dynamic(
  () => import("./SceneCanvas").then((m) => m.SceneCanvas),
  { ssr: false, loading: () => <SceneFallback /> }
);

// The scene is full-strength through the hero, then settles to a faint presence
// so text-heavy sections read cleanly. Never fully zero — a trace keeps the
// sections feeling connected to the opening composition.
const SCENE_OPACITY_FLOOR = 0.12;

/**
 * Fixed background layer shared across every section. Decides between the live
 * Canvas and the static fallback based on WebGL support and motion preference,
 * and fades the whole layer down as the visitor scrolls past the hero.
 */
export function BackgroundScene() {
  const webgl = useWebGLSupport();
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const useStatic = webgl === false || reduced;

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    // Reduced motion: hold a single calm, unchanging opacity — no scroll-linked
    // fade that could feel like motion.
    if (reduced) {
      node.style.opacity = "0.45";
      return;
    }

    let ticking = false;
    const update = () => {
      // Fade across the first ~85% of a viewport, easing from 1 to the floor.
      const fadeDistance = window.innerHeight * 0.85;
      const t = clamp(window.scrollY / fadeDistance, 0, 1);
      const eased = 1 - t * t * (3 - 2 * t); // smoothstep, inverted
      node.style.opacity = String(SCENE_OPACITY_FLOOR + (1 - SCENE_OPACITY_FLOOR) * eased);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 -z-10 will-change-[opacity]"
      aria-hidden="true"
    >
      {webgl === null ? (
        <SceneFallback />
      ) : useStatic ? (
        <SceneFallback />
      ) : (
        <SceneCanvas />
      )}
    </div>
  );
}
