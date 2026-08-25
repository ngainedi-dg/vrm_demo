"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { getNegotiationsForVendor } from "@/lib/store/selectors";
import { NEGOTIATION_CATEGORIES, NEGOTIATION_STATUSES, type NegotiationItem } from "@/lib/types";
import { SectionHeaderWithAction } from "@/components/shared/SectionHeaderWithAction";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { FilterSelectValue } from "@/components/shared/FilterSelectValue";
import { NegotiationCard } from "./NegotiationCard";
import { NegotiationDetailDrawer } from "./NegotiationDetailDrawer";
import { NegotiationFormModal } from "./NegotiationFormModal";
import { negotiationStatusTone } from "@/lib/status";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useHashHighlight } from "@/lib/useHashHighlight";

export function NegotiationsTab({ vendorId }: { vendorId: string }) {
  const store = useVendorStore();
  const negotiations = useMemo(() => getNegotiationsForVendor(store, vendorId), [store, vendorId]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [renewalOnly, setRenewalOnly] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const highlighted = useHashHighlight();

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const n of negotiations) map.set(n.status, (map.get(n.status) ?? 0) + 1);
    return map;
  }, [negotiations]);

  const filtered = negotiations.filter((n) => {
    if (statusFilter !== "all" && n.status !== statusFilter) return false;
    if (categoryFilter !== "all" && n.category !== categoryFilter) return false;
    if (renewalOnly && !n.revisitAtRenewal) return false;
    return true;
  });

  const selected: NegotiationItem | null = negotiations.find((n) => n.id === openId) ?? null;

  return (
    <div>
      <SectionHeaderWithAction
        title="Negotiations"
        count={negotiations.length}
        action={
          <Button size="sm" onClick={() => setAddOpen(true)}>
            <Plus className="h-4 w-4" /> Add Negotiation
          </Button>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {NEGOTIATION_STATUSES.map((status) => (
          <StatusBadge
            key={status}
            label={`${status} (${counts.get(status) ?? 0})`}
            tone={negotiationStatusTone(status)}
          />
        ))}
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? "all")}>
          <SelectTrigger className="w-44"><FilterSelectValue allLabel="All statuses" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {NEGOTIATION_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={categoryFilter} onValueChange={(v) => setCategoryFilter(v ?? "all")}>
          <SelectTrigger className="w-56"><FilterSelectValue allLabel="All categories" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {NEGOTIATION_CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <label className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 text-sm">
          <input
            type="checkbox"
            checked={renewalOnly}
            onChange={(e) => setRenewalOnly(e.target.checked)}
            className="h-4 w-4 rounded border-border"
          />
          Flagged for renewal only
        </label>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {filtered.map((n) => (
          <NegotiationCard
            key={n.id}
            negotiation={n}
            highlighted={highlighted === n.id}
            onClick={() => setOpenId(n.id)}
          />
        ))}
      </div>

      <NegotiationDetailDrawer vendorId={vendorId} negotiation={selected} onOpenChange={(o) => !o && setOpenId(null)} />
      <NegotiationFormModal vendorId={vendorId} open={addOpen} onOpenChange={setAddOpen} />
    </div>
  );
}
