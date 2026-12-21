import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, BookOpen, MapPin, Users, Workflow } from "lucide-react";
import { ApplicationForm } from "@/components/ApplicationForm";
import { DemoBadge } from "@/components/DemoBadge";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { vacancies } from "@/data/site";
import { seo } from "@/lib/seo";
import careersTeam from "@/assets/tweya-careers-team.png.asset.json";

export const Route = createFileRoute("/careers")({
  staticData: { sitemap: true },
  head: () =>
    seo({
      path: "/careers",
      title: "Careers | Tweya Consulting Engineers",
      description:
        "Explore example engineering opportunities and prepare an application to Tweya Consulting Engineers in Windhoek, Namibia.",
    }),
  component: CareersPage,
});

const benefits = [
  {
    icon: BookOpen,
    title: "Keep learning",
    text: "Build your judgement through varied technical challenges and shared knowledge.",
  },
  {
    icon: Users,
    title: "Work as one team",
    text: "Collaborate across disciplines and learn how your decisions shape the whole project.",
  },
  {
    icon: Workflow,
    title: "Do meaningful work",
    text: "Contribute to practical infrastructure and places that serve Namibian communities.",
  },
];

function CareersPage() {
  return (
    <>
      <PageBanner
        title="Careers at Tweya"
        eyebrow="Grow with us"
        image={careersTeam.url}
        imageAlt="Engineering team reviewing architectural models and blueprints in an office"
        teamPhoto
      />
      <section className="section-space">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Why work with us"
              title="Bring your curiosity. Build what matters."
              description="We value thoughtful engineers and technical professionals who care about quality, communicate openly and want to keep growing."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Reveal key={benefit.title} delay={index * 80}>
                  <div className="h-full rounded-xl border bg-surface-cool p-7">
                    <Icon className="h-8 w-8 text-primary" />
                    <h2 className="mt-5 font-display text-xl font-semibold">{benefit.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{benefit.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section-space bg-surface-cool">
        <div className="container-wide grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Open positions"
              title="Find your next opportunity."
              description="These are example listings for the demo, not confirmed live vacancies. General applications are always welcome through the form below."
            />
          </Reveal>
          <div className="space-y-4">
            {vacancies.map((vacancy, index) => (
              <Reveal key={vacancy.id} delay={index * 80}>
                <details className="group rounded-xl border bg-card p-6 shadow-card">
                  <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
                    <div className="min-w-0">
                      <DemoBadge label="Example vacancy" />
                      <h2 className="mt-3 font-display text-xl font-bold">{vacancy.title}</h2>
                      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <span>{vacancy.type}</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {vacancy.location}
                        </span>
                      </p>
                    </div>
                    <ArrowDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="mt-5 border-t pt-5">
                    <p className="text-sm leading-7 text-muted-foreground">{vacancy.summary}</p>
                    <a
                      href="#application"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                    >
                      Apply for this example role <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="application" className="section-space scroll-mt-28">
        <div className="container-wide grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Your application"
              title="Introduce yourself."
              description="Complete the form to prepare an application email. You can attach your CV and supporting documents before sending it."
            />
          </Reveal>
          <Reveal delay={100}>
            <ApplicationForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
