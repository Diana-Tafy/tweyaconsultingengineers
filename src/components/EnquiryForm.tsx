import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/data/site";
import { openEmail } from "@/lib/email";

export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [prepared, setPrepared] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    openEmail("Project enquiry from the Tweya website", [
      `Name: ${String(data.get("name") ?? "")}`,
      `Email: ${String(data.get("email") ?? "")}`,
      `Phone: ${String(data.get("phone") ?? "")}`,
      `Service needed: ${String(data.get("service") ?? "")}`,
      "",
      String(data.get("message") ?? ""),
    ]);
    setPrepared(true);
  }

  return (
    <form onSubmit={submit} className="rounded-xl border bg-card p-6 shadow-card sm:p-8">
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
        <Button type="submit" variant="accent" size="lg">
          Send enquiry <ArrowRight />
        </Button>
        <p className="text-xs leading-5 text-muted-foreground">
          This demo opens your email app with the enquiry pre-filled.
        </p>
      </div>
      {prepared && (
        <p
          role="status"
          className="mt-5 flex items-start gap-2 rounded-lg bg-success-soft p-3 text-sm text-success"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          Your enquiry is ready. Send the pre-filled message in your email app to reach Tweya.
        </p>
      )}
      {!compact && <span className="sr-only">Contact enquiry form</span>}
    </form>
  );
}
