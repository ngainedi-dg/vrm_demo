"use client";

import { AlertTriangle, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { riskLevelTone, riskStatusTone, isRiskOverdue } from "@/lib/status";
import { getUserName } from "@/lib/store/selectors";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { formatDate } from "@/lib/dates";
import type { RiskObligation } from "@/lib/types";

export function RiskObligationCard({ risk, highlighted }: { risk: RiskObligation; highlighted?: boolean }) {
  const store = useVendorStore();
  const overdue = isRiskOverdue(risk.status, risk.dueOrReviewDate);

  return (
    <div
      id={risk.id}
      className={cn(
        "rounded-xl border border-border bg-white p-4",
        overdue && "border-danger-border bg-danger-bg",
        highlighted && "ring-2 ring-brand",
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-bg">
          <ShieldAlert className="h-4 w-4 text-neutral-tone" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-semibold text-navy">{risk.title}</p>
            <div className="flex shrink-0 gap-1.5">
              <StatusBadge label={risk.severity} tone={riskLevelTone(risk.severity)} />
              <StatusBadge label={risk.status} tone={riskStatusTone(risk.status)} />
            </div>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {risk.type} · {risk.category}
          </p>
          <p className="mt-1.5 text-sm text-slate-600">{risk.description}</p>
          <p className="mt-1.5 text-xs text-slate-500">
            <span className="font-medium">Mitigation:</span> {risk.mitigationOrAction}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>Owner {getUserName(store, risk.ownerUserId)}</span>
            {risk.dueOrReviewDate && (
              <span className={overdue ? "font-semibold text-danger" : undefined}>
                Review {formatDate(risk.dueOrReviewDate)}
              </span>
            )}
            {overdue && (
              <span className="flex items-center gap-1 font-semibold text-danger">
                <AlertTriangle className="h-3.5 w-3.5" /> Overdue
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
