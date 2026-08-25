import { BarChart3 } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";

export default function ReportsPage() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy">Reports</h1>
        <p className="mt-0.5 text-sm text-slate-500">Portfolio reporting and export</p>
      </div>
      <EmptyState
        icon={BarChart3}
        title="Reports are coming soon"
        description="Custom vendor spend, risk, and renewal reports will be available in a future release. For now, use the Dashboard for portfolio-wide metrics."
      />
    </div>
  );
}
