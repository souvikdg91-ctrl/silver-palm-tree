"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { SceneContent } from "./SceneContent";
import { DPR_RANGE } from "@/lib/three";
import { useScrollProgress } from "@/components/motion/ScrollProgress";
import { useReducedMotion } from "@/components/accessibility/useReducedMotion";
import { useIsMobileScene } from "./useWebGLSupport";

/**
 * Drives the on-demand frameloop. We only render frames while the user is
 * scrolling or moving the pointer, so an idle scene costs nothing.
 */
function FrameDriver({
  progressRef,
  pointerRef,
}: {
  progressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const invalidate = useThree((s) => s.invalidate);
  const reduced = useReducedMotion();

  useEffect(() => {
    let raf = 0;
    let ticking = false;

    // Keep invalidating for a short settle window after input so lerps finish.
    const pump = () => {
      invalidate();
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(() => {
          ticking = false;
          pump();
        });
      }
    };

    const onPointer = (e: PointerEvent) => {
      if (reduced) return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
      pump();
    };

    // A brief warm-up so the opening pose settles on load.
    let warm = 0;
    const warmUp = () => {
      invalidate();
      warm += 1;
      if (warm < 90) requestAnimationFrame(warmUp);
    };
    warmUp();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", pump);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", pump);
    };
  }, [invalidate, pointerRef, reduced]);

  return null;
}

export function SceneCanvas() {
  const { progressRef } = useScrollProgress();
  const pointerRef = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const mobile = useIsMobileScene();

  return (
    <Canvas
      frameloop="demand"
      dpr={DPR_RANGE}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.6, 7.5], fov: 38 }}
      aria-hidden="true"
    >
      <color attach="background" args={["#F7F4EE"]} />
      <fog attach="fog" args={["#F7F4EE", 9, 16]} />

      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} color="#ffffff" />
      <directionalLight position={[-5, 2, -3]} intensity={0.4} color="#D7DEFF" />

      <Suspense fallback={null}>
        <SceneContent
          progressRef={progressRef}
          pointerRef={pointerRef}
          mobile={mobile}
          reduced={reduced}
        />
      </Suspense>

      <FrameDriver progressRef={progressRef} pointerRef={pointerRef} />
    </Canvas>
  );
}
