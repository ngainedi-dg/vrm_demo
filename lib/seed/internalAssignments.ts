import type { InternalAssignment } from "@/lib/types";

export const INTERNAL_ASSIGNMENTS: InternalAssignment[] = [
  // Northstar Risk Data (V-1001) — the ownership transition at the heart of the demo.
  { id: "IA-001", vendorId: "V-1001", userId: "U-002", role: "Previous owner", startDate: "2024-08-01", endDate: "2026-07-15", isCurrent: false },
  { id: "IA-002", vendorId: "V-1001", userId: "U-001", role: "Business owner", startDate: "2026-07-15", isCurrent: true },
  { id: "IA-003", vendorId: "V-1001", userId: "U-003", role: "Procurement owner", startDate: "2024-08-01", isCurrent: true },
  { id: "IA-004", vendorId: "V-1001", userId: "U-004", role: "Legal contact", startDate: "2024-08-01", isCurrent: true },
  { id: "IA-005", vendorId: "V-1001", userId: "U-005", role: "Security contact", startDate: "2024-08-01", isCurrent: true },

  // ClearMetric Cloud (V-1002)
  { id: "IA-010", vendorId: "V-1002", userId: "U-006", role: "Business owner", startDate: "2024-07-01", isCurrent: true },
  { id: "IA-011", vendorId: "V-1002", userId: "U-003", role: "Procurement owner", startDate: "2024-07-01", isCurrent: true },
  { id: "IA-012", vendorId: "V-1002", userId: "U-004", role: "Legal contact", startDate: "2024-07-01", isCurrent: true },

  // ApexBridge Consulting (V-1003)
  { id: "IA-020", vendorId: "V-1003", userId: "U-007", role: "Business owner", startDate: "2026-01-15", isCurrent: true },
  { id: "IA-021", vendorId: "V-1003", userId: "U-003", role: "Procurement owner", startDate: "2026-01-15", isCurrent: true },
  { id: "IA-022", vendorId: "V-1003", userId: "U-004", role: "Legal contact", startDate: "2026-01-15", isCurrent: true },

  // SentinelArc Security (V-1004)
  { id: "IA-030", vendorId: "V-1004", userId: "U-007", role: "Business owner", startDate: "2024-06-01", isCurrent: true },
  { id: "IA-031", vendorId: "V-1004", userId: "U-003", role: "Procurement owner", startDate: "2024-06-01", isCurrent: true },
  { id: "IA-032", vendorId: "V-1004", userId: "U-004", role: "Legal contact", startDate: "2024-06-01", isCurrent: true },
  { id: "IA-033", vendorId: "V-1004", userId: "U-005", role: "Security contact", startDate: "2024-06-01", isCurrent: true },

  // Nimbus Compute Services (V-1005)
  { id: "IA-040", vendorId: "V-1005", userId: "U-006", role: "Business owner", startDate: "2025-02-01", isCurrent: true },
  { id: "IA-041", vendorId: "V-1005", userId: "U-003", role: "Procurement owner", startDate: "2025-02-01", isCurrent: true },
  { id: "IA-042", vendorId: "V-1005", userId: "U-004", role: "Legal contact", startDate: "2025-02-01", isCurrent: true },
  { id: "IA-043", vendorId: "V-1005", userId: "U-005", role: "Security contact", startDate: "2025-02-01", isCurrent: true },
];

export function assignmentsForVendor(vendorId: string): InternalAssignment[] {
  return INTERNAL_ASSIGNMENTS.filter((a) => a.vendorId === vendorId);
}

export function currentAssignee(
  vendorId: string,
  role: InternalAssignment["role"],
): InternalAssignment | undefined {
  return INTERNAL_ASSIGNMENTS.find((a) => a.vendorId === vendorId && a.role === role && a.isCurrent);
}
