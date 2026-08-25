import type { Citation, CitationRecordType } from "./types";

const TAB_BY_RECORD_TYPE: Record<CitationRecordType, string> = {
  Vendor: "overview",
  LifecycleStageRecord: "overview",
  Activity: "timeline",
  Negotiation: "negotiations",
  Decision: "decisions-commitments",
  Commitment: "decisions-commitments",
  Contract: "contracts-documents",
  Document: "contracts-documents",
  RiskObligation: "risks-obligations",
};

export function citationHref(citation: Citation): string {
  const tab = TAB_BY_RECORD_TYPE[citation.recordType];
  return `/vendors/${citation.vendorId}/${tab}#${citation.recordId}`;
}
