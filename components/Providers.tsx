"use client";

import { ScrollProgressProvider } from "@/components/motion/ScrollProgress";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Navbar } from "@/components/navigation/Navbar";
import { BackgroundScene } from "@/components/three/BackgroundScene";

/**
 * Client shell: shared scroll state, smooth scrolling, sticky nav, and the
 * single shared 3D background canvas that persists across all sections.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ScrollProgressProvider>
      <BackgroundScene />
      <SmoothScroll>
        <Navbar />
        {children}
      </SmoothScroll>
    </ScrollProgressProvider>
  );
}
