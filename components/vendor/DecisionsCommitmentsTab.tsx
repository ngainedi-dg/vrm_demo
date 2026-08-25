"use client";

import { useMemo } from "react";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { getCommitmentsForVendor, getDecisionsForVendor } from "@/lib/store/selectors";
import { SectionHeaderWithAction } from "@/components/shared/SectionHeaderWithAction";
import { DecisionCard } from "./DecisionCard";
import { CommitmentCard } from "./CommitmentCard";
import { useHashHighlight } from "@/lib/useHashHighlight";

export function DecisionsCommitmentsTab({ vendorId }: { vendorId: string }) {
  const store = useVendorStore();
  const decisions = useMemo(() => getDecisionsForVendor(store, vendorId), [store, vendorId]);
  const commitments = useMemo(() => getCommitmentsForVendor(store, vendorId), [store, vendorId]);
  const highlighted = useHashHighlight();

  return (
    <div className="space-y-8">
      <div>
        <SectionHeaderWithAction title="Decisions" count={decisions.length} />
        <div className="space-y-3">
          {decisions.map((d) => (
            <DecisionCard key={d.id} decision={d} highlighted={highlighted === d.id} />
          ))}
          {decisions.length === 0 && <p className="text-sm text-slate-500">No decisions recorded.</p>}
        </div>
      </div>

      <div>
        <SectionHeaderWithAction title="Commitments" count={commitments.length} />
        <div className="space-y-3">
          {commitments.map((c) => (
            <CommitmentCard key={c.id} commitment={c} highlighted={highlighted === c.id} />
          ))}
          {commitments.length === 0 && <p className="text-sm text-slate-500">No commitments recorded.</p>}
        </div>
      </div>
    </div>
  );
}
