import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 ease-editorial focus-visible:outline-2";

const variants = {
  primary: "bg-cobalt text-white hover:bg-cobalt-600",
  secondary: "border border-ink/15 text-ink hover:border-ink/40 hover:bg-white/50",
  ghost: "text-ink hover:text-cobalt",
} as const;

export function Button({ href, children, variant = "primary", className, external }: ButtonProps) {
  const classes = cn(base, variants[variant], className);
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
