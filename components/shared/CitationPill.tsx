"use client";

import Link from "next/link";
import { FileText } from "lucide-react";
import type { Citation } from "@/lib/types";
import { citationHref } from "@/lib/citations";

interface CitationPillProps {
  citation: Citation;
  onNavigate?: () => void;
}

export function CitationPill({ citation, onNavigate }: CitationPillProps) {
  return (
    <Link
      href={citationHref(citation)}
      onClick={onNavigate}
      className="inline-flex items-center gap-1 rounded-full border border-brand-tint-strong bg-brand-tint px-2.5 py-0.5 text-xs font-medium text-brand transition hover:bg-brand-tint-strong"
    >
      <FileText className="h-3 w-3" />
      {citation.label}
    </Link>
  );
}
