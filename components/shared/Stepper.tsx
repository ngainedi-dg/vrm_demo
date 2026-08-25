"use client";

import { Check, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { LifecycleStatus } from "@/lib/types";

export interface StepperStep {
  id: string;
  label: string;
  status: LifecycleStatus;
  content: React.ReactNode;
}

interface StepperProps {
  steps: StepperStep[];
}

const NODE_CLASSES: Record<LifecycleStatus, string> = {
  Completed: "bg-brand border-brand text-white",
  Current: "bg-white border-brand text-brand ring-4 ring-brand-tint",
  Future: "bg-white border-neutral-border text-neutral-tone",
  Blocked: "bg-danger-bg border-danger text-danger",
};

const LABEL_CLASSES: Record<LifecycleStatus, string> = {
  Completed: "text-navy",
  Current: "text-brand font-semibold",
  Future: "text-slate-400",
  Blocked: "text-danger",
};

export function Stepper({ steps }: StepperProps) {
  return (
    <div className="flex w-full items-start overflow-x-auto pb-2">
      {steps.map((step, i) => (
        <div key={step.id} className="flex min-w-[7.5rem] flex-1 flex-col items-center">
          <div className="flex w-full items-center">
            <div
              className={cn(
                "h-0.5 flex-1",
                i === 0 ? "invisible" : step.status === "Future" ? "bg-neutral-border" : "bg-brand",
              )}
            />
            <Popover>
              <PopoverTrigger
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition",
                  NODE_CLASSES[step.status],
                )}
              >
                {step.status === "Completed" ? (
                  <Check className="h-4 w-4" />
                ) : step.status === "Blocked" ? (
                  <AlertTriangle className="h-4 w-4" />
                ) : (
                  i + 1
                )}
              </PopoverTrigger>
              <PopoverContent>{step.content}</PopoverContent>
            </Popover>
            <div
              className={cn(
                "h-0.5 flex-1",
                i === steps.length - 1
                  ? "invisible"
                  : steps[i + 1].status === "Future"
                    ? "bg-neutral-border"
                    : "bg-brand",
              )}
            />
          </div>
          <span className={cn("mt-2 px-1 text-center text-xs", LABEL_CLASSES[step.status])}>
            {step.label}
          </span>
        </div>
      ))}
    </div>
  );
}
