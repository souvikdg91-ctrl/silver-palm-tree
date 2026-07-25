import { Linkedin } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { team, teamNote } from "@/config/team";

export function Team() {
  return (
    <Section
      id="team"
      eyebrow="Team"
      title="Complementary operating leadership."
      intro="A founding team composed to combine operating, technology, capital-market, regulatory, and hospitality capabilities."
    >
      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member, i) => (
          <Reveal as="article" key={i}>
            <div className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white/50 p-6">
              <div
                aria-hidden
                className="mb-5 h-16 w-16 rounded-full border border-ink/10 bg-gradient-to-br from-stone-150 to-white"
              />
              <h3 className="font-display text-lg font-medium text-ink">{member.name}</h3>
              <p className="text-sm font-medium text-cobalt">{member.role}</p>
              <p className="mt-3 text-sm text-ink-soft">{member.expertise}</p>
              <p className="mt-1 text-sm text-ink-muted">{member.responsibility}</p>
              {member.placeholder && (
                <p className="mt-3 text-xs uppercase tracking-wide text-ink-muted">
                  Placeholder profile
                </p>
              )}
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-5 text-sm text-ink-soft hover:text-cobalt"
              >
                <Linkedin size={16} aria-hidden />
                <span>LinkedIn</span>
                <span className="sr-only">— {member.name}</span>
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-8 max-w-prose text-sm text-ink-muted">{teamNote}</p>
      </Reveal>
    </Section>
  );
}
