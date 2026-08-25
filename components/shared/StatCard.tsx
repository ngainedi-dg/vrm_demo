import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import type { StatusTone } from "@/lib/status";

interface StatCardProps {
  label: string;
  value: string;
  tone?: StatusTone;
  hint?: string;
  onClick?: () => void;
}

const TONE_TEXT: Record<StatusTone, string> = {
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  neutral: "text-foreground",
  brand: "text-brand",
};

export function StatCard({ label, value, tone = "brand", hint, onClick }: StatCardProps) {
  return (
    <Card
      onClick={onClick}
      className={cn("border-border shadow-sm", onClick && "cursor-pointer transition hover:shadow-md")}
    >
      <CardContent className="space-y-1">
        <p className="text-xs font-medium tracking-wide text-neutral-tone uppercase">{label}</p>
        <p className={cn("text-2xl font-bold", TONE_TEXT[tone])}>{value}</p>
        {hint && <p className="text-xs text-slate-500">{hint}</p>}
      </CardContent>
    </Card>
  );
}
