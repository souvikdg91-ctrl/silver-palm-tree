import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { venueCategories } from "@/config/metrics";

export function Where() {
  return (
    <Section
      id="where"
      eyebrow="Where SORA operates"
      title="Designed for high-volume environments."
      intro="Target markets where throughput, consistency, and compliance matter most. We distinguish clearly between target markets, pilots, and confirmed deployments."
    >
      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {venueCategories.map((v) => (
          <Reveal as="article" key={v.name}>
            <div className="group h-full overflow-hidden rounded-2xl border border-ink/10 bg-white/50 transition-colors hover:border-cobalt/30">
              <div className="relative aspect-[16/10] bg-gradient-to-br from-stone-150 to-white">
                <div className="grid-backdrop absolute inset-0 opacity-40" />
                <span className="absolute bottom-3 left-4 rounded-full bg-white/70 px-3 py-1 text-xs text-ink-muted">
                  Target market
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-medium text-ink">{v.name}</h3>
                <p className="mt-1 text-sm text-ink-muted">{v.detail}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-8 max-w-prose text-sm text-ink-muted">
          These are target environments. No venue is represented as a customer or
          confirmed deployment unless explicitly stated. We do not publish a
          fictional geographic deployment map.
        </p>
      </Reveal>
    </Section>
  );
}
