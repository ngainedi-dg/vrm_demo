"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { ConcessionComparisonView } from "./ConcessionComparisonView";
import { NegotiationFormModal } from "./NegotiationFormModal";
import { negotiationStatusTone } from "@/lib/status";
import { formatDate } from "@/lib/dates";
import type { NegotiationItem } from "@/lib/types";

interface NegotiationDetailDrawerProps {
  vendorId: string;
  negotiation: NegotiationItem | null;
  onOpenChange: (open: boolean) => void;
}

export function NegotiationDetailDrawer({ vendorId, negotiation, onOpenChange }: NegotiationDetailDrawerProps) {
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <Sheet open={!!negotiation} onOpenChange={onOpenChange}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
          {negotiation && (
            <>
              <SheetHeader>
                <div className="flex items-start justify-between gap-2 pr-8">
                  <SheetTitle className="text-lg font-bold text-navy">{negotiation.topic}</SheetTitle>
                  <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <StatusBadge label={negotiation.status} tone={negotiationStatusTone(negotiation.status)} />
                  <StatusBadge label={negotiation.category} tone="neutral" />
                  <StatusBadge label={`${negotiation.priority} priority`} tone="neutral" />
                  {negotiation.revisitAtRenewal && <StatusBadge label="Revisit at renewal" tone="warning" />}
                </div>
              </SheetHeader>

              <div className="space-y-5 px-4 pb-6">
                <ConcessionComparisonView negotiation={negotiation} />

                <div>
                  <p className="mb-1 text-xs font-semibold tracking-wide text-neutral-tone uppercase">Rationale</p>
                  <p className="text-sm text-foreground">{negotiation.rationale}</p>
                </div>

                {negotiation.renewalImplication && (
                  <div className="rounded-lg border border-warning-border bg-warning-bg px-3 py-2.5">
                    <p className="mb-1 text-xs font-semibold text-warning uppercase">Renewal implication</p>
                    <p className="text-sm text-foreground">{negotiation.renewalImplication}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-neutral-tone uppercase">Opened</p>
                    <p>{formatDate(negotiation.openedDate)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-neutral-tone uppercase">Resolved</p>
                    <p>{negotiation.resolvedDate ? formatDate(negotiation.resolvedDate) : "—"}</p>
                  </div>
                  {negotiation.contractDocumentRef && (
                    <div className="col-span-2">
                      <p className="text-xs font-semibold tracking-wide text-neutral-tone uppercase">Contract reference</p>
                      <p>{negotiation.contractDocumentRef}</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <NegotiationFormModal vendorId={vendorId} open={editOpen} onOpenChange={setEditOpen} editing={negotiation} />
    </>
  );
}
