import { z } from "zod";
import { VENDOR_CATEGORIES } from "@/lib/types";

export const vendorFormSchema = z.object({
  name: z.string().min(1, "Vendor name is required"),
  category: z.enum(VENDOR_CATEGORIES as unknown as [string, ...string[]]),
  criticality: z.enum(["Low", "Medium", "High", "Critical"]),
  annualValue: z.string().min(1, "Enter an annual value"),
  renewalDate: z.string().min(1, "Renewal date is required"),
  businessOwnerUserId: z.string().min(1, "Business owner is required"),
});

export type VendorFormValues = z.infer<typeof vendorFormSchema>;
