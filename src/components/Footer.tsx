import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { contact, services } from "@/data/site";
import { openEmail } from "@/lib/email";

const quickLinks = [
  { label: "About us", to: "/about" },
  { label: "Our projects", to: "/projects" },
  { label: "News & updates", to: "/news" },
  { label: "Careers", to: "/careers" },
  { label: "Contact us", to: "/contact" },
] as const;

export function Footer() {
  const [prepared, setPrepared] = useState(false);

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    openEmail("Newsletter subscription request", [
      `Email: ${String(data.get("email") ?? "")}`,
      "Please add me to the Tweya Consulting Engineers newsletter.",
    ]);
    setPrepared(true);
  }

  return (
    <footer className="bg-navy text-on-dark">
      <div className="container-wide grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_0.9fr_1.3fr] lg:gap-10 lg:py-20">
        <div>
          <Logo className="inline-block" />
          <p className="mt-6 max-w-xs text-sm leading-7 text-on-dark-muted">
            Your trusted partner in innovative design and precision engineering, proudly based in
            Windhoek, Namibia.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Tweya on LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-lg border border-on-dark/15 text-on-dark-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={contact.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Tweya on Facebook"
              className="grid h-10 w-10 place-items-center rounded-lg border border-on-dark/15 text-on-dark-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em]">
            Quick links
          </h2>
          <ul className="mt-6 space-y-3.5 text-sm text-on-dark-muted">
            {quickLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em]">
            Expertise
          </h2>
          <ul className="mt-6 space-y-3.5 text-sm text-on-dark-muted">
            {services.map((service) => (
              <li key={service.id}>
                <Link
                  to="/services"
                  hash={service.id}
                  className="transition-colors hover:text-accent"
                >
                  {service.shortTitle} Engineering
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em]">
            Stay connected
          </h2>
          <ul className="mt-6 space-y-4 text-sm leading-6 text-on-dark-muted">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent" />
              <span>{contact.address}</span>
            </li>
            <li>
              <a
                href={contact.phoneHref}
                className="flex gap-3 transition-colors hover:text-accent"
              >
                <Phone className="h-4 w-4 shrink-0 text-accent" /> {contact.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="flex gap-3 transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4 shrink-0 text-accent" /> {contact.email}
              </a>
            </li>
          </ul>
          <form onSubmit={subscribe} className="mt-6">
            <label htmlFor="newsletter-email" className="text-xs font-semibold text-on-dark">
              Newsletter signup
            </label>
            <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                placeholder="Your email address"
                className="min-w-0 rounded-lg border border-on-dark/15 bg-navy-soft px-3 py-2.5 text-sm text-on-dark outline-none placeholder:text-on-dark-muted focus:border-accent"
              />
              <Button
                type="submit"
                variant="accent"
                size="icon"
                aria-label="Prepare newsletter subscription"
              >
                <ArrowRight />
              </Button>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-on-dark-muted" role="status">
              {prepared
                ? "Your email app is ready; send the pre-filled request to subscribe."
                : "Demo signup opens a pre-filled email request."}
            </p>
          </form>
        </div>
      </div>
      <div className="border-t border-on-dark/10">
        <div className="container-wide flex flex-col gap-4 py-6 text-xs text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Tweya Consulting Engineers. All rights reserved.</p>
          <p className="rounded-full border border-on-dark/15 px-3 py-1.5 text-center">
            Demo prepared for Tweya Consulting Engineers
          </p>
        </div>
      </div>
    </footer>
  );
}
