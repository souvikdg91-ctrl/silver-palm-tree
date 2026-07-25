import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { investor } from "@/config/investor";

export function Investors() {
  return (
    <Section
      id="investors"
      eyebrow="Investors"
      title="Converting risk into institutional proof."
      intro={investor.thesis}
    >
      <div className="mt-14 grid gap-x-14 gap-y-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <Reveal>
            <blockquote className="rounded-2xl border border-cobalt/20 bg-cobalt-50/60 p-7">
              <p className="font-display text-xl leading-snug text-ink text-balance">
                “{investor.positioning}”
              </p>
            </blockquote>
          </Reveal>

          <Reveal>
            <dl className="mt-8 space-y-4">
              <div>
                <dt className="eyebrow mb-1">Current stage</dt>
                <dd className="text-ink-soft">{investor.stage}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal>
            <p className="eyebrow mb-3 mt-8">Capital purpose</p>
          </Reveal>
          <ul className="space-y-2">
            {investor.capitalPurpose.map((p) => (
              <Reveal as="li" key={p}>
                <div className="flex items-center gap-2.5 text-sm text-ink-soft">
                  <span aria-hidden className="h-1.5 w-1.5 flex-none rounded-full bg-cobalt" />
                  {p}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow mb-3">Risk-removal milestones</p>
          </Reveal>
          <ol className="space-y-3">
            {investor.riskRemoval.map((r, i) => (
              <Reveal as="li" key={r}>
                <div className="flex items-start gap-4 rounded-xl border border-ink/10 bg-white/50 p-4">
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full border border-cobalt/30 text-xs font-medium text-cobalt">
                    {i + 1}
                  </span>
                  <span className="text-sm text-ink-soft">{r}</span>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={investor.dataRoom.href}>
                {investor.dataRoom.label}
                <ArrowRight size={16} aria-hidden />
              </Button>
              <Button href={investor.briefing.href} variant="secondary">
                {investor.briefing.label}
              </Button>
            </div>
            <p className="mt-6 text-sm text-ink-muted">{investor.note}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
