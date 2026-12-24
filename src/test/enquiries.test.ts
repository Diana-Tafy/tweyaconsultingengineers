import { describe, expect, it } from "vitest";
import { canAccessAdmin, enquirySchema } from "@/lib/enquiries";
describe("Admin access", () => {
  it("allows a verified admin only", () => { expect(canAccessAdmin(true, false)).toBe(true); expect(canAccessAdmin(false, false)).toBe(false); expect(canAccessAdmin(null, false)).toBe(false); expect(canAccessAdmin(true, true)).toBe(false); });
});
describe("Stored enquiries", () => {
  const valid = { name: "Test visitor", email: "visitor@example.com", phone: "+264 61 111 111", service: "General enquiry", message: "Please discuss our proposed engineering project." };
  it.each(["contact", "quote"])("accepts and retains the %s enquiry type", kind => { expect(enquirySchema.parse({ ...valid, kind }).kind).toBe(kind); });
  it("rejects incomplete or invalid contact details", () => { expect(enquirySchema.safeParse({ ...valid, kind: "contact", email: "invalid" }).success).toBe(false); expect(enquirySchema.safeParse({ ...valid, kind: "quote", message: "short" }).success).toBe(false); });
});
