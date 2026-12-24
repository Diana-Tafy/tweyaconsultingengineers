import { createFileRoute, useNavigate, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { listEnquiries } from "@/lib/admin.functions";
import { seo } from "@/lib/seo";
const enquiriesQuery = (page: number) => queryOptions({ queryKey: ["admin-enquiries", page], queryFn: () => listEnquiries({ data: { page } }), staleTime: 0 });
export const Route = createFileRoute("/_authenticated/admin")({
  staticData: { sitemap: false },
  validateSearch: (s: Record<string, unknown>): { page?: number } => ({ page: Math.max(0, Math.floor(Number(s["page"]) || 0)) }),
  loaderDeps: ({ search }) => ({ page: search.page ?? 0 }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(enquiriesQuery(deps.page)),
  head: () => { const head = seo({ path: "/admin", title: "Enquiries dashboard | Tweya Consulting Engineers", description: "Private contact and quote enquiries dashboard." }); return { ...head, meta: [...head.meta, { name: "robots", content: "noindex, nofollow" }] }; },
  pendingComponent: () => <p className="container-wide py-40">Loading enquiries…</p>,
  errorComponent: ({ error, reset }: ErrorComponentProps) => { const router = useRouter(); return <div className="container-wide py-40"><p role="alert">{error instanceof Error ? error.message : "Unable to load enquiries."}</p><Button onClick={() => { router.invalidate(); reset(); }}>Try again</Button></div>; },
  notFoundComponent: () => <p className="container-wide py-40">Dashboard not found.</p>,
  component: AdminDashboard,
});
function AdminDashboard() {
  const { page = 0 } = Route.useSearch();
  const load = useServerFn(listEnquiries);
  const { data, isFetching } = useSuspenseQuery({ ...enquiriesQuery(page), queryFn: () => load({ data: { page } }) });
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  async function signOut() { await queryClient.cancelQueries(); queryClient.clear(); await supabase.auth.signOut(); await navigate({ to: "/admin/login", replace: true }); }
  return <section className="section-space bg-surface-cool pt-40"><div className="container-wide"><div className="flex flex-wrap items-center justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-widest text-primary">Private dashboard</p><h1 className="mt-3 font-display text-4xl font-bold">Contact & quote enquiries</h1><p className="mt-4 text-muted-foreground">{data.count} enquiries · newest first</p></div><div className="flex gap-3"><Button variant="outline" disabled={isFetching} onClick={() => queryClient.invalidateQueries({ queryKey: ["admin-enquiries"] })}>Refresh</Button><Button onClick={signOut}>Sign out</Button></div></div><div className="mt-10 space-y-5">{data.rows.length === 0 && <p className="rounded-xl border bg-card p-8">No enquiries yet.</p>}{data.rows.map(row => <article key={row.id} className="rounded-xl border bg-card p-6 shadow-card"><div className="flex flex-wrap justify-between gap-3"><h2 className="font-display text-xl font-bold">{row.name}</h2><span className="rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">{row.kind === "quote" ? "Quote request" : "Contact enquiry"}</span></div><p className="mt-2 text-sm text-muted-foreground">{new Date(row.created_at).toLocaleString()} · {row.service}</p><div className="mt-4 flex flex-wrap gap-5 text-sm"><a className="break-all text-primary" href={`mailto:${row.email}`}>{row.email}</a><span>{row.phone}</span></div><p className="mt-5 whitespace-pre-wrap break-words leading-7">{row.message}</p></article>)}</div><div className="mt-8 flex items-center gap-4"><Button variant="outline" disabled={page === 0} onClick={() => navigate({ to: "/admin", search: { page: page - 1 } })}>Previous</Button><span>Page {page + 1}</span><Button variant="outline" disabled={(page + 1) * 25 >= data.count} onClick={() => navigate({ to: "/admin", search: { page: page + 1 } })}>Next</Button></div></div></section>;
}
