import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { setResponseHeader } from "@tanstack/react-start/server";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { canAccessAdmin } from "./enquiries";
export const listEnquiries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ page: z.number().int().min(0) }).parse(input))
  .handler(async ({ context, data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!canAccessAdmin(role.data, !!role.error)) throw new Error("Administrator access required.");
    const start = data.page * 25;
    const result = await context.supabase.from("enquiries").select("id,created_at,kind,name,email,phone,service,message", { count: "exact" }).order("created_at", { ascending: false }).order("id", { ascending: false }).range(start, start + 24);
    if (result.error) throw new Error("Enquiries could not be loaded. Please try again.");
    return { rows: result.data, count: result.count ?? 0 };
  });
