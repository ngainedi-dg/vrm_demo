"use client";

import { Handshake, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { commitmentStatusTone, isCommitmentOverdue } from "@/lib/status";
import { formatDate } from "@/lib/dates";
import { getUserName } from "@/lib/store/selectors";
import { useVendorStore } from "@/lib/store/useVendorStore";
import type { Commitment } from "@/lib/types";

export function CommitmentCard({ commitment, highlighted }: { commitment: Commitment; highlighted?: boolean }) {
  const store = useVendorStore();
  const overdue = isCommitmentOverdue(commitment.status, commitment.dueDate);

  return (
    <div
      id={commitment.id}
      className={cn(
        "rounded-xl border-2 border-dashed bg-white p-4",
        commitment.isContractual ? "border-solid border-border" : "border-neutral-border",
        overdue && "bg-danger-bg",
        highlighted && "ring-2 ring-brand",
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-tint">
          <Handshake className="h-4 w-4 text-brand" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-semibold text-navy">{commitment.description}</p>
            <StatusBadge label={commitment.status} tone={commitmentStatusTone(commitment.status)} />
          </div>
          <p className="mt-1 text-sm text-slate-600">{commitment.context}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>Made by {commitment.madeBy}</span>
            <span>·</span>
            <span>Owner {getUserName(store, commitment.followUpOwnerUserId)}</span>
            <span>·</span>
            <span className={overdue ? "font-semibold text-danger" : undefined}>
              Due {formatDate(commitment.dueDate)}
            </span>
            <StatusBadge
              label={commitment.isContractual ? "Contractual" : "Outside contract"}
              tone={commitment.isContractual ? "neutral" : "brand"}
            />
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
