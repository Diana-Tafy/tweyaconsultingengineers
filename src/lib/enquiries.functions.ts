import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { enquirySchema } from "./enquiries";
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { trap, ...row } = data;
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("enquiries").insert({ ...row, id });
    if (error) { console.error("Enquiry save failed", error.code); return { ok: false }; }
    if (!trap) await notifyOwner({ subject: data.kind === "quote" ? "New Tweya quote request" : "New Tweya contact enquiry", text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${data.service}\n\n${data.message}`, replyTo: data.email }, { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` });
    return { ok: true };
  });
