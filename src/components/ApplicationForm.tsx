import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact, vacancies } from "@/data/site";
import { openEmail } from "@/lib/email";

export function ApplicationForm() {
  const [prepared, setPrepared] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const role = String(data.get("position") ?? "General application");
    openEmail(`Application: ${role}`, [
      `Name: ${String(data.get("name") ?? "")}`,
      `Email: ${String(data.get("email") ?? "")}`,
      `Phone: ${String(data.get("phone") ?? "")}`,
      `Position: ${role}`,
      "",
      String(data.get("motivation") ?? ""),
      "",
      "I will attach my CV and supporting documents to this email.",
    ]);
    setPrepared(true);
  }

  return (
    <form onSubmit={submit} className="rounded-xl border bg-card p-6 shadow-card sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Full name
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
            placeholder="you@email.com"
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
          Position
          <select
            className="form-field"
            name="position"
            required
            defaultValue="General application"
          >
            <option value="General application">General application</option>
            {vacancies.map((vacancy) => (
              <option key={vacancy.id} value={`${vacancy.title} (demo listing)`}>
                {vacancy.title} — demo listing
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">
          Why would you like to join Tweya?
          <textarea
            className="form-field min-h-36 resize-y"
            name="motivation"
            required
            minLength={30}
            placeholder="Tell us about your experience, interests and the contribution you hope to make..."
          />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="accent" size="lg">
          Prepare application <ArrowRight />
        </Button>
        <p className="max-w-sm text-xs leading-5 text-muted-foreground">
          Attach your CV in the email that opens, then send it to {contact.email}.
        </p>
      </div>
      {prepared && (
        <p
          role="status"
          className="mt-5 flex items-start gap-2 rounded-lg bg-success-soft p-3 text-sm text-success"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          Your application email is ready. Attach your CV and send it to complete your application.
        </p>
      )}
    </form>
  );
}
