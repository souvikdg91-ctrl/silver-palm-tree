import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { roadmap, type MilestoneStatus } from "@/config/roadmap";
import { cn } from "@/lib/utils";

const statusLabel: Record<MilestoneStatus, string> = {
  planned: "Planned",
  "in-progress": "In progress",
  complete: "Complete",
};

const statusDot: Record<MilestoneStatus, string> = {
  planned: "bg-ink/20",
  "in-progress": "bg-cobalt",
  complete: "bg-emerald-500",
};

export function Roadmap() {
  return (
    <Section
      id="roadmap"
      eyebrow="Roadmap"
      title="Turning risk into proof, milestone by milestone."
      intro="Execution simplifies the picture as each milestone is met. Statuses below are placeholders maintained in a central configuration file."
    >
      {/* Horizontal on wide screens, stacked on small — no horizontal page scroll. */}
      <div className="mt-14 -mx-gutter overflow-x-auto px-gutter pb-4">
        <ol className="flex min-w-full gap-4 lg:grid lg:grid-cols-4 lg:gap-4">
          {roadmap.map((m, i) => (
            <Reveal as="li" key={m.id}>
              <div className="flex h-full w-72 flex-col rounded-2xl border border-ink/10 bg-white/50 p-6 lg:w-auto">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs text-ink-soft">
                    <span aria-hidden className={cn("h-2 w-2 rounded-full", statusDot[m.status])} />
                    {statusLabel[m.status]}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-medium text-ink">{m.phase}</h3>
                <p className="mt-2 text-sm text-ink-muted">{m.objective}</p>
                <dl className="mt-4 space-y-2 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-ink-muted">Proof required</dt>
                    <dd className="text-ink-soft">{m.proof}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-ink-muted">Dependency</dt>
                    <dd className="text-ink-soft">{m.dependency}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
