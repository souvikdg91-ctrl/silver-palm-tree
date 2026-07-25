import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";

const audiences = [
  { label: "Venue operators", href: `mailto:${site.contact.partnerEmail}`, detail: "Bring autonomous dispensing to your venue." },
  { label: "Strategic partners", href: `mailto:${site.contact.partnerEmail}`, detail: "Integrate with the SORA platform." },
  { label: "Investors", href: "#investors", detail: "Request a briefing and data room." },
  { label: "Talent", href: `mailto:${site.contact.talentEmail}`, detail: "Build the next operating layer with us." },
];

export function FinalCta() {
  return (
    <Section id="contact" className="pb-0">
      <div className="rounded-[2rem] border border-ink/10 bg-white/60 p-8 sm:p-14">
        <Reveal>
          <p className="eyebrow mb-5">Get involved</p>
          <h2 className="max-w-3xl font-display text-hero-lg font-medium text-balance text-ink">
            Build the next operating layer of beverage commerce.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-ink-muted">
            One connected infrastructure for dispensing, intelligence, and delivery.
            Join us as the platform takes shape.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <Reveal as="article" key={a.label}>
              <a
                href={a.href}
                className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-cream-50 p-6 transition-colors hover:border-cobalt/40"
              >
                <span className="font-display text-lg font-medium text-ink">{a.label}</span>
                <span className="mt-2 text-sm text-ink-muted">{a.detail}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-cobalt">
                  Reach out
                  <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
