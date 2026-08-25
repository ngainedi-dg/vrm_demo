import type { Document } from "@/lib/types";

export const DOCUMENTS: Document[] = [
  // Northstar Risk Data
  { id: "DOC-3001", vendorId: "V-1001", title: "Northstar RFI Response Package", type: "RFI/RFP", version: "v1.0", date: "2024-08-15", uploadedByUserId: "U-002", tags: ["evaluation"] },
  { id: "DOC-3002", vendorId: "V-1001", title: "Northstar Commercial Proposal — Initial", type: "Proposal", version: "v1.0", date: "2024-09-10", uploadedByUserId: "U-002", tags: ["evaluation", "pricing"] },
  { id: "DOC-3003", vendorId: "V-1001", title: "Northstar Pricing Sheet", type: "Pricing sheet", version: "v2.0", date: "2024-10-05", uploadedByUserId: "U-002", tags: ["pricing"] },
  { id: "DOC-3004", vendorId: "V-1001", title: "Northstar Security Assessment Report", type: "Security assessment", version: "v1.0", date: "2024-10-20", uploadedByUserId: "U-005", tags: ["security"] },
  { id: "DOC-3005", vendorId: "V-1001", title: "Northstar Data Processing Agreement", type: "Data-processing agreement", version: "v1.0", date: "2024-11-10", uploadedByUserId: "U-004", tags: ["data-rights"], relatedContractId: "CT-1001" },
  { id: "DOC-3006", vendorId: "V-1001", title: "Master Agreement Redline", version: "v3.0", type: "Contract redline", date: "2024-12-01", uploadedByUserId: "U-004", tags: ["negotiation"] },
  { id: "DOC-3007", vendorId: "V-1001", title: "Northstar Master Data License Agreement — Executed", type: "Final agreement", version: "v1.0", date: "2024-12-20", uploadedByUserId: "U-004", tags: ["executed"], relatedContractId: "CT-1001" },
  { id: "DOC-3008", vendorId: "V-1001", title: "Northstar SLA Schedule", type: "SLA", version: "v1.0", date: "2024-12-20", uploadedByUserId: "U-003", tags: ["sla"], relatedContractId: "CT-1001" },
  { id: "DOC-3009", vendorId: "V-1001", title: "Q2 2026 Quarterly Business Review Notes", type: "Meeting notes", version: "v1.0", date: "2026-06-15", uploadedByUserId: "U-001", tags: ["qbr"] },
  { id: "DOC-3010", vendorId: "V-1001", title: "Northstar Renewal Proposal — Draft", type: "Renewal proposal", version: "v0.1", date: "2026-08-05", uploadedByUserId: "U-001", tags: ["renewal"], relatedContractId: "CT-1001" },

  // Secondary vendors
  { id: "DOC-3020", vendorId: "V-1002", title: "ClearMetric Subscription Agreement — Executed", type: "Final agreement", version: "v1.0", date: "2024-10-15", uploadedByUserId: "U-003", tags: ["executed"], relatedContractId: "CT-1002" },
  { id: "DOC-3021", vendorId: "V-1003", title: "ApexBridge SOW — Executed", type: "Final agreement", version: "v1.0", date: "2026-03-01", uploadedByUserId: "U-003", tags: ["executed"], relatedContractId: "CT-1003" },
  { id: "DOC-3022", vendorId: "V-1004", title: "SentinelArc MDR Agreement — Executed", type: "Final agreement", version: "v1.0", date: "2024-09-20", uploadedByUserId: "U-003", tags: ["executed"], relatedContractId: "CT-1004" },
  { id: "DOC-3023", vendorId: "V-1005", title: "Nimbus Master Infrastructure Agreement — Executed", type: "Final agreement", version: "v1.0", date: "2025-06-01", uploadedByUserId: "U-003", tags: ["executed"], relatedContractId: "CT-1005" },
];

export function documentsForVendor(vendorId: string): Document[] {
  return DOCUMENTS.filter((d) => d.vendorId === vendorId);
}
