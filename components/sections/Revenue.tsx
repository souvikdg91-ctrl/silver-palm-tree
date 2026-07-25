import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { revenueStreams } from "@/config/metrics";
import { cn } from "@/lib/utils";

const statusStyle: Record<string, string> = {
  "Current focus": "bg-cobalt-50 text-cobalt",
  "Strategic opportunity": "bg-stone-150 text-ink-soft",
  "Future opportunity": "bg-white text-ink-muted border border-ink/10",
};

export function Revenue() {
  return (
    <Section
      id="revenue"
      eyebrow="Business architecture"
      title="A modular revenue framework."
      intro="Multiple potential revenue streams across hardware, software, transactions, and intelligence. Future streams are labelled as strategic opportunities, not current revenue."
    >
      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {revenueStreams.map((r) => (
          <Reveal as="article" key={r.title}>
            <div className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white/50 p-6">
              <span
                className={cn(
                  "mb-4 inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium",
                  statusStyle[r.status] ?? "bg-white text-ink-muted"
                )}
              >
                {r.status}
              </span>
              <h3 className="font-display text-lg font-medium text-ink">{r.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{r.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
