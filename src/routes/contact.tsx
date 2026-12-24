import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import contactBanner from "@/assets/tweya-contact-equipment.png.asset.json";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { contact } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): { enquiry?: "quote" } => s["enquiry"] === "quote" ? { enquiry: "quote" } : {},
  head: () =>
    seo({
      path: "/contact",
      title: "Contact Tweya Consulting Engineers | Windhoek",
      description:
        "Request a quote or consultation from Tweya Consulting Engineers at Erf 4425, Diaz Street, Suiderhof, Windhoek, Namibia.",
    }),
  component: ContactPage,
});

function ContactPage() {
  const { enquiry } = Route.useSearch();
  const mapQuery = encodeURIComponent(contact.address);
  return (
    <>
      <section
        aria-label="Contact banner"
        className="contact-banner relative overflow-hidden bg-navy lg:h-[540px]"
      >
        <div className="container-wide relative z-10 pb-8 pt-32 sm:pb-10 sm:pt-36 lg:pt-40">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-sm text-on-dark-muted"
          >
            <Link to="/" className="transition-colors hover:text-accent">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="text-on-dark">Contact Us</span>
          </nav>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-accent">
            Contact Tweya
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-on-dark sm:text-5xl lg:text-6xl">
            Contact Us
          </h1>
        </div>
        <div className="relative aspect-[1672/941] w-full lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-24 lg:aspect-auto">
          <img
            src={contactBanner.url}
            alt="Tweya-branded white hard hat and yellow reflective vest beside a laptop, blueprints and engineering equipment"
            width={1672}
            height={941}
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="contact-banner-shade absolute inset-0 hidden lg:block"
            aria-hidden="true"
          />
        </div>
      </section>
      <section className="section-space">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Start a conversation"
              title="Good projects begin with a clear brief."
              description="Tell us what you are planning, where you are in the process and what you need help with. We’ll take it from there."
            />
          </Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <Reveal>
              <div className="space-y-4">
                <a
                  href={contact.phoneHref}
                  className="card-lift flex gap-4 rounded-xl border bg-card p-5 shadow-card"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Click to call
                    </span>
                    <span className="mt-1 block font-semibold">{contact.phone}</span>
                  </span>
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="card-lift flex gap-4 rounded-xl border bg-card p-5 shadow-card"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Email us
                    </span>
                    <span className="mt-1 block break-all font-semibold">{contact.email}</span>
                  </span>
                </a>
                <div className="flex gap-4 rounded-xl border bg-card p-5 shadow-card">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Visit our office
                    </span>
                    <span className="mt-1 block text-sm font-semibold leading-6">
                      {contact.address}
                    </span>
                  </span>
                </div>
                <div className="rounded-xl bg-navy p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-on-dark">
                    Follow Tweya
                  </p>
                  <div className="mt-4 flex gap-3">
                    <a
                      href={contact.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-lg border border-on-dark/15 px-4 py-2.5 text-sm text-on-dark-muted hover:border-accent hover:text-accent"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </a>
                    <a
                      href={contact.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-lg border border-on-dark/15 px-4 py-2.5 text-sm text-on-dark-muted hover:border-accent hover:text-accent"
                    >
                      <Facebook className="h-4 w-4" />
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <EnquiryForm kind={enquiry === "quote" ? "quote" : "contact"} />
            </Reveal>
          </div>
        </div>
      </section>
      <section className="bg-surface-cool pb-20">
        <div className="container-wide">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border bg-card shadow-card">
              <div className="grid gap-3 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                    Find us in Suiderhof
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold">Our Windhoek office</h2>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-primary hover:text-accent-strong"
                >
                  Open in Google Maps
                </a>
              </div>
              <iframe
                title="Map showing Tweya Consulting Engineers in Suiderhof, Windhoek"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
