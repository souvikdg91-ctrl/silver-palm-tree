"use client";

import dynamic from "next/dynamic";
import { SceneFallback } from "./SceneFallback";
import { useWebGLSupport } from "./useWebGLSupport";
import { useReducedMotion } from "@/components/accessibility/useReducedMotion";

// Heavy 3D bundle is dynamically imported and never server-rendered.
const SceneCanvas = dynamic(
  () => import("./SceneCanvas").then((m) => m.SceneCanvas),
  { ssr: false, loading: () => <SceneFallback /> }
);

/**
 * Fixed background layer shared across every section. Decides between the live
 * Canvas and the static fallback based on WebGL support and motion preference.
 */
export function BackgroundScene() {
  const webgl = useWebGLSupport();
  const reduced = useReducedMotion();

  const useStatic = webgl === false || reduced;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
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
