import { z } from "zod";

export const LOGGABLE_ACTIVITY_TYPES = ["Call", "Meeting", "Email", "Internal note"] as const;

export const activityFormSchema = z.object({
  type: z.enum(LOGGABLE_ACTIVITY_TYPES),
  title: z.string().min(1, "Subject is required"),
  summary: z.string().optional(),
  occurredAt: z.string().min(1, "Date is required"),
});

export type ActivityFormValues = z.infer<typeof activityFormSchema>;
