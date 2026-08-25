"use client";

import { useRouter } from "next/navigation";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { getCurrentAssignee, getUserName } from "@/lib/store/selectors";
import { StatCard } from "@/components/shared/StatCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SpendByCategoryChart } from "./SpendByCategoryChart";
import { ActivityTimelineItem } from "@/components/vendor/ActivityTimelineItem";
import { formatUSD } from "@/lib/currency";
import { formatDate, daysUntil } from "@/lib/dates";
import { isCommitmentOverdue, isRiskOverdue, renewalUrgencyTone } from "@/lib/status";
import type { RiskLevel } from "@/lib/types";

const HIGH_RISK_LEVELS: RiskLevel[] = ["Medium-High", "High", "Critical"];

export function DashboardPage() {
  const store = useVendorStore();
  const router = useRouter();

  const activeVendors = store.vendors.length;
  const committedSpend = store.vendors.reduce((sum, v) => sum + v.annualValue, 0);
  const renewalsNext90 = store.vendors.filter((v) => daysUntil(v.renewalDate) <= 90).length;
  const highRiskVendors = store.vendors.filter((v) => HIGH_RISK_LEVELS.includes(v.riskLevel)).length;
  const openNegotiations = store.negotiationItems.filter((n) => n.status === "Open").length;
  const overdueObligations =
    store.commitments.filter((c) => isCommitmentOverdue(c.status, c.dueDate)).length +
    store.riskObligations.filter((r) => isRiskOverdue(r.status, r.dueOrReviewDate)).length;

  const upcomingRenewals = [...store.vendors].sort((a, b) => a.renewalDate.localeCompare(b.renewalDate));

  const vendorsRequiringAttention = store.vendors
    .map((v) => {
      const risks = store.riskObligations.filter((r) => r.vendorId === v.id);
      const commitments = store.commitments.filter((c) => c.vendorId === v.id);
      const negotiations = store.negotiationItems.filter((n) => n.vendorId === v.id);
      const hasHighRisk = risks.some((r) => r.severity === "High" || r.severity === "Critical");
      const hasOverdueCommitment = commitments.some((c) => isCommitmentOverdue(c.status, c.dueDate));
      const hasUnresolvedNegotiation = negotiations.some((n) => n.status === "Open" || n.status === "Deferred");
      const missingComplianceEvidence = risks.some(
        (r) => r.category === "Compliance" && r.status !== "Completed" && r.status !== "Mitigated",
      );
      const days = daysUntil(v.renewalDate);
      const approachingRenewal = days <= 90;

      let reason: string | null = null;
      if (hasHighRisk) reason = "High-severity risk";
      else if (hasOverdueCommitment) reason = "Overdue commitment";
      else if (missingComplianceEvidence) reason = "Compliance evidence due";
      else if (hasUnresolvedNegotiation) reason = "Unresolved negotiation";
      else if (approachingRenewal) reason = days < 0 ? "Renewal overdue" : `Renews in ${days}d`;

      return { vendor: v, reason };
    })
    .filter((x): x is { vendor: (typeof store.vendors)[number]; reason: string } => x.reason !== null);

  const recentActivity = [...store.activities]
    .sort((a, b) => new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime())
    .slice(0, 8);

  return (
    <div className="space-y-8 p-8">
      <div>
        <h1 className="text-2xl font-bold text-navy">Dashboard</h1>
        <p className="mt-0.5 text-sm text-slate-500">Portfolio overview across all vendor relationships</p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Active Vendors" value={String(activeVendors)} />
        <StatCard label="Annual Committed Spend" value={formatUSD(committedSpend)} />
        <StatCard label="Renewals (90 days)" value={String(renewalsNext90)} tone={renewalsNext90 > 0 ? "warning" : "success"} />
        <StatCard label="High-Risk Vendors" value={String(highRiskVendors)} tone={highRiskVendors > 0 ? "danger" : "success"} />
        <StatCard label="Open Negotiations" value={String(openNegotiations)} tone="brand" />
        <StatCard label="Overdue Obligations" value={String(overdueObligations)} tone={overdueObligations > 0 ? "danger" : "success"} />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-bold text-navy">Upcoming Renewals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs font-bold tracking-wide text-navy uppercase">
                    <th className="pb-2">Vendor</th>
                    <th className="pb-2">Category</th>
                    <th className="pb-2">Owner</th>
                    <th className="pb-2 text-right">Annual Value</th>
                    <th className="pb-2 text-right">Renewal Date</th>
                    <th className="pb-2 text-right">Days Left</th>
                    <th className="pb-2 text-right">Readiness</th>
                  </tr>
                </thead>
                <tbody>
                  {upcomingRenewals.map((v) => {
                    const days = daysUntil(v.renewalDate);
                    const tone = renewalUrgencyTone(v.renewalDate);
                    return (
                      <tr
                        key={v.id}
                        className="cursor-pointer border-b border-border last:border-0 hover:bg-canvas"
                        onClick={() => router.push(`/vendors/${v.id}/overview`)}
                      >
                        <td className="py-2.5 font-medium text-navy">{v.name}</td>
                        <td className="py-2.5 text-slate-600">{v.category}</td>
                        <td className="py-2.5 text-slate-600">{getUserName(store, getCurrentAssignee(store, v.id, "Business owner")?.userId)}</td>
                        <td className="py-2.5 text-right font-medium text-brand">{formatUSD(v.annualValue)}</td>
                        <td className="py-2.5 text-right text-slate-600">{formatDate(v.renewalDate)}</td>
                        <td className="py-2.5 text-right text-slate-600">{days}</td>
                        <td className="py-2.5 text-right">
                          <StatusBadge
                            label={days < 0 ? "Overdue" : tone === "danger" ? "Urgent" : tone === "warning" ? "Attention needed" : "On track"}
                            tone={tone}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-bold text-navy">Spend by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <SpendByCategoryChart vendors={store.vendors} />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader>
            <CardTitle className="text-base font-bold text-navy">Vendors Requiring Attention</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {vendorsRequiringAttention.map(({ vendor: v, reason }) => (
              <button
                key={v.id}
                onClick={() => router.push(`/vendors/${v.id}/overview`)}
                className="flex w-full items-center justify-between rounded-lg border border-border px-3 py-2 text-left text-sm transition hover:border-brand-tint-strong hover:bg-brand-tint"
              >
                <span className="font-medium text-navy">{v.name}</span>
                <StatusBadge
                  label={reason}
                  tone={reason === "High-severity risk" || reason === "Overdue commitment" || reason === "Renewal overdue" ? "danger" : "warning"}
                />
              </button>
            ))}
            {vendorsRequiringAttention.length === 0 && (
              <p className="text-sm text-slate-500">No vendors currently need attention.</p>
            )}
          </CardContent>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-bold text-navy">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((a) => (
              <ActivityTimelineItem
                key={a.id}
                activity={a}
                showVendorPrefix
                vendorName={store.vendors.find((v) => v.id === a.vendorId)?.name}
              />
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
