"use client";

import { useMemo, useState } from "react";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { getActivitiesForVendor } from "@/lib/store/selectors";
import { ACTIVITY_TYPES, LIFECYCLE_STAGES } from "@/lib/types";
import { ActivityTimelineItem } from "./ActivityTimelineItem";
import { SectionHeaderWithAction } from "@/components/shared/SectionHeaderWithAction";
import { EmptyState } from "@/components/shared/EmptyState";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { FilterSelectValue } from "@/components/shared/FilterSelectValue";
import { Search, Clock } from "lucide-react";
import { useHashHighlight } from "@/lib/useHashHighlight";

export function TimelineTab({ vendorId }: { vendorId: string }) {
  const store = useVendorStore();
  const activities = useMemo(() => getActivitiesForVendor(store, vendorId), [store, vendorId]);
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const highlighted = useHashHighlight();

  const filtered = useMemo(() => {
    return activities.filter((a) => {
      if (typeFilter !== "all" && a.type !== typeFilter) return false;
      if (stageFilter !== "all" && a.relatedLifecycleStage !== stageFilter) return false;
      if (query && !`${a.title} ${a.summary}`.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [activities, typeFilter, stageFilter, query]);

  return (
    <div>
      <SectionHeaderWithAction title="Activity" count={activities.length} />

      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative max-w-xs flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search activities…"
            className="w-full rounded-lg border border-border bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand"
          />
        </div>
        <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v ?? "all")}>
          <SelectTrigger className="w-44">
            <FilterSelectValue allLabel="All types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            {ACTIVITY_TYPES.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={stageFilter} onValueChange={(v) => setStageFilter(v ?? "all")}>
          <SelectTrigger className="w-56">
            <FilterSelectValue allLabel="All lifecycle stages" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All lifecycle stages</SelectItem>
            {LIFECYCLE_STAGES.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Clock} title="No activities match" description="Try clearing filters or search terms." />
      ) : (
        <div className="space-y-3">
          {filtered.map((a) => (
            <ActivityTimelineItem key={a.id} activity={a} highlighted={highlighted === a.id} />
          ))}
        </div>
      )}
    </div>
  );
}
