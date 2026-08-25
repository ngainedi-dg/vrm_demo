import type { Decision } from "@/lib/types";

export const DECISIONS: Decision[] = [
  {
    id: "D-011",
    vendorId: "V-1001",
    date: "2024-11-15",
    title: "Select Northstar despite higher cost",
    decision: "Selected Northstar Risk Data as the catastrophe data provider despite a higher price than alternatives.",
    rationale:
      "Northstar's stronger historical coverage and better documented data provenance reduced modeling gaps that both Meridian and Atlas would have left open.",
    alternativesConsidered:
      "Meridian Data Exchange (lower cost, weaker history); Atlas Hazard Labs (strong API, insufficient derived-data licensing rights).",
    participants: ["Sarah Mitchell", "Maya Patel", "Elena Ruiz"],
    decisionOwnerUserId: "U-002",
    supportingSourceId: "A-2004",
    reviewAtRenewal: false,
  },
  {
    id: "D-012",
    vendorId: "V-1001",
    date: "2024-11-25",
    title: "Accept a 3-year term for price protection",
    decision: "Accepted a 3-year contract term to lock in the price-escalation cap and secure a waived implementation fee.",
    rationale:
      "Trading commitment length for cost predictability was judged favorable given Northstar's strategic importance to catastrophe modeling.",
    participants: ["Sarah Mitchell", "Maya Patel", "Laura Bennett"],
    decisionOwnerUserId: "U-002",
    relatedNegotiationId: "N-101",
    reviewAtRenewal: true,
  },
  {
    id: "D-013",
    vendorId: "V-1001",
    date: "2024-11-10",
    title: "Accept raw-data redistribution limits",
    decision: "Accepted contractual limits preventing redistribution of raw Northstar records.",
    rationale:
      "Verisk's commercial products rely on derived analytics rather than raw data resale, so the restriction does not constrain current or planned use cases.",
    participants: ["Sarah Mitchell", "Laura Bennett"],
    decisionOwnerUserId: "U-004",
    relatedNegotiationId: "N-102",
    reviewAtRenewal: false,
  },
  {
    id: "D-014",
    vendorId: "V-1001",
    date: "2024-12-10",
    title: "Accept a temporary disaster-recovery evidence gap",
    decision:
      "Accepted a temporary gap in disaster-recovery evidence, subject to remediation, rather than delaying contract execution.",
    rationale:
      "Northstar's SOC 2 report was mid-renewal at signing; a documented remediation timeline was judged an acceptable interim risk given the deal's time sensitivity.",
    participants: ["Priya Nair", "Sarah Mitchell"],
    decisionOwnerUserId: "U-005",
    supportingSourceId: "A-2008",
    relatedNegotiationId: "N-105",
    reviewAtRenewal: true,
  },
  {
    id: "D-017",
    vendorId: "V-1001",
    date: "2026-07-20",
    title: "Reaffirm Northstar priority at ownership handover",
    decision:
      "Confirmed Northstar remains a high-priority relationship after the ownership transition, and prioritized closing open renewal-related items before Year 3 pricing takes effect.",
    rationale:
      "With three open or deferred negotiation items flagged for renewal and a Year 3 escalation approaching, the new owner chose to front-load renewal preparation rather than wait.",
    participants: ["David Chen", "Maya Patel"],
    decisionOwnerUserId: "U-001",
    supportingSourceId: "A-2015",
    reviewAtRenewal: true,
  },
];

export function decisionsForVendor(vendorId: string): Decision[] {
  return DECISIONS.filter((d) => d.vendorId === vendorId);
}
