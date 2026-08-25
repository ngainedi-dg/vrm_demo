"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { RiskObligationCard } from "@/components/vendor/RiskObligationCard";
import { CommitmentCard } from "@/components/vendor/CommitmentCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { isCommitmentOverdue, isRiskOverdue } from "@/lib/status";

export default function TasksRisksPage() {
  const store = useVendorStore();
  const router = useRouter();
  const [vendorFilter, setVendorFilter] = useState("all");
  const [tab, setTab] = useState<"risks" | "commitments">("risks");

  const risks = useMemo(
    () => store.riskObligations.filter((r) => vendorFilter === "all" || r.vendorId === vendorFilter),
    [store.riskObligations, vendorFilter],
  );
  const commitments = useMemo(
    () => store.commitments.filter((c) => vendorFilter === "all" || c.vendorId === vendorFilter),
    [store.commitments, vendorFilter],
  );

  const overdueRisks = risks.filter((r) => isRiskOverdue(r.status, r.dueOrReviewDate)).length;
  const overdueCommitments = commitments.filter((c) => isCommitmentOverdue(c.status, c.dueDate)).length;

  return (
    <div className="p-8">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy">Tasks &amp; Risks</h1>
          <p className="mt-0.5 text-sm text-slate-500">
            {overdueRisks + overdueCommitments} overdue item(s) across the portfolio
          </p>
        </div>
        <Select value={vendorFilter} onValueChange={(v) => setVendorFilter(v ?? "all")}>
          <SelectTrigger className="w-52">
            <SelectValue placeholder="All vendors">
              {(v: string | null) => (v && v !== "all" ? store.vendors.find((x) => x.id === v)?.name : "All vendors")}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All vendors</SelectItem>
            {store.vendors.map((v) => (
              <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mb-4 flex gap-1 border-b border-border">
        {(["risks", "commitments"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={
              "border-b-2 px-3 py-2 text-sm font-medium capitalize transition " +
              (tab === t ? "border-brand text-brand" : "border-transparent text-slate-500 hover:text-navy")
            }
          >
            {t === "risks" ? `Risks & Obligations (${risks.length})` : `Commitments (${commitments.length})`}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {tab === "risks"
          ? risks.map((r) => (
              <div key={r.id} onClick={() => router.push(`/vendors/${r.vendorId}/risks-obligations#${r.id}`)} className="cursor-pointer">
                <p className="mb-1 text-xs font-medium text-slate-400">{store.vendors.find((v) => v.id === r.vendorId)?.name}</p>
                <RiskObligationCard risk={r} />
              </div>
            ))
          : commitments.map((c) => (
              <div key={c.id} onClick={() => router.push(`/vendors/${c.vendorId}/decisions-commitments#${c.id}`)} className="cursor-pointer">
                <p className="mb-1 text-xs font-medium text-slate-400">{store.vendors.find((v) => v.id === c.vendorId)?.name}</p>
                <CommitmentCard commitment={c} />
              </div>
            ))}
        {tab === "risks" && risks.length === 0 && <p className="text-sm text-slate-500">No records.</p>}
        {tab === "commitments" && commitments.length === 0 && <p className="text-sm text-slate-500">No records.</p>}
      </div>
    </div>
  );
}
