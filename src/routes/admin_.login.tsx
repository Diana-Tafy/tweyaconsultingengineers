import { useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { canAccessAdmin } from "@/lib/enquiries";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/admin_/login")({
  staticData: { sitemap: false },
  head: () => { const head = seo({ path: "/admin/login", title: "Admin login | Tweya Consulting Engineers", description: "Private administrator access for Tweya Consulting Engineers." }); return { ...head, meta: [...head.meta, { name: "robots", content: "noindex, nofollow" }] }; },
  component: AdminLogin,
});
function AdminLogin() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    try {
      const result = await supabase.auth.signInWithPassword({ email: String(form.get("email")), password: String(form.get("password")) });
      if (result.error || !result.data.user) { setError("Unable to sign in. Check your email and password."); return; }
      const role = await supabase.rpc("has_role", { _user_id: result.data.user.id, _role: "admin" });
      if (!canAccessAdmin(role.data, !!role.error)) { await supabase.auth.signOut(); setError("This account does not have administrator access."); return; }
      await navigate({ to: "/admin", replace: true });
    } catch { setError("Sign-in is unavailable. Please try again."); }
    finally { setBusy(false); }
  }
  return <section className="section-space bg-surface-cool pt-40"><div className="container-wide"><div className="mx-auto max-w-md rounded-xl border bg-card p-8 shadow-card"><LockKeyhole className="h-8 w-8 text-primary" /><p className="mt-6 text-xs font-bold uppercase tracking-widest text-primary">Private access</p><h1 className="mt-3 font-display text-3xl font-bold">Admin login</h1><p className="mt-4 text-sm text-muted-foreground">Sign in with your administrator account. Public registration is not available.</p><form onSubmit={login} className="mt-8 space-y-5"><label className="block text-sm font-semibold">Email<input className="form-field" name="email" type="email" autoComplete="username" required /></label><label className="block text-sm font-semibold">Password<input className="form-field" name="password" type="password" autoComplete="current-password" required /></label>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button type="submit" disabled={busy} className="w-full">{busy ? "Signing in…" : "Sign in"}</Button></form></div></div></section>;
}
