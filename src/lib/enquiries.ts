import { z } from "zod";
export const enquirySchema = z.object({
  kind: z.enum(["contact", "quote"]),
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(1).max(60),
  service: z.string().trim().min(1).max(200),
  message: z.string().trim().min(20).max(10000),
  trap: z.string().max(200).default(""),
});
export function canAccessAdmin(hasRole: boolean | null, failed: boolean) {
  return hasRole === true && !failed;
}
