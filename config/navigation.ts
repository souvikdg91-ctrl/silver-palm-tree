export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Opportunity", href: "#opportunity" },
  { label: "Platform", href: "#platform" },
  { label: "Companies", href: "#companies" },
  { label: "Where", href: "#where" },
  { label: "Team", href: "#team" },
  { label: "Investors", href: "#investors" },
  { label: "Contact", href: "#contact" },
];

export const primaryCta = {
  label: "Join the waitlist",
  href: "#contact",
} as const;

export const footerColumns: { title: string; items: NavItem[] }[] = [
  {
    title: "Companies",
    items: [
      { label: "Perfect Pour", href: "#perfect-pour" },
      { label: "Pour AI & ARIA", href: "#pour-ai" },
      { label: "easySIP", href: "#easysip" },
    ],
  },
  {
    title: "Platform",
    items: [
      { label: "Opportunity", href: "#opportunity" },
      { label: "Platform", href: "#platform" },
      { label: "Where", href: "#where" },
      { label: "Team", href: "#team" },
      { label: "Investors", href: "#investors" },
    ],
  },
  {
    title: "Contact",
    items: [
      { label: "General", href: "#contact" },
      { label: "Investors", href: "#investors" },
      { label: "Partners", href: "#contact" },
      { label: "Talent", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
      { label: "Accessibility", href: "#accessibility" },
      { label: "LinkedIn", href: "https://www.linkedin.com/" },
    ],
  },
];
