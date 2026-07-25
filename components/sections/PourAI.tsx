import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { companies } from "@/config/companies";

const pourAI = companies.find((c) => c.id === "pour-ai")!;

// Illustrative sample data — clearly labelled, never presented as real metrics.
const sampleRows = [
  { venue: "Concourse A", demand: "High", action: "Add unit at Gate 4", status: "Suggested" },
  { venue: "Premium Club", demand: "Steady", action: "Restock IPA", status: "Scheduled" },
  { venue: "Poolside Bar", demand: "Rising", action: "Extend hours", status: "Review" },
];

export function PourAI() {
  return (
    <Section
      id="pour-ai-section"
      eyebrow="Pour AI & ARIA · Intelligence"
      title="Operating data becomes decisions."
      intro="Structured intelligence across the fleet — forecasting, optimisation, compliance, and conversational support that helps operators act, not just observe."
    >
      <div className="mt-14 grid items-start gap-x-14 gap-y-12 lg:grid-cols-2">
        <div>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {pourAI.capabilities.map((cap) => (
              <Reveal as="li" key={cap}>
                <div className="rounded-xl border border-ink/10 bg-white/50 p-4 text-sm text-ink-soft">
                  {cap}
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <p className="mt-6 text-sm text-ink-muted">
              Intelligence is represented through structured data movement and
              decision pathways — not a glowing digital brain.
            </p>
          </Reveal>
        </div>

        {/* Refined dashboard preview with clearly illustrative data. */}
        <Reveal>
          <figure className="overflow-hidden rounded-2xl border border-ink/10 bg-white/70 shadow-card">
            <figcaption className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
              <span className="text-sm font-medium text-ink">ARIA · Operations</span>
              <span className="rounded-full bg-cobalt-50 px-2.5 py-1 text-xs text-cobalt">
                Illustrative data
              </span>
            </figcaption>
            <div className="grid grid-cols-3 gap-px bg-ink/10">
              {[
                { k: "Fleet uptime", v: "—" },
                { k: "Pours today", v: "—" },
                { k: "Alerts", v: "—" },
              ].map((s) => (
                <div key={s.k} className="bg-white p-4">
                  <p className="text-xs text-ink-muted">{s.k}</p>
                  <p className="mt-1 font-display text-xl text-ink">{s.v}</p>
                </div>
              ))}
            </div>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-ink-muted">
                  <th scope="col" className="px-5 py-2 font-medium">Venue</th>
                  <th scope="col" className="px-5 py-2 font-medium">Demand</th>
                  <th scope="col" className="px-5 py-2 font-medium">Recommended action</th>
                </tr>
              </thead>
              <tbody>
                {sampleRows.map((r) => (
                  <tr key={r.venue} className="border-t border-ink/5">
                    <td className="px-5 py-3 text-ink-soft">{r.venue}</td>
                    <td className="px-5 py-3 text-ink-muted">{r.demand}</td>
                    <td className="px-5 py-3 text-ink-soft">{r.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}
