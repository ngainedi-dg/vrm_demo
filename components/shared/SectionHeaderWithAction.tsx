interface SectionHeaderWithActionProps {
  title: string;
  count?: number;
  action?: React.ReactNode;
}

export function SectionHeaderWithAction({ title, count, action }: SectionHeaderWithActionProps) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-bold text-navy">{title}</h2>
        {count !== undefined && (
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-tint px-1.5 text-xs font-semibold text-brand">
            {count}
          </span>
        )}
      </div>
      {action}
    </div>
  );
}
