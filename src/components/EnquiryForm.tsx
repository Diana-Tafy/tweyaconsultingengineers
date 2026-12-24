import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/data/site";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { submitEnquiry } from "@/lib/enquiries.functions";

export function EnquiryForm({ compact = false, kind = "contact" }: { compact?: boolean; kind?: "contact" | "quote" }) {
  const [prepared, setPrepared] = useState(false);
  const queryClient = useQueryClient();
  const save = useServerFn(submitEnquiry);
  const mutation = useMutation({ mutationFn: save, onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-enquiries"] }) });
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPrepared(false);
    const data = new FormData(event.currentTarget);
    try {
      const result = await mutation.mutateAsync({ data: { kind, name: String(data.get("name") ?? ""), email: String(data.get("email") ?? ""), phone: String(data.get("phone") ?? ""), service: String(data.get("service") ?? ""), message: String(data.get("message") ?? ""), trap: String(data.get("website") ?? "") } });
      setPrepared(result.ok);
    } catch { /* The form displays a retry message below. */ }
  }

  return (
    <form onSubmit={submit} className="rounded-xl border bg-card p-6 shadow-card sm:p-8">
      <input name="website" aria-hidden="true" tabIndex={-1} autoComplete="off" className="hidden" />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Name
          <input
            className="form-field"
            name="name"
            autoComplete="name"
            required
            placeholder="Your full name"
          />
        </label>
        <label className="text-sm font-semibold">
          Email
          <input
            className="form-field"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
          />
        </label>
        <label className="text-sm font-semibold">
          Phone
          <input
            className="form-field"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="+264 ..."
          />
        </label>
        <label className="text-sm font-semibold">
          Service needed
          <select className="form-field" name="service" required defaultValue="">
            <option value="" disabled>
              Select a discipline
            </option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="General enquiry">General enquiry</option>
          </select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">
          Tell us about your project
          <textarea
            className="form-field min-h-32 resize-y"
            name="message"
            required
            minLength={20}
            placeholder="Project location, scope, timeline and how we can help..."
          />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="accent" size="lg" disabled={mutation.isPending}>
          {mutation.isPending ? "Sending…" : kind === "quote" ? "Send quote request" : "Send enquiry"} <ArrowRight />
        </Button>
        <p className="text-xs leading-5 text-muted-foreground">
          Your enquiry is securely sent to Tweya.
        </p>
      </div>
      {(mutation.isError || (mutation.isSuccess && !mutation.data.ok)) && <p role="alert" className="mt-5 text-sm text-destructive">Your enquiry could not be saved. Please try again or contact Tweya directly.</p>}
      {prepared && (
        <p
          role="status"
          className="mt-5 flex items-start gap-2 rounded-lg bg-success-soft p-3 text-sm text-success"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          Your enquiry has been received. Thank you for contacting Tweya.
        </p>
      )}
      {!compact && <span className="sr-only">Contact enquiry form</span>}
    </form>
  );
}
