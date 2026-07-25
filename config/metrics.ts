/**
 * Metrics below are illustrative and intended to describe the shape of the
 * opportunity, not to represent verified market research. Replace values and
 * suffixes as validated data becomes available.
 */
export type Metric = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  note?: string;
  decimals?: number;
};

export const marketMetrics: Metric[] = [
  {
    label: "US alcohol commerce",
    value: 260,
    prefix: "$",
    suffix: "B+",
    note: "Fragmented across venues, brands, and channels.",
  },
  {
    label: "Avg. wait at high-volume venues",
    value: 12,
    suffix: " min",
    note: "Service queues cost operators throughput and per-cap.",
  },
  {
    label: "Labour cost pressure YoY",
    value: 8.4,
    suffix: "%",
    decimals: 1,
    note: "Hospitality margins compressed by staffing gaps.",
  },
  {
    label: "Transactions without linked intelligence",
    value: 71,
    suffix: "%",
    note: "Operators lack per-pour operating data.",
  },
];

export const ecosystemBenefits = [
  {
    audience: "Venue operators",
    benefit: "Throughput, per-cap uplift, and labour reallocation with real-time controls.",
  },
  {
    audience: "Guests",
    benefit: "Shorter queues, consistent pours, and verified service.",
  },
  {
    audience: "Alcohol brands",
    benefit: "Transparent placement data and demand signals at the point of pour.",
  },
  {
    audience: "Concession partners",
    benefit: "Fleet-wide visibility across venues with shared operating standards.",
  },
  {
    audience: "Enterprise operators",
    benefit: "One platform across dispensing, intelligence, and consumer delivery.",
  },
  {
    audience: "Investors",
    benefit: "Compounding data advantage across a connected operating layer.",
  },
];

export const revenueStreams = [
  {
    title: "Hardware deployment",
    detail: "Autonomous dispensing units placed with venue partners.",
    status: "Current focus",
  },
  {
    title: "Fleet SaaS",
    detail: "Subscription for fleet management, monitoring, and firmware.",
    status: "Current focus",
  },
  {
    title: "Transaction revenue",
    detail: "Per-pour economics tied to venue commercial terms.",
    status: "Current focus",
  },
  {
    title: "AI & analytics",
    detail: "Pour AI + ARIA subscriptions for operators and brands.",
    status: "Strategic opportunity",
  },
  {
    title: "Enterprise integrations",
    detail: "POS, ERP, compliance, and identity system integrations.",
    status: "Strategic opportunity",
  },
  {
    title: "Consumer delivery economics",
    detail: "easySIP ordering, delivery, and network revenue.",
    status: "Strategic opportunity",
  },
  {
    title: "Brand media & intelligence",
    detail: "Aggregated, privacy-preserving insight products.",
    status: "Future opportunity",
  },
];

export const venueCategories = [
  { name: "Stadiums & arenas", detail: "High-throughput concourses and premium areas." },
  { name: "Airports", detail: "Post-security bars, lounges, and gate-side service." },
  { name: "Casinos", detail: "Gaming floors and poolside service." },
  { name: "Hotels & resorts", detail: "Lobby, pool, in-room, and event floors." },
  { name: "Convention centres", detail: "Show floors and hospitality suites." },
  { name: "Entertainment venues", detail: "Amphitheatres, theatres, and clubs." },
  { name: "High-volume hospitality", detail: "Multi-outlet operators and festivals." },
];

export const trustPillars = [
  { title: "Age & identity verification", detail: "Layered checks aligned to jurisdictional requirements." },
  { title: "Jurisdictional controls", detail: "Venue and market-specific policy enforcement." },
  { title: "Responsible service", detail: "Escalation paths for over-service and abuse patterns." },
  { title: "Auditability", detail: "Immutable operating records for review." },
  { title: "Privacy", detail: "Data minimisation and consent-first design." },
  { title: "Cybersecurity", detail: "Modern hardening across device, cloud, and identity." },
  { title: "Payment security", detail: "Tokenised transactions through certified processors." },
  { title: "Machine safety", detail: "Interlocks, diagnostics, and controlled failure modes." },
  { title: "Human oversight", detail: "Staff-in-the-loop for edge cases and escalations." },
  { title: "Venue licensing", detail: "Operator retains licensing responsibility per jurisdiction." },
];
