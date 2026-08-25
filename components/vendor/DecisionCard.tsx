"use client";

import { Gavel } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatDate } from "@/lib/dates";
import type { Decision } from "@/lib/types";

export function DecisionCard({ decision, highlighted }: { decision: Decision; highlighted?: boolean }) {
  return (
    <div
      id={decision.id}
      className={cn(
        "rounded-xl border border-navy/15 bg-white p-4",
        highlighted && "ring-2 ring-brand",
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy/10">
          <Gavel className="h-4 w-4 text-navy" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-navy">{decision.title}</p>
            <span className="shrink-0 text-xs text-slate-400">{formatDate(decision.date)}</span>
          </div>
          <p className="mt-1 text-sm text-slate-600">{decision.decision}</p>
          <p className="mt-1.5 text-xs text-slate-500">
            <span className="font-medium">Rationale:</span> {decision.rationale}
          </p>
          {decision.alternativesConsidered && (
            <p className="mt-1 text-xs text-slate-500">
              <span className="font-medium">Alternatives:</span> {decision.alternativesConsidered}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">Participants: {decision.participants.join(", ")}</span>
            {decision.reviewAtRenewal && <StatusBadge label="Review at renewal" tone="warning" />}
          </div>
        </div>
      </div>
    </div>
  );
}
