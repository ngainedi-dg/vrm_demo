import type { VendorStore } from "./useVendorStore";

export function getVendor(s: VendorStore, vendorId: string) {
  return s.vendors.find((v) => v.id === vendorId);
}

export function getUserName(s: VendorStore, userId: string | undefined): string {
  if (!userId) return "—";
  return s.users.find((u) => u.id === userId)?.name ?? userId;
}

export function getContractForVendor(s: VendorStore, vendorId: string) {
  return s.contracts.find((c) => c.vendorId === vendorId);
}

export function getContactsForVendor(s: VendorStore, vendorId: string) {
  return s.vendorContacts.filter((c) => c.vendorId === vendorId);
}

export function getAssignmentsForVendor(s: VendorStore, vendorId: string) {
  return s.internalAssignments.filter((a) => a.vendorId === vendorId);
}

export function getCurrentAssignee(s: VendorStore, vendorId: string, role: string) {
  return s.internalAssignments.find((a) => a.vendorId === vendorId && a.role === role && a.isCurrent);
}

export function getStagesForVendor(s: VendorStore, vendorId: string) {
  return s.lifecycleStageRecords.filter((r) => r.vendorId === vendorId).sort((a, b) => a.order - b.order);
}

export function getActivitiesForVendor(s: VendorStore, vendorId: string) {
  return s.activities
    .filter((a) => a.vendorId === vendorId)
    .sort((a, b) => new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime());
}

export function getNegotiationsForVendor(s: VendorStore, vendorId: string) {
  return s.negotiationItems.filter((n) => n.vendorId === vendorId);
}

export function getDecisionsForVendor(s: VendorStore, vendorId: string) {
  return s.decisions.filter((d) => d.vendorId === vendorId);
}

export function getCommitmentsForVendor(s: VendorStore, vendorId: string) {
  return s.commitments.filter((c) => c.vendorId === vendorId);
}

export function getDocumentsForVendor(s: VendorStore, vendorId: string) {
  return s.documents.filter((d) => d.vendorId === vendorId);
}

export function getRisksForVendor(s: VendorStore, vendorId: string) {
  return s.riskObligations.filter((r) => r.vendorId === vendorId);
}

export function getHandoverBrief(s: VendorStore, vendorId: string) {
  return s.handoverBriefs.find((b) => b.vendorId === vendorId);
}
