"use client";

import { FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface PlaceholderDialogProps {
  title: string | null;
  onOpenChange: (open: boolean) => void;
}

export function PlaceholderDialog({ title, onOpenChange }: PlaceholderDialogProps) {
  return (
    <Dialog open={!!title} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-base font-bold text-navy">{title}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center gap-3 py-6 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-tint">
            <FileText className="h-5 w-5 text-brand" />
          </div>
          <p className="text-sm text-slate-500">
            Document storage is simulated in this demo — real file preview and download are not available.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
