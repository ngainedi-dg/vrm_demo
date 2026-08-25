"use client";

import { useMemo, useState } from "react";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { getRisksForVendor } from "@/lib/store/selectors";
import { SectionHeaderWithAction } from "@/components/shared/SectionHeaderWithAction";
import { RiskObligationCard } from "./RiskObligationCard";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { FilterSelectValue } from "@/components/shared/FilterSelectValue";
import { isRiskOverdue } from "@/lib/status";
import { useHashHighlight } from "@/lib/useHashHighlight";
import type { RiskStatus, Severity } from "@/lib/types";

const SEVERITIES: Severity[] = ["Low", "Medium", "High", "Critical"];
const STATUSES: RiskStatus[] = ["Open", "Monitoring", "Mitigated", "Completed", "Accepted", "Overdue"];

export function RisksObligationsTab({ vendorId }: { vendorId: string }) {
  const store = useVendorStore();
  const risks = useMemo(() => getRisksForVendor(store, vendorId), [store, vendorId]);
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const highlighted = useHashHighlight();

  const overdueCount = risks.filter((r) => isRiskOverdue(r.status, r.dueOrReviewDate)).length;

  const filtered = risks.filter((r) => {
    if (severityFilter !== "all" && r.severity !== severityFilter) return false;
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    return true;
  });

  return (
    <div>
      <SectionHeaderWithAction title="Risks & Obligations" count={risks.length} />

      <div className="mb-4 flex flex-wrap gap-4 text-sm">
        <span className="text-slate-500">
          <span className="font-semibold text-danger">{overdueCount}</span> overdue
        </span>
        <span className="text-slate-500">
          <span className="font-semibold text-navy">{risks.filter((r) => r.type === "Risk").length}</span> risks
        </span>
        <span className="text-slate-500">
          <span className="font-semibold text-navy">{risks.filter((r) => r.type === "Contract obligation").length}</span> contract obligations
        </span>
        <span className="text-slate-500">
          <span className="font-semibold text-navy">{risks.filter((r) => r.type === "Operational follow-up").length}</span> follow-ups
        </span>
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <Select value={severityFilter} onValueChange={(v) => setSeverityFilter(v ?? "all")}>
          <SelectTrigger className="w-40"><FilterSelectValue allLabel="All severities" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All severities</SelectItem>
            {SEVERITIES.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? "all")}>
          <SelectTrigger className="w-40"><FilterSelectValue allLabel="All statuses" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {STATUSES.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {filtered.map((r) => (
          <RiskObligationCard key={r.id} risk={r} highlighted={highlighted === r.id} />
        ))}
        {filtered.length === 0 && <p className="text-sm text-slate-500">No matching records.</p>}
      </div>
    </div>
  );
}
