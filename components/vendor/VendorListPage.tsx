"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Search } from "lucide-react";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { getCurrentAssignee, getUserName } from "@/lib/store/selectors";
import { VENDOR_CATEGORIES, LIFECYCLE_STAGES, type Vendor, type Severity } from "@/lib/types";
import { DataTable, type DataTableColumn } from "@/components/shared/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { FilterSelectValue } from "@/components/shared/FilterSelectValue";
import { Button } from "@/components/ui/button";
import { AddVendorFormModal } from "./AddVendorFormModal";
import { relationshipHealthTone, riskLevelTone } from "@/lib/status";
import { formatDate } from "@/lib/dates";
import { formatUSD } from "@/lib/currency";

const RISK_LEVELS = ["Low", "Medium", "Medium-High", "High", "Critical"];
const CRITICALITIES = ["Low", "Medium", "High", "Critical"];

export function VendorListPage({ initialQuery }: { initialQuery: string }) {
  const store = useVendorStore();
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("all");
  const [stage, setStage] = useState("all");
  const [risk, setRisk] = useState("all");
  const [criticality, setCriticality] = useState("all");
  const [owner, setOwner] = useState("all");
  const [addOpen, setAddOpen] = useState(false);

  const ownerName = (vendorId: string) =>
    getUserName(store, getCurrentAssignee(store, vendorId, "Business owner")?.userId);

  const filtered = useMemo(() => {
    return store.vendors.filter((v) => {
      if (category !== "all" && v.category !== category) return false;
      if (stage !== "all" && v.lifecycleStage !== stage) return false;
      if (risk !== "all" && v.riskLevel !== risk) return false;
      if (criticality !== "all" && v.criticality !== criticality) return false;
      const owningUser = ownerName(v.id);
      if (owner !== "all" && owningUser !== owner) return false;
      if (query) {
        const haystack = `${v.name} ${v.productsServices.join(" ")} ${owningUser}`.toLowerCase();
        if (!haystack.includes(query.toLowerCase())) return false;
      }
      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.vendors, store.internalAssignments, category, stage, risk, criticality, owner, query]);

  const columns: DataTableColumn<Vendor>[] = [
    {
      key: "name",
      header: "Vendor",
      sortValue: (v) => v.name,
      render: (v) => <span className="font-semibold text-navy">{v.name}</span>,
    },
    { key: "category", header: "Category", sortValue: (v) => v.category, render: (v) => v.category },
    { key: "stage", header: "Lifecycle Stage", render: (v) => v.lifecycleStage },
    { key: "owner", header: "Business Owner", render: (v) => ownerName(v.id) },
    {
      key: "criticality",
      header: "Criticality",
      sortValue: (v) => v.criticality,
      render: (v) => <StatusBadge label={v.criticality} tone={riskLevelTone(v.criticality as Severity)} />,
    },
    {
      key: "risk",
      header: "Risk",
      sortValue: (v) => v.riskLevel,
      render: (v) => <StatusBadge label={v.riskLevel} tone={riskLevelTone(v.riskLevel)} />,
    },
    {
      key: "value",
      header: "Annual Value",
      align: "right",
      sortValue: (v) => v.annualValue,
      render: (v) => <span className="font-semibold text-brand">{formatUSD(v.annualValue)}</span>,
    },
    {
      key: "renewal",
      header: "Renewal Date",
      align: "right",
      sortValue: (v) => v.renewalDate,
      render: (v) => formatDate(v.renewalDate),
    },
    {
      key: "health",
      header: "Health",
      render: (v) => <StatusBadge label={v.relationshipHealth} tone={relationshipHealthTone(v.relationshipHealth)} />,
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy">Vendors</h1>
          <p className="mt-0.5 text-sm text-slate-500">{store.vendors.length} vendors in the portfolio</p>
        </div>
        <Button onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4" /> Add Vendor
        </Button>
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative max-w-xs flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              router.replace("/vendors");
            }}
            placeholder="Search vendor, service, or owner…"
            className="w-full rounded-lg border border-border bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand"
          />
        </div>
        <Select value={category} onValueChange={(v) => setCategory(v ?? "all")}>
          <SelectTrigger className="w-44"><FilterSelectValue allLabel="All categories" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {VENDOR_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={stage} onValueChange={(v) => setStage(v ?? "all")}>
          <SelectTrigger className="w-48"><FilterSelectValue allLabel="All stages" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All stages</SelectItem>
            {LIFECYCLE_STAGES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={risk} onValueChange={(v) => setRisk(v ?? "all")}>
          <SelectTrigger className="w-36"><FilterSelectValue allLabel="All risk levels" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All risk</SelectItem>
            {RISK_LEVELS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={criticality} onValueChange={(v) => setCriticality(v ?? "all")}>
          <SelectTrigger className="w-40"><FilterSelectValue allLabel="All criticality" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All criticality</SelectItem>
            {CRITICALITIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={owner} onValueChange={(v) => setOwner(v ?? "all")}>
          <SelectTrigger className="w-44"><FilterSelectValue allLabel="All owners" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All owners</SelectItem>
            {store.users.map((u) => <SelectItem key={u.id} value={u.name}>{u.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <DataTable
        columns={columns}
        rows={filtered}
        getRowId={(v) => v.id}
        onRowClick={(v) => router.push(`/vendors/${v.id}/overview`)}
      />

      <AddVendorFormModal open={addOpen} onOpenChange={setAddOpen} />
    </div>
  );
}
