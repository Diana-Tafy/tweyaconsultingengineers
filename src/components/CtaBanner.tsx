import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { contact } from "@/data/site";

export function CtaBanner({
  title = "Let’s engineer your next milestone.",
  description = "Bring us in early. We’ll listen, ask the right questions and help you move forward with clarity.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="container-wide">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-12 shadow-lift sm:px-12 lg:px-16 lg:py-16">
            <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
            <div className="relative grid items-center gap-9 lg:grid-cols-[1fr_auto]">
              <div className="max-w-2xl">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-accent">
                  Start a conversation
                </p>
                <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.035em] text-primary-foreground sm:text-4xl">
                  {title}
                </h2>
                <p className="mt-4 leading-7 text-primary-foreground/75">{description}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button asChild variant="accent" size="lg">
                  <Link to="/contact" search={{ enquiry: "quote" }}>
                    Request a quote <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="outline-dark" size="lg">
                  <a href={contact.phoneHref}>
                    <Phone /> {contact.phone}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
