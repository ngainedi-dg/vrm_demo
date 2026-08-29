"use client";

import { useEffect, useState } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { CURRENT_USER } from "@/lib/seed/users";
import { nextId } from "@/lib/ids";
import { DEMO_TODAY } from "@/lib/dates";
import { NEGOTIATION_CATEGORIES, NEGOTIATION_STATUSES, type NegotiationItem } from "@/lib/types";
import {
  negotiationFormSchema,
  type NegotiationFormValues,
} from "@/lib/validation/negotiationSchema";

interface NegotiationFormModalProps {
  vendorId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing?: NegotiationItem | null;
}

const DEFAULTS: NegotiationFormValues = {
  topic: "",
  category: NEGOTIATION_CATEGORIES[0],
  status: "Open",
  priority: "Medium",
  veriskInitialPosition: "",
  vendorInitialPosition: "",
  latestPosition: "",
  finalOutcome: "",
  concessionByVerisk: "",
  concessionByVendor: "",
  rationale: "",
  revisitAtRenewal: false,
};

export function NegotiationFormModal({ vendorId, open, onOpenChange, editing }: NegotiationFormModalProps) {
  const negotiationItems = useVendorStore((s) => s.negotiationItems);
  const addNegotiation = useVendorStore((s) => s.addNegotiation);
  const updateNegotiation = useVendorStore((s) => s.updateNegotiation);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { register, handleSubmit, watch, setValue, reset } = useForm<NegotiationFormValues>({
    resolver: zodResolver(negotiationFormSchema),
    defaultValues: DEFAULTS,
  });

  useEffect(() => {
    if (open) {
      reset(
        editing
          ? {
              topic: editing.topic,
              category: editing.category,
              status: editing.status,
              priority: editing.priority,
              veriskInitialPosition: editing.veriskInitialPosition,
              vendorInitialPosition: editing.vendorInitialPosition,
              latestPosition: editing.latestPosition,
              finalOutcome: editing.finalOutcome ?? "",
              concessionByVerisk: editing.concessionByVerisk ?? "",
              concessionByVendor: editing.concessionByVendor ?? "",
              rationale: editing.rationale,
              revisitAtRenewal: editing.revisitAtRenewal,
            }
          : DEFAULTS,
      );
    }
  }, [open, editing, reset]);

  async function onSubmit(values: NegotiationFormValues) {
    try {
      setSubmitError(null);
      if (editing) {
        await updateNegotiation(editing.id, values as Partial<NegotiationItem>);
      } else {
        const item: NegotiationItem = {
          id: nextId("N", negotiationItems.map((n) => n.id)),
          vendorId,
          ownerUserId: CURRENT_USER.id,
          openedDate: DEMO_TODAY,
          relatedActivityIds: [],
          isConfidential: false,
          ...values,
          category: values.category as NegotiationItem["category"],
          status: values.status as NegotiationItem["status"],
        };
        await addNegotiation(item);
      }
      onOpenChange(false);
    } catch {
      setSubmitError("Couldn't save this negotiation. Please try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-navy">
            {editing ? "Edit Negotiation" : "Add Negotiation"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Topic *</Label>
            <input
              className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              {...register("topic")}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Category</Label>
              <Select value={watch("category")} onValueChange={(v) => setValue("category", v ?? DEFAULTS.category)}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {NEGOTIATION_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Status</Label>
              <Select value={watch("status")} onValueChange={(v) => setValue("status", v ?? DEFAULTS.status)}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {NEGOTIATION_STATUSES.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Priority</Label>
              <Select value={watch("priority")} onValueChange={(v) => setValue("priority", (v ?? DEFAULTS.priority) as NegotiationFormValues["priority"])}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Low", "Medium", "High"].map((p) => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Verisk&apos;s initial position *</Label>
              <Textarea rows={2} {...register("veriskInitialPosition")} />
            </div>
            <div>
              <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Vendor&apos;s initial position *</Label>
              <Textarea rows={2} {...register("vendorInitialPosition")} />
            </div>
          </div>

          <div>
            <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Latest position *</Label>
            <Textarea rows={2} {...register("latestPosition")} />
          </div>

          <div>
            <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Final outcome</Label>
            <Textarea rows={2} {...register("finalOutcome")} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Concession by Verisk</Label>
              <Textarea rows={2} {...register("concessionByVerisk")} />
            </div>
            <div>
              <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Concession by vendor</Label>
              <Textarea rows={2} {...register("concessionByVendor")} />
            </div>
          </div>

          <div>
            <Label className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">Rationale *</Label>
            <Textarea rows={2} {...register("rationale")} />
          </div>

          <label className="flex items-center gap-2 text-sm text-foreground">
            <input type="checkbox" {...register("revisitAtRenewal")} className="h-4 w-4 rounded border-border" />
            Flag for revisit at renewal
          </label>

          {submitError && <p className="text-xs text-danger">{submitError}</p>}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{editing ? "Save Changes" : "Add Negotiation"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
