"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

/**
 * Publishes overall page scroll progress (0..1) via a ref for high-frequency
 * consumers (the 3D scene) and via state for low-frequency UI (nav styling).
 * Using a ref avoids re-rendering React on every scroll frame.
 */
type ScrollState = {
  progressRef: React.MutableRefObject<number>;
  scrolled: boolean;
};

const ScrollContext = createContext<ScrollState | null>(null);

export function ScrollProgressProvider({ children }: { children: React.ReactNode }) {
  const progressRef = useRef(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      progressRef.current = max > 0 ? y / max : 0;
      setScrolled(y > 24);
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
  }, []);

  return (
    <ScrollContext.Provider value={{ progressRef, scrolled }}>
      {children}
    </ScrollContext.Provider>
  );
}

export function useScrollProgress(): ScrollState {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("useScrollProgress must be used within ScrollProgressProvider");
  return ctx;
}
