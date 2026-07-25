import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  labelledBy?: string;
  className?: string;
  children: React.ReactNode;
};

/** Consistent section landmark with editorial heading block. */
export function Section({ id, eyebrow, title, intro, className, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn("relative py-section", className)}
    >
      <div className="shell">
        {(eyebrow || title || intro) && (
          <header className="max-w-prose">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            {title && (
              <h2 id={headingId} className="text-display font-display font-medium text-balance text-ink">
                {title}
              </h2>
            )}
            {intro && <p className="mt-5 text-lg leading-relaxed text-ink-muted">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
