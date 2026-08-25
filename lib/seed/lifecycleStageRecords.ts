import { LIFECYCLE_STAGES, type LifecycleStageRecord, type LifecycleStage } from "@/lib/types";
import { VENDORS } from "./vendors";

const NORTHSTAR_STAGES: LifecycleStageRecord[] = [
  {
    id: "LS-1001-1",
    vendorId: "V-1001",
    stage: "Need identified",
    ownerUserId: "U-002",
    startDate: "2024-08-01",
    completionDate: "2024-08-15",
    status: "Completed",
    summary: "Catastrophe Modeling flagged secondary-market data gaps in existing sources needed for a new analytics offering.",
    relatedActivityIds: ["A-2001"],
    order: 1,
  },
  {
    id: "LS-1001-2",
    vendorId: "V-1001",
    stage: "Vendor evaluation",
    ownerUserId: "U-002",
    startDate: "2024-08-15",
    completionDate: "2024-11-15",
    status: "Completed",
    summary: "Evaluated Northstar, Meridian Data Exchange, and Atlas Hazard Labs against coverage, provenance, and API criteria.",
    relatedActivityIds: ["A-2002", "A-2003", "A-2004"],
    order: 2,
  },
  {
    id: "LS-1001-3",
    vendorId: "V-1001",
    stage: "Commercial negotiation",
    ownerUserId: "U-002",
    startDate: "2024-09-20",
    completionDate: "2024-11-28",
    status: "Completed",
    summary: "Negotiated pricing, minimum commitment, SLA, and data-rights terms across seven distinct negotiation items.",
    relatedActivityIds: ["A-2005", "A-2006", "A-2007"],
    order: 3,
  },
  {
    id: "LS-1001-4",
    vendorId: "V-1001",
    stage: "Security and privacy review",
    ownerUserId: "U-005",
    startDate: "2024-10-20",
    completionDate: "2024-12-10",
    status: "Completed",
    summary: "Reviewed Northstar's security posture; accepted a temporary disaster-recovery evidence gap subject to remediation.",
    relatedActivityIds: ["A-2008", "A-2009"],
    order: 4,
  },
  {
    id: "LS-1001-5",
    vendorId: "V-1001",
    stage: "Legal review",
    ownerUserId: "U-004",
    startDate: "2024-11-01",
    completionDate: "2024-12-15",
    status: "Completed",
    summary: "Finalized the Data Processing Agreement and redlined the master agreement across three rounds.",
    relatedActivityIds: ["A-2010"],
    order: 5,
  },
  {
    id: "LS-1001-6",
    vendorId: "V-1001",
    stage: "Approval",
    ownerUserId: "U-003",
    startDate: "2024-12-15",
    completionDate: "2024-12-18",
    status: "Completed",
    summary: "Procurement and Legal signed off on final commercial and contractual terms.",
    relatedActivityIds: ["A-2011"],
    order: 6,
  },
  {
    id: "LS-1001-7",
    vendorId: "V-1001",
    stage: "Contract executed",
    ownerUserId: "U-004",
    startDate: "2024-12-18",
    completionDate: "2024-12-20",
    status: "Completed",
    summary: "Master Data License Agreement executed by both parties.",
    relatedActivityIds: ["A-2012"],
    order: 7,
  },
  {
    id: "LS-1001-8",
    vendorId: "V-1001",
    stage: "Active",
    ownerUserId: "U-001",
    startDate: "2025-01-01",
    status: "Current",
    summary:
      "Contract active; data feeds operational across Claims Analytics, Underwriting Solutions, and Catastrophe Modeling. Ownership transitioned from Sarah Mitchell to David Chen on July 15, 2026.",
    relatedActivityIds: ["A-2013", "A-2014", "A-2015"],
    order: 8,
  },
  {
    id: "LS-1001-9",
    vendorId: "V-1001",
    stage: "Renewal or termination",
    ownerUserId: "U-001",
    status: "Future",
    summary: "Renewal planning begins ahead of the December 2027 contract end and the January 2027 Year 3 price escalation.",
    relatedActivityIds: ["A-2016"],
    order: 9,
  },
];

function genericStagesFor(vendorId: string, ownerUserId: string, currentStage: LifecycleStage): LifecycleStageRecord[] {
  const currentIndex = LIFECYCLE_STAGES.indexOf(currentStage);
  return LIFECYCLE_STAGES.map((stage, i) => {
    const status = i < currentIndex ? "Completed" : i === currentIndex ? "Current" : "Future";
    return {
      id: `LS-${vendorId}-${i + 1}`,
      vendorId,
      stage,
      ownerUserId,
      status,
      summary:
        status === "Completed"
          ? `${stage} completed as part of standard onboarding.`
          : status === "Current"
            ? `Vendor is currently in the ${stage} stage.`
            : `${stage} has not yet begun.`,
      relatedActivityIds: [],
      order: i + 1,
    } satisfies LifecycleStageRecord;
  });
}

export const LIFECYCLE_STAGE_RECORDS: LifecycleStageRecord[] = [
  ...NORTHSTAR_STAGES,
  ...VENDORS.filter((v) => v.id !== "V-1001").flatMap((v) =>
    genericStagesFor(v.id, "U-003", v.lifecycleStage),
  ),
];

export function stagesForVendor(vendorId: string): LifecycleStageRecord[] {
  return LIFECYCLE_STAGE_RECORDS.filter((s) => s.vendorId === vendorId).sort((a, b) => a.order - b.order);
}
