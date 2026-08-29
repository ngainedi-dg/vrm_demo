import { create } from "zustand";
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

interface VendorStoreData {
  isHydrated: boolean;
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
  hydrate: (data: Omit<VendorStoreData, "isHydrated">) => void;
  addActivity: (activity: Activity) => Promise<void>;
  toggleActivityImportant: (id: string) => Promise<void>;
  addNegotiation: (item: NegotiationItem) => Promise<void>;
  updateNegotiation: (id: string, patch: Partial<NegotiationItem>) => Promise<void>;
  addVendor: (vendor: Vendor) => Promise<void>;
  addInternalAssignment: (assignment: InternalAssignment) => Promise<void>;
  saveHandoverBrief: (brief: HandoverBrief) => Promise<void>;
  resetDemoData: () => Promise<void>;
}

export type VendorStore = VendorStoreData & VendorStoreActions;

async function postJson(url: string, body: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const { error } = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(error ?? `Request to ${url} failed`);
  }
  return res.json();
}

async function patchJson(url: string, body: unknown) {
  const res = await fetch(url, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const { error } = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(error ?? `Request to ${url} failed`);
  }
  return res.json();
}

const EMPTY_DATA: VendorStoreData = {
  isHydrated: false,
  users: [],
  vendors: [],
  vendorContacts: [],
  internalAssignments: [],
  lifecycleStageRecords: [],
  activities: [],
  negotiationItems: [],
  decisions: [],
  commitments: [],
  contracts: [],
  documents: [],
  riskObligations: [],
  handoverBriefs: [],
};

export const useVendorStore = create<VendorStore>()((set, get) => ({
  ...EMPTY_DATA,

  hydrate: (data) => set({ ...data, isHydrated: true }),

  addActivity: async (activity) => {
    const { data } = await postJson("/api/activities", activity);
    set((s) => ({ activities: [...s.activities, data] }));
  },

  toggleActivityImportant: async (id) => {
    const current = get().activities.find((a) => a.id === id);
    const { data } = await patchJson(`/api/activities/${id}`, {
      isImportant: !current?.isImportant,
    });
    set((s) => ({
      activities: s.activities.map((a) => (a.id === id ? data : a)),
    }));
  },

  addNegotiation: async (item) => {
    const { data } = await postJson("/api/negotiations", item);
    set((s) => ({ negotiationItems: [...s.negotiationItems, data] }));
  },

  updateNegotiation: async (id, patch) => {
    const { data } = await patchJson(`/api/negotiations/${id}`, patch);
    set((s) => ({
      negotiationItems: s.negotiationItems.map((n) => (n.id === id ? data : n)),
    }));
  },

  addVendor: async (vendor) => {
    const { data } = await postJson("/api/vendors", vendor);
    set((s) => ({ vendors: [...s.vendors, data] }));
  },

  addInternalAssignment: async (assignment) => {
    const { data } = await postJson("/api/internal-assignments", assignment);
    set((s) => ({ internalAssignments: [...s.internalAssignments, data] }));
  },

  saveHandoverBrief: async (brief) => {
    const { data } = await postJson("/api/handover-briefs", brief);
    set((s) => ({
      handoverBriefs: [...s.handoverBriefs.filter((b) => b.vendorId !== brief.vendorId), data],
    }));
  },

  resetDemoData: async () => {
    await postJson("/api/reset", {});
    const res = await fetch("/api/bootstrap");
    const data = await res.json();
    set({ ...data, isHydrated: true });
  },
}));
