import Link from "next/link";
import { footerColumns } from "@/config/navigation";
import { site } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const showOrigin = site.origin.confirmed;

  return (
    <footer className="mt-section border-t border-ink/10 bg-cream-50" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="shell grid gap-10 py-16 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Link href="#top" className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
            <span aria-hidden className="inline-block h-3 w-3 rounded-sm bg-cobalt" />
            {site.shortName}
          </Link>
          <p className="mt-4 max-w-xs text-sm text-ink-muted">{site.description}</p>
          {showOrigin && (
            <p className="mt-4 text-sm text-ink-muted">
              {site.origin.city}, {site.origin.region}
            </p>
          )}
        </div>

        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="eyebrow mb-4">{col.title}</p>
            <ul className="space-y-2.5">
              {col.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-soft transition-colors hover:text-cobalt"
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-ink/10">
        <div className="shell flex flex-col gap-4 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Perfect Pour · Pour AI &amp; ARIA · easySIP.
          </p>
          <p className="max-w-xl">{site.legal.illustrativeData}</p>
        </div>
      </div>
    </footer>
  );
}
