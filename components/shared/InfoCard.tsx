import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface InfoRow {
  label: string;
  value: React.ReactNode;
  emphasize?: boolean;
}

interface InfoCardProps {
  title: string;
  rows: InfoRow[];
  action?: React.ReactNode;
  className?: string;
}

export function InfoCard({ title, rows, action, className }: InfoCardProps) {
  return (
    <Card className={cn("border-border shadow-sm", className)}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base font-bold text-navy">{title}</CardTitle>
        {action}
      </CardHeader>
      <CardContent className="space-y-3">
        {rows.map((row, i) => (
          <div key={i} className="flex items-start justify-between gap-4 text-sm">
            <span className="text-xs font-medium tracking-wide text-neutral-tone uppercase">
              {row.label}
            </span>
            <span
              className={cn(
                "text-right",
                row.emphasize ? "font-semibold text-brand" : "font-medium text-foreground",
              )}
            >
              {row.value}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
