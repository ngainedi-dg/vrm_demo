import type { VendorContact } from "@/lib/types";

export const VENDOR_CONTACTS: VendorContact[] = [
  // Northstar Risk Data
  { id: "VC-001", vendorId: "V-1001", name: "Rachel Foster", role: "Vendor account executive", email: "rachel.foster@northstarrisk.example" },
  { id: "VC-002", vendorId: "V-1001", name: "Derek Simmons", role: "Vendor customer-success/delivery lead", email: "derek.simmons@northstarrisk.example" },
  { id: "VC-003", vendorId: "V-1001", name: "Ana Torres", role: "Vendor security contact", email: "ana.torres@northstarrisk.example" },
  { id: "VC-004", vendorId: "V-1001", name: "Ben Whitfield", role: "Vendor legal contact", email: "ben.whitfield@northstarrisk.example" },

  // ClearMetric Cloud
  { id: "VC-010", vendorId: "V-1002", name: "Nadia Kessler", role: "Vendor account executive", email: "nadia.kessler@clearmetric.example" },
  { id: "VC-011", vendorId: "V-1002", name: "Tom Ridley", role: "Vendor customer-success/delivery lead", email: "tom.ridley@clearmetric.example" },

  // ApexBridge Consulting
  { id: "VC-020", vendorId: "V-1003", name: "Grace Liu", role: "Vendor account executive", email: "grace.liu@apexbridge.example" },
  { id: "VC-021", vendorId: "V-1003", name: "Marcus Ondiek", role: "Vendor customer-success/delivery lead", email: "marcus.ondiek@apexbridge.example" },

  // SentinelArc Security
  { id: "VC-030", vendorId: "V-1004", name: "Sofia Marchetti", role: "Vendor account executive", email: "sofia.marchetti@sentinelarc.example" },
  { id: "VC-031", vendorId: "V-1004", name: "Owen Blake", role: "Vendor security contact", email: "owen.blake@sentinelarc.example" },

  // Nimbus Compute Services
  { id: "VC-040", vendorId: "V-1005", name: "Isabel Duarte", role: "Vendor account executive", email: "isabel.duarte@nimbuscompute.example" },
  { id: "VC-041", vendorId: "V-1005", name: "Chris Palmer", role: "Vendor customer-success/delivery lead", email: "chris.palmer@nimbuscompute.example" },
];

export function contactsForVendor(vendorId: string): VendorContact[] {
  return VENDOR_CONTACTS.filter((c) => c.vendorId === vendorId);
}
