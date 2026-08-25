"use client";

import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { negotiationStatusTone } from "@/lib/status";
import type { NegotiationItem } from "@/lib/types";
import { RotateCcw } from "lucide-react";

interface NegotiationCardProps {
  negotiation: NegotiationItem;
  highlighted?: boolean;
  onClick: () => void;
}

export function NegotiationCard({ negotiation, highlighted, onClick }: NegotiationCardProps) {
  return (
    <button
      id={negotiation.id}
      type="button"
      onClick={onClick}
      className={cn(
        "w-full rounded-xl border border-border bg-white p-4 text-left transition hover:border-brand-tint-strong hover:shadow-sm",
        highlighted && "ring-2 ring-brand",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-navy">{negotiation.topic}</p>
          <p className="mt-0.5 text-xs text-slate-400">{negotiation.category}</p>
        </div>
        <StatusBadge label={negotiation.status} tone={negotiationStatusTone(negotiation.status)} />
      </div>
      <p className="mt-2 line-clamp-2 text-sm text-slate-600">
        {negotiation.finalOutcome ?? negotiation.latestPosition}
      </p>
      <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
        <span>{negotiation.priority} priority</span>
        {negotiation.revisitAtRenewal && (
          <span className="flex items-center gap-1 font-medium text-warning">
            <RotateCcw className="h-3 w-3" /> Revisit at renewal
          </span>
        )}
      </div>
    </button>
  );
}
