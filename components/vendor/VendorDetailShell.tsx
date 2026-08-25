"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useState } from "react";
import { Sparkles, Plus } from "lucide-react";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { getCurrentAssignee, getVendor } from "@/lib/store/selectors";
import { RecordDetailHeader } from "@/components/shared/RecordDetailHeader";
import type { MetadataItem } from "@/components/shared/MetadataPillRow";
import { relationshipHealthTone, riskLevelTone, renewalUrgencyTone } from "@/lib/status";
import { formatDate, daysUntil } from "@/lib/dates";
import { formatUSD } from "@/lib/currency";
import { Button } from "@/components/ui/button";
import { LogActivityModal } from "./LogActivityModal";
import { HandoverBriefModal } from "./HandoverBriefModal";

const TABS = [
  { slug: "overview", label: "Overview" },
  { slug: "timeline", label: "Timeline" },
  { slug: "negotiations", label: "Negotiations" },
  { slug: "decisions-commitments", label: "Decisions & Commitments" },
  { slug: "contracts-documents", label: "Contracts & Documents" },
  { slug: "risks-obligations", label: "Risks & Obligations" },
];

export function VendorDetailShell({ children }: { children: React.ReactNode }) {
  const params = useParams<{ vendorId: string }>();
  const pathname = usePathname();
  const vendorId = params.vendorId;
  const vendor = useVendorStore((s) => getVendor(s, vendorId));
  const businessOwner = useVendorStore((s) => getCurrentAssignee(s, vendorId, "Business owner"));
  const procurementOwner = useVendorStore((s) => getCurrentAssignee(s, vendorId, "Procurement owner"));
  const users = useVendorStore((s) => s.users);
  const [logOpen, setLogOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);

  if (!vendor) {
    return <div className="p-8 text-sm text-slate-500">Vendor not found.</div>;
  }

  const ownerName = users.find((u) => u.id === businessOwner?.userId)?.name ?? "Unassigned";
  const procName = users.find((u) => u.id === procurementOwner?.userId)?.name ?? "Unassigned";
  const days = daysUntil(vendor.renewalDate);

  const metadata: MetadataItem[] = [
    { kind: "status", label: vendor.relationshipHealth, tone: relationshipHealthTone(vendor.relationshipHealth) },
    { kind: "status", label: `${vendor.riskLevel} risk`, tone: riskLevelTone(vendor.riskLevel) },
    { kind: "text", label: "Category", value: vendor.category },
    { kind: "text", label: "Stage", value: vendor.lifecycleStage },
    { kind: "text", label: "Business owner", value: ownerName },
    { kind: "text", label: "Procurement", value: procName },
    { kind: "text", label: "Annual value", value: formatUSD(vendor.annualValue) },
    {
      kind: "status",
      label: `Renews ${formatDate(vendor.renewalDate)} (${days >= 0 ? `${days}d` : "overdue"})`,
      tone: renewalUrgencyTone(vendor.renewalDate),
    },
  ];

  return (
    <div className="flex h-full flex-col">
      <RecordDetailHeader
        backHref="/vendors"
        backLabel="Vendors"
        title={vendor.name}
        subtitle={vendor.relationshipDescription}
        metadata={metadata}
        avatarName={vendor.name}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => setLogOpen(true)}>
              <Plus className="h-4 w-4" /> Log Activity
            </Button>
            <Button size="sm" onClick={() => setBriefOpen(true)}>
              <Sparkles className="h-4 w-4" /> Generate Relationship Brief
            </Button>
          </>
        }
      />

      <div className="flex gap-1 overflow-x-auto border-b border-border bg-white px-8">
        {TABS.map((tab) => {
          const href = `/vendors/${vendorId}/${tab.slug}`;
          const active = pathname === href;
          return (
            <Link
              key={tab.slug}
              href={href}
              className={
                "shrink-0 border-b-2 px-3 py-3 text-sm font-medium transition " +
                (active
                  ? "border-brand text-brand"
                  : "border-transparent text-slate-500 hover:text-navy")
              }
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto p-8">{children}</div>

      <LogActivityModal vendorId={vendorId} open={logOpen} onOpenChange={setLogOpen} />
      <HandoverBriefModal vendorId={vendorId} open={briefOpen} onOpenChange={setBriefOpen} />
    </div>
  );
}
