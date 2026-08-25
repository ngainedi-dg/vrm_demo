import { z } from "zod";
import { NEGOTIATION_CATEGORIES, NEGOTIATION_STATUSES } from "@/lib/types";

export const negotiationFormSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
  category: z.enum(NEGOTIATION_CATEGORIES as unknown as [string, ...string[]]),
  status: z.enum(NEGOTIATION_STATUSES as unknown as [string, ...string[]]),
  priority: z.enum(["Low", "Medium", "High"]),
  veriskInitialPosition: z.string().min(1, "Required"),
  vendorInitialPosition: z.string().min(1, "Required"),
  latestPosition: z.string().min(1, "Required"),
  finalOutcome: z.string().optional(),
  concessionByVerisk: z.string().optional(),
  concessionByVendor: z.string().optional(),
  rationale: z.string().min(1, "Required"),
  revisitAtRenewal: z.boolean(),
});

export type NegotiationFormValues = z.infer<typeof negotiationFormSchema>;
