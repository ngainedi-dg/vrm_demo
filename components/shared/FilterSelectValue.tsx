import { SelectValue } from "@/components/ui/select";

/** base-ui's SelectValue shows the raw value string unless told how to render
 * it — this renders the sentinel "all" value as a friendly label instead. */
export function FilterSelectValue({ allLabel }: { allLabel: string }) {
  return (
    <SelectValue placeholder={allLabel}>
      {(v: string | null) => (v === "all" || v === null ? allLabel : v)}
    </SelectValue>
  );
}
