import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Activity,
  Commitment,
  Contract,
  Decision,
  Document,
  HandoverBrief,
  InternalAssignment,
  LifecycleStageRecord,
  NegotiationItem,
  RiskObligation,
  User,
  Vendor,
  VendorContact,
} from "@/lib/types";
import {
  ACTIVITIES,
  COMMITMENTS,
  CONTRACTS,
  DECISIONS,
  DOCUMENTS,
  INTERNAL_ASSIGNMENTS,
  LIFECYCLE_STAGE_RECORDS,
  NEGOTIATION_ITEMS,
  RISK_OBLIGATIONS,
  SEED_VERSION,
  USERS,
  VENDORS,
  VENDOR_CONTACTS,
} from "@/lib/seed";

interface VendorStoreData {
  seedVersion: string;
  users: User[];
  vendors: Vendor[];
  vendorContacts: VendorContact[];
  internalAssignments: InternalAssignment[];
  lifecycleStageRecords: LifecycleStageRecord[];
  activities: Activity[];
  negotiationItems: NegotiationItem[];
  decisions: Decision[];
  commitments: Commitment[];
  contracts: Contract[];
  documents: Document[];
  riskObligations: RiskObligation[];
  handoverBriefs: HandoverBrief[];
}

interface VendorStoreActions {
  addActivity: (activity: Activity) => void;
  toggleActivityImportant: (id: string) => void;
  addNegotiation: (item: NegotiationItem) => void;
  updateNegotiation: (id: string, patch: Partial<NegotiationItem>) => void;
  addVendor: (vendor: Vendor) => void;
  addInternalAssignment: (assignment: InternalAssignment) => void;
  saveHandoverBrief: (brief: HandoverBrief) => void;
  resetDemoData: () => void;
}

export type VendorStore = VendorStoreData & VendorStoreActions;

function seedData(): VendorStoreData {
  return {
    seedVersion: SEED_VERSION,
    users: USERS,
    vendors: VENDORS,
    vendorContacts: VENDOR_CONTACTS,
    internalAssignments: INTERNAL_ASSIGNMENTS,
    lifecycleStageRecords: LIFECYCLE_STAGE_RECORDS,
    activities: ACTIVITIES,
    negotiationItems: NEGOTIATION_ITEMS,
    decisions: DECISIONS,
    commitments: COMMITMENTS,
    contracts: CONTRACTS,
    documents: DOCUMENTS,
    riskObligations: RISK_OBLIGATIONS,
    handoverBriefs: [],
  };
}

export const useVendorStore = create<VendorStore>()(
  persist(
    (set) => ({
      ...seedData(),

      addActivity: (activity) => set((s) => ({ activities: [...s.activities, activity] })),

      toggleActivityImportant: (id) =>
        set((s) => ({
          activities: s.activities.map((a) => (a.id === id ? { ...a, isImportant: !a.isImportant } : a)),
        })),

      addNegotiation: (item) => set((s) => ({ negotiationItems: [...s.negotiationItems, item] })),

      updateNegotiation: (id, patch) =>
        set((s) => ({
          negotiationItems: s.negotiationItems.map((n) => (n.id === id ? { ...n, ...patch } : n)),
        })),

      addVendor: (vendor) => set((s) => ({ vendors: [...s.vendors, vendor] })),

      addInternalAssignment: (assignment) =>
        set((s) => ({ internalAssignments: [...s.internalAssignments, assignment] })),

      saveHandoverBrief: (brief) =>
        set((s) => ({
          handoverBriefs: [...s.handoverBriefs.filter((b) => b.vendorId !== brief.vendorId), brief],
        })),

      resetDemoData: () => set(seedData()),
    }),
    {
      name: "vendor360:v1",
      onRehydrateStorage: () => (state) => {
        if (state && state.seedVersion !== SEED_VERSION) {
          state.resetDemoData();
        }
      },
    },
  ),
);
