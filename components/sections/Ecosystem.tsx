"use client";

import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { companies } from "@/config/companies";
import { cn } from "@/lib/utils";

/**
 * The SORA operating layer connecting three businesses. Hover/focus reveals a
 * short description without cluttering the default state.
 */
export function Ecosystem() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <Section
      id="platform"
      eyebrow="The SORA ecosystem"
      title="One operating layer. Three connected companies."
      intro="SORA Platforms is the parent technology platform. Each company owns a layer of beverage commerce, connected through one flowing data and commerce pathway."
    >
      <div className="mt-14 grid gap-5 lg:grid-cols-3" id="companies">
        {companies.map((c, i) => {
          const isActive = active === c.id;
          return (
            <Reveal as="article" key={c.id}>
              <div
                id={c.id === "perfect-pour" ? "perfect-pour" : c.id === "pour-ai" ? "pour-ai" : "easysip"}
                tabIndex={0}
                role="group"
                aria-label={`${c.name} — ${c.role}`}
                onMouseEnter={() => setActive(c.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(c.id)}
                onBlur={() => setActive(null)}
                className={cn(
                  "group relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-500 ease-editorial",
                  isActive
                    ? "border-cobalt/40 bg-white/70 shadow-raise"
                    : "border-ink/10 bg-white/40 hover:border-ink/20"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-cobalt">0{i + 1}</span>
                  <span
                    aria-hidden
                    className={cn(
                      "h-2.5 w-2.5 rounded-full transition-colors",
                      c.accent === "cobalt" ? "bg-cobalt" : c.accent === "ink" ? "bg-ink" : "bg-stone-250"
                    )}
                  />
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium text-ink">{c.name}</h3>
                <p className="mt-1 text-sm font-medium text-ink-soft">{c.role}</p>
                <p
                  className={cn(
                    "mt-4 text-sm leading-relaxed text-ink-muted transition-opacity duration-500",
                    isActive ? "opacity-100" : "opacity-80"
                  )}
                >
                  {c.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <p className="mt-8 max-w-prose text-sm text-ink-muted">
          Perfect Pour generates physical transactions. Pour AI and ARIA transform
          operating data into decisions. easySIP connects customers to discovery,
          ordering, and delivery.
        </p>
      </Reveal>
    </Section>
  );
}
