/**
 * Roadmap statuses are placeholders. Update `status` and `dependency` values
 * as milestones progress. Allowed status: "planned" | "in-progress" | "complete".
 */
export type MilestoneStatus = "planned" | "in-progress" | "complete";

export type Milestone = {
  id: string;
  phase: string;
  objective: string;
  proof: string;
  status: MilestoneStatus;
  dependency: string;
};

export const roadmap: Milestone[] = [
  {
    id: "product-validation",
    phase: "Product validation",
    objective: "Confirm the autonomous dispensing sequence end to end.",
    proof: "Repeatable verify-to-optimise cycle in a controlled setting.",
    status: "in-progress",
    dependency: "Engineering prototype and test protocol.",
  },
  {
    id: "regulatory-pathway",
    phase: "Regulatory pathway",
    objective: "Map compliance requirements across target jurisdictions.",
    proof: "Documented pathway with counsel and venue input.",
    status: "in-progress",
    dependency: "Jurisdiction selection and legal review.",
  },
  {
    id: "oem-engineering",
    phase: "OEM engineering",
    objective: "Partner for manufacturable, durable hardware.",
    proof: "Design-for-manufacture package and unit costs.",
    status: "planned",
    dependency: "Validated prototype specification.",
  },
  {
    id: "controlled-pilot",
    phase: "Controlled pilot",
    objective: "Operate units in a live, supervised venue setting.",
    proof: "Pilot report on uptime, throughput, and compliance.",
    status: "planned",
    dependency: "Venue agreement and regulatory clearance.",
  },
  {
    id: "commercial-validation",
    phase: "Commercial validation",
    objective: "Prove unit economics and operator value.",
    proof: "Per-venue economics and renewal intent.",
    status: "planned",
    dependency: "Successful pilot outcomes.",
  },
  {
    id: "texas-expansion",
    phase: "Texas expansion",
    objective: "Scale within the home market.",
    proof: "Multi-venue deployment with shared operating standards.",
    status: "planned",
    dependency: "Commercial validation and supply readiness.",
  },
  {
    id: "multi-state-scale",
    phase: "Multi-state scale",
    objective: "Expand into additional states.",
    proof: "Repeatable jurisdiction onboarding playbook.",
    status: "planned",
    dependency: "Texas expansion and regulatory templates.",
  },
  {
    id: "platform-growth",
    phase: "Platform growth",
    objective: "Deepen intelligence and consumer layers.",
    proof: "Cross-company data and revenue compounding.",
    status: "planned",
    dependency: "Installed fleet and data volume.",
  },
];
