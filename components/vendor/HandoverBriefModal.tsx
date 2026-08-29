"use client";

import { useRef, useState } from "react";
import { Sparkles, RotateCw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CitationPill } from "@/components/shared/CitationPill";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { getHandoverBrief, getUserName, getVendor } from "@/lib/store/selectors";
import { generateHandoverBrief } from "@/lib/brief/generateHandoverBrief";
import { formatDate } from "@/lib/dates";

const GENERATING_STEPS = [
  "Reviewing negotiation history…",
  "Compiling decisions and commitments…",
  "Cross-checking risks and open obligations…",
  "Assembling renewal recommendations…",
];

interface HandoverBriefModalProps {
  vendorId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function HandoverBriefModal({ vendorId, open, onOpenChange }: HandoverBriefModalProps) {
  const store = useVendorStore();
  const saveHandoverBrief = useVendorStore((s) => s.saveHandoverBrief);
  const vendor = useVendorStore((s) => getVendor(s, vendorId));
  const existingBrief = useVendorStore((s) => getHandoverBrief(s, vendorId));

  const [status, setStatus] = useState<"idle" | "generating" | "ready" | "error">("idle");
  const [stepIndex, setStepIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function handleOpenChange(next: boolean) {
    if (next) setStatus(existingBrief ? "ready" : "idle");
    onOpenChange(next);
  }

  function runGeneration() {
    setStatus("generating");
    setStepIndex(0);
    intervalRef.current = setInterval(() => {
      setStepIndex((i) => Math.min(i + 1, GENERATING_STEPS.length - 1));
    }, 420);
    setTimeout(async () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      const brief = generateHandoverBrief(store, vendorId);
      try {
        await saveHandoverBrief(brief);
        setStatus("ready");
      } catch {
        setStatus("error");
      }
    }, 1800);
  }

  const brief = existingBrief;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg font-bold text-navy">
            <Sparkles className="h-5 w-5 text-brand" />
            Relationship Handover Brief — {vendor?.name}
          </DialogTitle>
        </DialogHeader>

        {status === "idle" && (
          <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
            <p className="max-w-sm text-sm text-slate-500">
              Generate a cited summary of this relationship&apos;s history, negotiations, commitments,
              and renewal considerations from the records on file.
            </p>
            <Button onClick={runGeneration}>
              <Sparkles className="h-4 w-4" /> Generate Relationship Brief
            </Button>
          </div>
        )}

        {status === "generating" && (
          <div className="flex flex-col items-center justify-center gap-4 py-16">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-tint-strong border-t-brand" />
            <p className="text-sm font-medium text-slate-600">{GENERATING_STEPS[stepIndex]}</p>
            <div className="w-full max-w-xs space-y-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-2.5 animate-pulse rounded bg-neutral-bg" style={{ width: `${90 - i * 15}%` }} />
              ))}
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
            <p className="text-sm text-danger">Couldn&apos;t save the generated brief. Please try again.</p>
            <Button onClick={runGeneration}>
              <Sparkles className="h-4 w-4" /> Retry
            </Button>
          </div>
        )}

        {status === "ready" && brief && (
          <div className="space-y-6">
            <div className="rounded-lg border border-brand-tint-strong bg-brand-tint px-4 py-3 text-sm text-brand">
              You became the relationship owner on {formatDate(brief.ownershipStartDate)}. This brief
              summarizes the relationship before your ownership.
            </div>

            {brief.sections.map((section) => (
              <div key={section.heading}>
                <h3 className="mb-2 text-sm font-bold text-navy">{section.heading}</h3>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="mb-2 text-sm text-slate-600">
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mb-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                {section.citations.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {section.citations.map((c, i) => (
                      <CitationPill key={i} citation={c} onNavigate={() => onOpenChange(false)} />
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-slate-400">
              <span>
                Generated {formatDate(brief.generatedAt)} for {getUserName(store, brief.newOwnerUserId)}
              </span>
              <Button variant="outline" size="sm" onClick={runGeneration}>
                <RotateCw className="h-3.5 w-3.5" /> Regenerate
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
