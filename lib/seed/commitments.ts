import type { Commitment } from "@/lib/types";

export const COMMITMENTS: Commitment[] = [
  {
    id: "C-021",
    vendorId: "V-1001",
    madeBy: "Vendor",
    date: "2024-12-01",
    description: "Northstar will deliver monthly refresh capability for historical loss data by Q4 2025.",
    context:
      "Arising from negotiation N-106 on historical-data refresh frequency; documented as a roadmap commitment rather than a contract term.",
    followUpOwnerUserId: "U-001",
    dueDate: "2025-12-31",
    status: "Overdue",
    evidenceOrSource: "Negotiation N-106",
    relatedNegotiationId: "N-106",
    renewalRelevance:
      "If refresh capability remains undelivered, require a binding SLA at renewal rather than accept another roadmap promise.",
    isContractual: false,
  },
  {
    id: "C-022",
    vendorId: "V-1001",
    madeBy: "Vendor",
    date: "2024-12-20",
    description: "Northstar will provide updated SOC 2 evidence annually.",
    context: "Follows from the temporary disaster-recovery evidence gap accepted at signing (Decision D-014).",
    followUpOwnerUserId: "U-005",
    dueDate: "2025-12-20",
    status: "Completed",
    completedDate: "2025-12-15",
    evidenceOrSource: "Security Assessment DOC-3004",
    relatedNegotiationId: "N-105",
    isContractual: true,
  },
  {
    id: "C-023",
    vendorId: "V-1001",
    madeBy: "Verisk",
    date: "2024-12-01",
    description: "Verisk will provide Northstar a 12-month consumption forecast each October.",
    context: "Reciprocal commitment tied to the minimum-commitment negotiation, helping Northstar plan capacity.",
    followUpOwnerUserId: "U-003",
    dueDate: "2026-10-01",
    status: "Open",
    relatedNegotiationId: "N-103",
    renewalRelevance: "Forecast accuracy affects Northstar's willingness to hold current minimum-commitment pricing at renewal.",
    isContractual: false,
  },
  {
    id: "C-024",
    vendorId: "V-1001",
    madeBy: "Vendor",
    date: "2024-12-05",
    description: "Northstar will conduct a data-quality workshop before second-year planning.",
    context: "Offered during onboarding to help the Catastrophe Modeling team plan for Year 2 data usage.",
    followUpOwnerUserId: "U-002",
    dueDate: "2025-12-15",
    status: "Completed",
    completedDate: "2026-01-20",
    evidenceOrSource: "Activity A-2014",
    relatedActivityId: "A-2014",
    isContractual: false,
  },
];

export function commitmentsForVendor(vendorId: string): Commitment[] {
  return COMMITMENTS.filter((c) => c.vendorId === vendorId);
}
