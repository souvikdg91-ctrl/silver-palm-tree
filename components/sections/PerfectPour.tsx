import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { companies } from "@/config/companies";

const perfectPour = companies.find((c) => c.id === "perfect-pour")!;

export function PerfectPour() {
  return (
    <Section
      id="perfect-pour-section"
      eyebrow="Perfect Pour · Physical commerce"
      title="Autonomous dispensing, built for high-volume venues."
      intro="A commercially realistic, manufacturable, durable system designed for stadiums, airports, casinos, hotels, and convention centres."
    >
      <div className="mt-14 grid items-start gap-x-14 gap-y-12 lg:grid-cols-2">
        {/* Premium placeholder representation of the dispensing hardware. */}
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-ink/10 bg-gradient-to-b from-white/70 to-stone-150">
            <div className="grid-backdrop absolute inset-0 opacity-50" />
            <div className="absolute inset-x-10 bottom-0 top-10 rounded-t-[2rem] border border-ink/10 bg-white/70 shadow-card">
              <div className="mx-auto mt-8 h-40 w-3/4 rounded-2xl border border-ink/10 bg-cream-50" />
              <div className="mx-auto mt-6 h-2 w-1/2 rounded-full bg-cobalt/80" />
              <div className="mx-auto mt-3 h-2 w-1/3 rounded-full bg-ink/15" />
              <div className="absolute bottom-8 left-1/2 h-16 w-24 -translate-x-1/2 rounded-b-xl bg-navy/90" />
            </div>
            <span className="absolute left-5 top-5 rounded-full border border-ink/10 bg-white/70 px-3 py-1 text-xs text-ink-muted">
              Illustrative hardware placeholder
            </span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow mb-5">Operating sequence</p>
          </Reveal>
          <ol className="mb-10 space-y-3">
            {perfectPour.sequence!.map((step, i) => (
              <Reveal as="li" key={step.label}>
                <div className="flex gap-4 rounded-xl border border-ink/10 bg-white/50 p-4">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-cobalt text-sm font-medium text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-ink">{step.label}</p>
                    <p className="text-sm text-ink-muted">{step.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal>
            <p className="eyebrow mb-4">Key capabilities</p>
          </Reveal>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {perfectPour.capabilities.map((cap) => (
              <Reveal as="li" key={cap}>
                <div className="flex items-center gap-2.5 text-sm text-ink-soft">
                  <span aria-hidden className="h-1.5 w-1.5 flex-none rounded-full bg-cobalt" />
                  {cap}
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal>
            <p className="mt-8 text-sm text-ink-muted">
              Capabilities describe the intended system. Features are presented as
              design targets and are subject to engineering validation and pilot
              testing.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
