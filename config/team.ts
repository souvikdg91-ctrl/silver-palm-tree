/**
 * Team entries are placeholders. Do not add credentials, biographies,
 * employers, or achievements unless verified. Replace `name`, `expertise`,
 * and `linkedin` with confirmed information.
 */
export type TeamMember = {
  name: string;
  role: string;
  expertise: string;
  responsibility: string;
  linkedin: string;
  placeholder: boolean;
};

export const team: TeamMember[] = [
  {
    name: "Founder name",
    role: "Founder & CEO",
    expertise: "Operating leadership and go-to-market",
    responsibility: "Company strategy, capital markets, and partnerships.",
    linkedin: "https://www.linkedin.com/",
    placeholder: true,
  },
  {
    name: "Founder name",
    role: "Chief Technology Officer",
    expertise: "Hardware, embedded systems, and platform engineering",
    responsibility: "Perfect Pour hardware and the SORA platform.",
    linkedin: "https://www.linkedin.com/",
    placeholder: true,
  },
  {
    name: "Founder name",
    role: "Head of Intelligence",
    expertise: "Data, forecasting, and applied AI",
    responsibility: "Pour AI and ARIA product and models.",
    linkedin: "https://www.linkedin.com/",
    placeholder: true,
  },
  {
    name: "Founder name",
    role: "Head of Compliance",
    expertise: "Regulatory, licensing, and responsible service",
    responsibility: "Jurisdictional controls and audit readiness.",
    linkedin: "https://www.linkedin.com/",
    placeholder: true,
  },
];

export const teamNote =
  "Leadership profiles are placeholders pending verified information. The founding team is composed to combine complementary operating, technology, capital-market, regulatory, and hospitality capabilities.";
