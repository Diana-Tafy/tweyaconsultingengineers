import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/CtaBanner";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { images, services } from "@/data/site";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  staticData: { sitemap: true },
  head: () =>
    seo({
      path: "/services",
      title: "Engineering Services | Tweya Consulting Engineers",
      description:
        "Explore Tweya’s civil, electrical, structural, transport and mechanical engineering capabilities, from concept design to construction support.",
    }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Engineering services"
        eyebrow="Integrated expertise"
        image={images.civil}
        imageAlt="Civil engineering construction site"
      />
      <section className="section-space">
        <div className="container-wide grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <aside>
            <div className="rounded-xl border bg-surface-cool p-5 lg:sticky lg:top-28">
              <p className="px-3 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                Jump to a discipline
              </p>
              <nav
                aria-label="Service sections"
                className="mt-4 grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1"
              >
                {services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <a
                      key={service.id}
                      href={`#${service.id}`}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-background hover:text-primary"
                    >
                      <Icon className="h-4 w-4 shrink-0" /> <span>{service.shortTitle}</span>
                    </a>
                  );
                })}
              </nav>
              <Button asChild variant="accent" className="mt-4 w-full lg:col-span-1">
                <Link to="/contact">Discuss your brief</Link>
              </Button>
            </div>
          </aside>
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="From idea to implementation"
                title="Specialist thinking, coordinated as one."
                description="Each project is different. Our role is to bring the right technical perspectives together, resolve the interfaces and keep your goals in focus."
              />
            </Reveal>
            <div className="mt-16 space-y-24 sm:space-y-28">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <section key={service.id} id={service.id} className="scroll-mt-32">
                    <Reveal>
                      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                        <div className={cn(index % 2 === 1 && "lg:order-2")}>
                          <img
                            src={service.image}
                            alt={service.imageAlt}
                            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card"
                            loading="lazy"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-4">
                            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                              <Icon className="h-6 w-6" />
                            </span>
                            <span className="font-display text-sm font-semibold text-muted-foreground">
                              0{index + 1}
                            </span>
                          </div>
                          <h2 className="mt-6 font-display text-3xl font-bold tracking-[-0.035em]">
                            {service.title}
                          </h2>
                          <p className="mt-4 leading-8 text-muted-foreground">
                            {service.description}
                          </p>
                          <ul className="mt-6 space-y-3">
                            {service.capabilities.map((capability) => (
                              <li
                                key={capability}
                                className="flex items-start gap-3 text-sm leading-6"
                              >
                                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                                  <Check className="h-3 w-3" />
                                </span>
                                {capability}
                              </li>
                            ))}
                          </ul>
                          <Button asChild variant="link" className="mt-6 px-0">
                            <Link to="/contact">
                              Enquire about {service.shortTitle.toLowerCase()} engineering{" "}
                              <ArrowRight />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </Reveal>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <CtaBanner
        title="Need more than one discipline? Let’s coordinate it."
        description="A joined-up engineering team can reduce gaps, simplify communication and keep your project moving."
      />
    </>
  );
}
