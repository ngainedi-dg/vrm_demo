import { cn } from "@/lib/utils";

// Small, restrained palette of blue/navy tints only — no rainbow avatar colors,
// consistent with the "no consumer-app styling" design requirement.
const PALETTE = [
  "bg-brand text-white",
  "bg-navy text-white",
  "bg-[#5B8FA8] text-white",
  "bg-[#00568A] text-white",
];

function hashString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

interface AvatarInitialsProps {
  name: string;
  initials?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<string, string> = {
  sm: "h-7 w-7 text-[11px]",
  md: "h-9 w-9 text-sm",
  lg: "h-12 w-12 text-base",
};

export function AvatarInitials({ name, initials, size = "md", className }: AvatarInitialsProps) {
  const label =
    initials ??
    name
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  const colorClass = PALETTE[hashString(name) % PALETTE.length];

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold",
        SIZE_CLASSES[size],
        colorClass,
        className,
      )}
      title={name}
    >
      {label}
    </span>
  );
}
