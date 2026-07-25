import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { companies } from "@/config/companies";

const easySip = companies.find((c) => c.id === "easysip")!;

export function EasySip() {
  return (
    <Section
      id="easysip-section"
      eyebrow="easySIP · Consumer access"
      title="From discovery to doorstep."
      intro="A sophisticated, verified mobile-commerce journey that connects customers to alcohol discovery, ordering, and delivery."
    >
      <div className="mt-14 grid items-center gap-x-14 gap-y-12 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Premium phone frame placeholder. */}
        <Reveal>
          <div className="mx-auto w-full max-w-[18rem]">
            <div className="relative aspect-[9/19] rounded-[2.5rem] border-[6px] border-navy bg-cream-50 shadow-raise">
              <div className="absolute left-1/2 top-3 h-1.5 w-16 -translate-x-1/2 rounded-full bg-navy/40" />
              <div className="flex h-full flex-col gap-3 p-5 pt-9">
                <div className="h-9 rounded-xl bg-white/80" />
                <div className="h-24 rounded-2xl bg-cobalt/90" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-20 rounded-xl bg-white/80" />
                  <div className="h-20 rounded-xl bg-white/80" />
                </div>
                <div className="mt-auto h-11 rounded-full bg-navy" />
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <ol className="space-y-5">
            {easySip.sequence!.map((step) => (
              <Reveal as="li" key={step.label}>
                <div className="relative border-l border-ink/10 pl-8">
                  <span
                    aria-hidden
                    className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full border-2 border-cream bg-cobalt"
                  />
                  <p className="font-medium text-ink">{step.label}</p>
                  <p className="text-sm text-ink-muted">{step.detail}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <p className="mt-8 text-sm text-ink-muted">
              The delivery network is represented through subtle location-to-home
              movement. Verification and responsible-service checks apply throughout.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
