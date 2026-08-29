"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Users, Mail, StickyNote } from "lucide-react";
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
import { cn } from "@/lib/utils";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { CURRENT_USER } from "@/lib/seed/users";
import { nextId } from "@/lib/ids";
import {
  activityFormSchema,
  LOGGABLE_ACTIVITY_TYPES,
  type ActivityFormValues,
} from "@/lib/validation/activitySchema";
import { DEMO_TODAY } from "@/lib/dates";
import type { Activity } from "@/lib/types";

const TYPE_ICONS = { Call: Phone, Meeting: Users, Email: Mail, "Internal note": StickyNote };

interface LogActivityModalProps {
  vendorId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LogActivityModal({ vendorId, open, onOpenChange }: LogActivityModalProps) {
  const activities = useVendorStore((s) => s.activities);
  const addActivity = useVendorStore((s) => s.addActivity);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ActivityFormValues>({
    resolver: zodResolver(activityFormSchema),
    defaultValues: { type: "Call", title: "", summary: "", occurredAt: DEMO_TODAY },
  });

  const selectedType = watch("type");

  async function onSubmit(values: ActivityFormValues) {
    const activity: Activity = {
      id: nextId("A", activities.map((a) => a.id)),
      vendorId,
      type: values.type,
      title: values.title,
      summary: values.summary ?? "",
      occurredAt: values.occurredAt + "T00:00:00",
      internalParticipants: [CURRENT_USER.name],
      vendorParticipants: [],
      visibility: "Internal",
      createdByUserId: CURRENT_USER.id,
    };
    try {
      setSubmitError(null);
      await addActivity(activity);
      reset();
      onOpenChange(false);
    } catch {
      setSubmitError("Couldn't save this activity. Please try again.");
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) reset();
        onOpenChange(next);
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-navy">Log Activity</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label className="mb-2 text-xs font-medium tracking-wide text-slate-500 uppercase">Type</Label>
            <div className="grid grid-cols-4 gap-2">
              {LOGGABLE_ACTIVITY_TYPES.map((type) => {
                const Icon = TYPE_ICONS[type];
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setValue("type", type)}
                    className={cn(
                      "flex flex-col items-center gap-1 rounded-lg border px-2 py-3 text-xs font-medium transition",
                      active
                        ? "border-brand bg-brand text-white"
                        : "border-border text-slate-500 hover:border-brand-tint-strong",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <Label htmlFor="title" className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">
              Subject <span className="text-danger">*</span>
            </Label>
            <input
              id="title"
              placeholder="e.g. Renewal pricing walkthrough"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              {...register("title")}
            />
            {errors.title && <p className="mt-1 text-xs text-danger">{errors.title.message}</p>}
          </div>

          <div>
            <Label htmlFor="summary" className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">
              Notes
            </Label>
            <Textarea id="summary" placeholder="Add context or notes about this activity…" {...register("summary")} />
          </div>

          <div>
            <Label htmlFor="occurredAt" className="mb-1.5 text-xs font-medium tracking-wide text-slate-500 uppercase">
              Date <span className="text-danger">*</span>
            </Label>
            <input
              id="occurredAt"
              type="date"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              {...register("occurredAt")}
            />
          </div>

          {submitError && <p className="text-xs text-danger">{submitError}</p>}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Log Activity</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
