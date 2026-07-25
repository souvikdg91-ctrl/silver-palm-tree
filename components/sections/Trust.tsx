import { Shield } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { trustPillars } from "@/config/metrics";
import { site } from "@/config/site";

export function Trust() {
  return (
    <Section
      id="trust"
      eyebrow="Trust, compliance & safety"
      title="Built to be auditable and responsible."
      intro="Institutional-grade controls across verification, compliance, privacy, security, and human oversight."
    >
      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-2">
        {trustPillars.map((p) => (
          <Reveal key={p.title} className="bg-cream-50 p-6">
            <div className="flex items-start gap-3">
              <Shield size={18} className="mt-0.5 flex-none text-cobalt" aria-hidden />
              <div>
                <h3 className="font-medium text-ink">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{p.detail}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-8 max-w-prose text-sm text-ink-muted">
          {site.legal.disclaimer} Applicable workflows remain subject to venue,
          regulatory, insurance, and legal approval. Venue operators retain
          licensing responsibility within their jurisdiction.
        </p>
      </Reveal>
    </Section>
  );
}
