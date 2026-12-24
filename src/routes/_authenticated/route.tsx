import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { canAccessAdmin } from "@/lib/enquiries";
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  staticData: { sitemap: "exclude-subtree" },
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/admin/login" });
    const role = await supabase.rpc("has_role", { _user_id: data.user.id, _role: "admin" });
    if (!canAccessAdmin(role.data, !!role.error)) throw redirect({ to: "/admin/login" });
  },
  component: () => <Outlet />,
});
