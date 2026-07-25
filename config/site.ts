export const site = {
  name: "SORA Platforms, Inc.",
  shortName: "SORA",
  tagline: "Commerce moves here.",
  description:
    "Intelligent infrastructure for autonomous dispensing, real-time beverage intelligence, and consumer delivery.",
  url: "https://soraplatforms.example",
  origin: {
    /**
     * Set `confirmed: true` only when Houston is verified as the company origin
     * in official materials. Rendered in the footer when confirmed.
     */
    city: "Houston",
    region: "Texas",
    confirmed: false,
  },
  status: {
    label: "Pre-launch",
    detail: "Building in Houston, Texas",
  },
  social: {
    linkedin: "https://www.linkedin.com/",
  },
  contact: {
    generalEmail: "hello@soraplatforms.example",
    investorEmail: "investors@soraplatforms.example",
    partnerEmail: "partners@soraplatforms.example",
    talentEmail: "talent@soraplatforms.example",
  },
  legal: {
    disclaimer:
      "This site contains forward-looking statements about products, capabilities, revenue models, and market opportunities. Descriptions of operating workflows, compliance controls, and deployments are subject to venue, regulatory, insurance, and legal approval and may evolve as validation continues.",
    illustrativeData:
      "Metrics, dashboards, and roadmap statuses are illustrative unless explicitly labelled as verified.",
  },
} as const;

export type Site = typeof site;
