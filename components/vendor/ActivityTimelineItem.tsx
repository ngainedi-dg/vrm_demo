"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { ACTIVITY_ICONS } from "@/lib/activity-icons";
import { formatDateTime } from "@/lib/dates";
import { useVendorStore } from "@/lib/store/useVendorStore";
import type { Activity } from "@/lib/types";

interface ActivityTimelineItemProps {
  activity: Activity;
  highlighted?: boolean;
  showVendorPrefix?: boolean;
  vendorName?: string;
}

export function ActivityTimelineItem({
  activity,
  highlighted,
  showVendorPrefix,
  vendorName,
}: ActivityTimelineItemProps) {
  const toggleImportant = useVendorStore((s) => s.toggleActivityImportant);
  const Icon = ACTIVITY_ICONS[activity.type];

  return (
    <div
      id={activity.id}
      className={cn(
        "flex gap-3 rounded-xl border border-border bg-white p-4 transition",
        highlighted && "ring-2 ring-brand",
      )}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-tint">
        <Icon className="h-4 w-4 text-brand" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-navy">
              {showVendorPrefix && vendorName && <span className="text-slate-400">{vendorName} · </span>}
              {activity.title}
            </p>
            <p className="text-xs text-slate-400">
              {activity.type} · {formatDateTime(activity.occurredAt)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              toggleImportant(activity.id).catch((err) => console.error(err));
            }}
            title="Mark as important"
            className="shrink-0"
          >
            <Star
              className={cn(
                "h-4 w-4",
                activity.isImportant ? "fill-warning text-warning" : "text-slate-300 hover:text-warning",
              )}
            />
          </button>
        </div>
        {activity.summary && <p className="mt-1.5 text-sm text-slate-600">{activity.summary}</p>}
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
          {activity.internalParticipants.length > 0 && (
            <span>Internal: {activity.internalParticipants.join(", ")}</span>
          )}
          {activity.vendorParticipants.length > 0 && <span>Vendor: {activity.vendorParticipants.join(", ")}</span>}
          {activity.relatedNegotiationId && <span>Negotiation {activity.relatedNegotiationId}</span>}
          {activity.relatedDecisionId && <span>Decision {activity.relatedDecisionId}</span>}
          {activity.relatedCommitmentId && <span>Commitment {activity.relatedCommitmentId}</span>}
          {activity.followUpAction && (
            <span className="font-medium text-warning">
              Follow-up: {activity.followUpAction}
              {activity.followUpDueDate && ` (due ${activity.followUpDueDate})`}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
