/**
 * Accessible static fallback shown when WebGL is unavailable or reduced motion
 * is preferred. A calm layered composition that echoes the 3D narrative.
 */
export function SceneFallback() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-cream"
    >
      <div className="grid-backdrop absolute inset-0 opacity-60" />
      <div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 rounded-[2.5rem] border border-ink/10 bg-white/40 backdrop-blur-sm" />
        <div className="absolute inset-8 rotate-6 rounded-[2rem] border border-ink/10 bg-white/30" />
        <div className="absolute inset-16 -rotate-3 rounded-[1.5rem] border border-cobalt/20 bg-cobalt-50/60" />
        <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-cobalt/90" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cream to-transparent" />
    </div>
  );
}
