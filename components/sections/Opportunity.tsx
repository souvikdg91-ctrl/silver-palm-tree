import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { marketMetrics } from "@/config/metrics";

const frictions = [
  "Fragmented alcohol commerce",
  "Long service queues",
  "Labour pressure",
  "Limited transaction intelligence",
  "Manual compliance workflows",
  "Disconnected consumer access",
];

export function Opportunity() {
  return (
    <Section
      id="opportunity"
      eyebrow="The opportunity"
      title="Beverage commerce is large, essential, and fragmented."
      intro="Physical service, operating intelligence, and consumer access run on disconnected systems. The result is friction for operators and guests alike."
    >
      <div className="mt-14 grid gap-x-12 gap-y-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
          {marketMetrics.map((m) => (
            <Reveal key={m.label} className="bg-cream-50 p-7">
              <div className="font-display text-4xl font-medium text-ink">
                <CountUp
                  value={m.value}
                  decimals={m.decimals}
                  prefix={m.prefix}
                  suffix={m.suffix}
                />
              </div>
              <p className="mt-2 text-sm font-medium text-ink-soft">{m.label}</p>
              {m.note && <p className="mt-1 text-sm text-ink-muted">{m.note}</p>}
            </Reveal>
          ))}
        </div>

        <div>
          <Reveal>
            <p className="eyebrow mb-5">Sources of friction</p>
          </Reveal>
          <ul className="space-y-3">
            {frictions.map((f, i) => (
              <Reveal as="li" key={f}>
                <div className="flex items-baseline gap-4 border-b border-ink/10 pb-3">
                  <span className="font-mono text-xs text-cobalt">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-ink-soft">{f}</span>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <p className="mt-6 text-sm text-ink-muted">
              These modules operate in isolation today. SORA connects them into one
              infrastructure — the transition you see as you scroll.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
