import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ecosystemBenefits } from "@/config/metrics";

const loop = [
  { step: "Transactions occur through Perfect Pour", who: "Physical commerce" },
  { step: "Pour AI analyses behaviour and operations", who: "Intelligence" },
  { step: "ARIA recommends actions and supports compliance", who: "Decision support" },
  { step: "easySIP expands consumer access", who: "Consumer" },
  { step: "New data improves forecasting, assortment, and service", who: "Compounding" },
];

export function ValueLoop() {
  return (
    <Section
      id="value"
      eyebrow="Connected value"
      title="Each company reinforces the others."
      intro="A circular value loop: physical transactions generate data, intelligence turns data into decisions, consumer access expands reach, and new data improves the whole system."
    >
      <div className="mt-14 grid gap-x-14 gap-y-12 lg:grid-cols-[1fr_1fr]">
        <ol className="space-y-3">
          {loop.map((item, i) => (
            <Reveal as="li" key={item.step}>
              <div className="flex items-start gap-4 rounded-xl border border-ink/10 bg-white/50 p-4">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-cobalt/30 text-sm font-medium text-cobalt">
                  {i + 1}
                </span>
                <div>
                  <p className="text-ink-soft">{item.step}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-wide text-ink-muted">{item.who}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>

        <div>
          <Reveal>
            <p className="eyebrow mb-5">Who benefits</p>
          </Reveal>
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {ecosystemBenefits.map((b) => (
              <Reveal key={b.audience} className="bg-cream-50 p-5">
                <dt className="font-medium text-ink">{b.audience}</dt>
                <dd className="mt-1 text-sm text-ink-muted">{b.benefit}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
