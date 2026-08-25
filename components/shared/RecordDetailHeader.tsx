import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { MetadataPillRow, type MetadataItem } from "./MetadataPillRow";
import { AvatarInitials } from "./AvatarInitials";

interface RecordDetailHeaderProps {
  backHref: string;
  backLabel: string;
  title: string;
  subtitle?: string;
  metadata: MetadataItem[];
  avatarName?: string;
  actions?: React.ReactNode;
}

export function RecordDetailHeader({
  backHref,
  backLabel,
  title,
  subtitle,
  metadata,
  avatarName,
  actions,
}: RecordDetailHeaderProps) {
  return (
    <div className="border-b border-border bg-white px-8 py-6">
      <Link
        href={backHref}
        className="mb-3 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-brand"
      >
        <ChevronLeft className="h-4 w-4" />
        {backLabel}
      </Link>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">{title}</h1>
          {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-3">
          {actions}
          {avatarName && <AvatarInitials name={avatarName} size="lg" />}
        </div>
      </div>
      <div className="mt-4">
        <MetadataPillRow items={metadata} />
      </div>
    </div>
  );
}
