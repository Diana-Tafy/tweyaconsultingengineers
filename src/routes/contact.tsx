import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { contact, images } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Contact Tweya Consulting Engineers | Windhoek",
      description:
        "Request a quote or consultation from Tweya Consulting Engineers at Erf 4425, Diaz Street, Suiderhof, Windhoek, Namibia.",
      image: images.hero,
    }),
  component: ContactPage,
});

function ContactPage() {
  const mapQuery = encodeURIComponent(contact.address);
  return (
    <>
      <PageBanner
        title="Let’s talk about your project"
        eyebrow="Contact Tweya"
        image={images.hero}
        imageAlt="Engineers ready to discuss a construction project"
      />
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
              <EnquiryForm />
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
