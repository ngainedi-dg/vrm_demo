import { StatusBadge } from "./StatusBadge";
import type { StatusTone } from "@/lib/status";

export type MetadataItem =
  | { kind: "status"; label: string; tone: StatusTone }
  | { kind: "text"; label: string; value: string };

interface MetadataPillRowProps {
  items: MetadataItem[];
}

export function MetadataPillRow({ items }: MetadataPillRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {items.map((item, i) =>
        item.kind === "status" ? (
          <StatusBadge key={i} label={item.label} tone={item.tone} />
        ) : (
          <span key={i} className="text-sm text-slate-600">
            <span className="text-xs font-medium tracking-wide text-neutral-tone uppercase">
              {item.label}{" "}
            </span>
            <span className="font-medium text-foreground">{item.value}</span>
          </span>
        ),
      )}
    </div>
  );
}
