"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { nextId } from "@/lib/ids";
import { DEMO_TODAY } from "@/lib/dates";
import { VENDOR_CATEGORIES, type Vendor } from "@/lib/types";
import { vendorFormSchema, type VendorFormValues } from "@/lib/validation/vendorSchema";

interface AddVendorFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DEFAULTS: VendorFormValues = {
  name: "",
  category: VENDOR_CATEGORIES[0],
  criticality: "Medium",
  annualValue: "",
  renewalDate: "",
  businessOwnerUserId: "",
};

export function AddVendorFormModal({ open, onOpenChange }: AddVendorFormModalProps) {
  const vendors = useVendorStore((s) => s.vendors);
  const users = useVendorStore((s) => s.users);
  const internalAssignments = useVendorStore((s) => s.internalAssignments);
  const addVendor = useVendorStore((s) => s.addVendor);
  const addInternalAssignment = useVendorStore((s) => s.addInternalAssignment);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { register, handleSubmit, watch, setValue, reset } = useForm<VendorFormValues>({
    resolver: zodResolver(vendorFormSchema),
    defaultValues: DEFAULTS,
  });

  async function onSubmit(values: VendorFormValues) {
    const id = nextId("V", vendors.map((v) => v.id));
    const vendor: Vendor = {
      id,
      name: values.name,
      category: values.category as Vendor["category"],
      lifecycleStage: "Need identified",
      criticality: values.criticality as Vendor["criticality"],
      riskLevel: "Medium",
      relationshipHealth: "Good",
      annualValue: Number(values.annualValue),
      renewalDate: values.renewalDate,
      renewalNoticeDays: 90,
      contractStartDate: DEMO_TODAY,
      contractEndDate: values.renewalDate,
      productsServices: [],
      businessUnitsSupported: [],
      dataSystemsInvolved: "",
      relationshipDescription: "",
      originalBusinessNeed: "",
      whySelected: "",
      alternativesConsidered: [],
      strategicImportance: "",
      knownDependencies: "",
      primaryContractId: "",
      createdAt: DEMO_TODAY,
      updatedAt: DEMO_TODAY,
    };
    try {
      setSubmitError(null);
      await addVendor(vendor);
      await addInternalAssignment({
        id: nextId("IA", internalAssignments.map((a) => a.id)),
        vendorId: id,
        userId: values.businessOwnerUserId,
        role: "Business owner",
        startDate: DEMO_TODAY,
        isCurrent: true,
      });
      reset(DEFAULTS);
      onOpenChange(false);
    } catch {
      setSubmitError("Couldn't save this vendor. Please try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-navy">Add Vendor</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Vendor name *</Label>
            <input
              className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              {...register("name")}
            />
          </div>
          <div>
            <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Category</Label>
            <Select value={watch("category")} onValueChange={(v) => setValue("category", v ?? DEFAULTS.category)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {VENDOR_CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Criticality</Label>
            <Select value={watch("criticality")} onValueChange={(v) => setValue("criticality", (v ?? DEFAULTS.criticality) as VendorFormValues["criticality"])}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {["Low", "Medium", "High", "Critical"].map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Annual value ($) *</Label>
            <input
              type="number"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              {...register("annualValue")}
            />
          </div>
          <div>
            <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Renewal date *</Label>
            <input
              type="date"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              {...register("renewalDate")}
            />
          </div>
          <div>
            <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Business owner *</Label>
            <Select value={watch("businessOwnerUserId")} onValueChange={(v) => setValue("businessOwnerUserId", v ?? "")}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select an owner">
                  {(v: string | null) => users.find((u) => u.id === v)?.name ?? "Select an owner"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {users.map((u) => (
                  <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {submitError && <p className="text-xs text-danger">{submitError}</p>}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Vendor</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
