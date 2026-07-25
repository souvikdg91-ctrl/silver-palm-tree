export type Company = {
  id: "perfect-pour" | "pour-ai" | "easysip";
  name: string;
  role: string;
  description: string;
  capabilities: string[];
  sequence?: { label: string; detail: string }[];
  accent: "cobalt" | "ink" | "stone";
};

export const companies: Company[] = [
  {
    id: "perfect-pour",
    name: "Perfect Pour",
    role: "Physical commerce layer",
    description:
      "Autonomous alcohol dispensing built for stadiums, airports, casinos, hotels, and convention centres. Precision pouring, integrated payment, and venue-specific controls.",
    capabilities: [
      "Autonomous dispensing",
      "Age and identity verification",
      "Precision pouring",
      "Payment integration",
      "Real-time inventory",
      "Venue-specific compliance controls",
      "Fleet monitoring",
      "Secure operating records",
    ],
    sequence: [
      { label: "Verify", detail: "Age and identity check before authorisation." },
      { label: "Authorise", detail: "Payment and venue policy confirmed." },
      { label: "Select", detail: "Guest chooses from the venue menu." },
      { label: "Dispense", detail: "Precision pour to spec." },
      { label: "Measure", detail: "Volume and inventory reconciled in real time." },
      { label: "Optimise", detail: "Fleet learns and improves per venue." },
    ],
    accent: "cobalt",
  },
  {
    id: "pour-ai",
    name: "Pour AI & ARIA",
    role: "Intelligence layer",
    description:
      "Real-time operating intelligence, demand forecasting, compliance monitoring, and conversational decision support for beverage operations.",
    capabilities: [
      "Real-time operating intelligence",
      "Demand forecasting",
      "Inventory optimisation",
      "Performance analytics",
      "Compliance monitoring",
      "Predictive maintenance",
      "Venue reporting",
      "Conversational operational assistance",
    ],
    accent: "ink",
  },
  {
    id: "easysip",
    name: "easySIP",
    role: "Consumer access layer",
    description:
      "Consumer discovery, ordering, and delivery for alcohol — sophisticated, verified, and operationally credible from cart to doorstep.",
    capabilities: [
      "Discover",
      "Verify",
      "Order",
      "Track",
      "Receive",
    ],
    sequence: [
      { label: "Discover", detail: "Curated selection tuned to local availability." },
      { label: "Verify", detail: "Identity and eligibility checked at checkout." },
      { label: "Order", detail: "Single checkout across brands and formats." },
      { label: "Track", detail: "Live route and hand-off visibility." },
      { label: "Receive", detail: "Signature and age check on delivery." },
    ],
    accent: "stone",
  },
];
