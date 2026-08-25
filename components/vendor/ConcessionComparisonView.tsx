import type { NegotiationItem } from "@/lib/types";

export function ConcessionComparisonView({ negotiation }: { negotiation: NegotiationItem }) {
  return (
    <div className="rounded-xl border border-border bg-white">
      <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-4">
          <p className="mb-1.5 text-xs font-semibold tracking-wide text-neutral-tone uppercase">
            Verisk&apos;s initial position
          </p>
          <p className="text-sm text-foreground">{negotiation.veriskInitialPosition}</p>
        </div>
        <div className="p-4">
          <p className="mb-1.5 text-xs font-semibold tracking-wide text-neutral-tone uppercase">
            Vendor&apos;s initial position
          </p>
          <p className="text-sm text-foreground">{negotiation.vendorInitialPosition}</p>
        </div>
        <div className="bg-brand-tint p-4">
          <p className="mb-1.5 text-xs font-semibold tracking-wide text-brand uppercase">Final outcome</p>
          <p className="text-sm font-medium text-foreground">
            {negotiation.finalOutcome ?? negotiation.latestPosition}
          </p>
        </div>
      </div>

      {(negotiation.concessionByVerisk || negotiation.concessionByVendor) && (
        <div className="grid grid-cols-1 gap-3 border-t border-border p-4 sm:grid-cols-2">
          {negotiation.concessionByVerisk && (
            <div className="rounded-lg border border-brand-tint-strong bg-brand-tint px-3 py-2.5">
              <p className="mb-1 text-xs font-semibold text-brand uppercase">Verisk conceded</p>
              <p className="text-sm text-foreground">{negotiation.concessionByVerisk}</p>
            </div>
          )}
          {negotiation.concessionByVendor && (
            <div className="rounded-lg border border-brand-tint-strong bg-brand-tint px-3 py-2.5">
              <p className="mb-1 text-xs font-semibold text-brand uppercase">Vendor conceded</p>
              <p className="text-sm text-foreground">{negotiation.concessionByVendor}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
