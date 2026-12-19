import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Lightbulb,
  MapPin,
  MapPinned,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/CountUp";
import { DemoBadge } from "@/components/DemoBadge";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { companyStats, projects, services, siteSettings } from "@/data/site";
import { cn } from "@/lib/utils";

export function StatsBar() {
  const visibleStats = companyStats.filter((stat) => stat.isVisible);
  if (visibleStats.length === 0) return null;

  return (
    <section className="relative z-10 -mt-14 pb-4" aria-label="Company statistics">
      <div className="container-wide">
        <div className="rounded-xl border bg-card px-6 py-8 shadow-lift sm:px-10">
          <div className="grid grid-cols-2 gap-y-8 md:grid-cols-3">
            {visibleStats.map((stat, index) => (
              <div
                key={stat.label}
                className={cn("px-2 text-center sm:px-4", index > 0 && "lg:border-l")}
              >
                <p className="font-display text-3xl font-bold tracking-[-0.04em] text-primary sm:text-4xl">
                  <CountUp end={stat.value} prefix={stat.prefix ?? ""} suffix={stat.suffix ?? ""} />
                </p>
                <p className="mt-2 text-xs font-medium leading-5 text-muted-foreground sm:text-sm">
                  {stat.label}
                </p>
                {stat.detail && (
                  <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{stat.detail}</p>
                )}
              </div>
            ))}
          </div>
          <p className="mt-6 border-t pt-4 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-strong">
            Editable demo figures — replace with verified company data
          </p>
        </div>
      </div>
    </section>
  );
}

export function ServicesOverview() {
  return (
    <section className="section-space">
      <div className="container-wide">
        <Reveal>
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Integrated expertise"
              title="One team. Every engineering angle."
              description="Five connected disciplines, coordinated around a single goal: solutions that work in the real world."
            />
            <Button asChild variant="outline" size="lg" className="self-start lg:self-auto">
              <Link to="/services">
                Explore all services <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={index * 70}>
                <Link
                  to="/services"
                  hash={service.id}
                  className="card-lift group flex h-full min-h-72 flex-col rounded-xl border bg-card p-7 shadow-card"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-13 w-13 place-items-center rounded-xl bg-secondary p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-display text-sm font-semibold text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-xl font-bold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                    {service.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Learn more{" "}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
          <Reveal delay={350}>
            <div className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-xl bg-navy p-7 shadow-card">
              <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  Not sure where to start?
                </p>
                <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-on-dark">
                  Tell us what you’re planning.
                </h3>
                <p className="mt-3 text-sm leading-7 text-on-dark-muted">
                  We’ll help you identify the right expertise and a practical way forward.
                </p>
              </div>
              <Button asChild variant="accent" className="relative mt-6 self-start">
                <Link to="/contact">
                  Talk to an engineer <ArrowRight />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const pillars = [
  {
    icon: Crosshair,
    title: "Precision",
    text: "Careful analysis, coordinated documentation and attention to every buildable detail.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "Smart, fit-for-purpose ideas that improve performance without adding needless complexity.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & compliance",
    text: "Decisions grounded in sound engineering practice, safe outcomes and applicable requirements.",
  },
  {
    icon: MapPinned,
    title: "Local expertise",
    text: "Solutions informed by Namibian conditions, materials, climate and construction realities.",
  },
];

export function WhyTweya() {
  return (
    <section className="section-space relative overflow-hidden bg-navy">
      <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
      <div className="container-wide relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Why choose Tweya"
            title="Big-picture thinking. Detail-driven delivery."
            description="We bring technical rigour and a collaborative mindset to every brief—because the best engineering is both intelligent and practical."
            onDark
          />
          <Button asChild variant="outline-dark" size="lg" className="mt-8">
            <Link to="/about">
              Meet Tweya <ArrowRight />
            </Link>
          </Button>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={index * 80}>
                <div className="h-full rounded-xl border border-on-dark/15 bg-navy-soft/70 p-6 backdrop-blur-sm sm:p-7">
                  <Icon className="h-7 w-7 text-accent" />
                  <h3 className="mt-6 font-display text-lg font-semibold text-on-dark">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-on-dark-muted">{pillar.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FeaturedProjects() {
  const featured = projects.slice(0, 4);
  const [active, setActive] = useState(0);
  const project = featured[active] ?? featured[0];
  if (!project) return null;
  const move = (direction: number) =>
    setActive((current) => (current + direction + featured.length) % featured.length);

  return (
    <section className="section-space bg-surface-cool">
      <div className="container-wide">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <SectionHeading eyebrow="Selected work" title="Engineering, made tangible." />
            <div className="hidden gap-2 sm:flex">
              <Button
                variant="outline"
                size="icon"
                onClick={() => move(-1)}
                aria-label="Previous featured project"
              >
                <ArrowLeft />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => move(1)}
                aria-label="Next featured project"
              >
                <ArrowRight />
              </Button>
            </div>
          </div>
        </Reveal>
        <Reveal className="mt-10">
          <div className="relative min-h-[540px] overflow-hidden rounded-2xl bg-navy shadow-lift sm:min-h-[500px]">
            {featured.map((item, index) => (
              <img
                key={item.id}
                src={item.image}
                loading="lazy"
                decoding="async"
                fetchPriority={index === active ? "auto" : "low"}
                alt={item.imageAlt}
                className={cn(
                  "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
                  index === active ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
            <div className="hero-overlay absolute inset-0" aria-hidden="true" />
            {project.imageIsIllustrative && (
              <span className="absolute left-6 top-6 rounded-full bg-navy/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-on-dark backdrop-blur-sm sm:left-10 sm:top-10">
                Illustrative image
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12" aria-live="polite">
              {project.isDemo ? (
                <DemoBadge label="Demo case study" />
              ) : (
                <span className="inline-flex rounded-full border border-on-dark/20 bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Delivered through DAT JV
                </span>
              )}
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                {project.discipline}
              </p>
              <h3
                className={cn(
                  "mt-3 font-display text-3xl font-bold capitalize text-on-dark sm:text-4xl",
                  !project.isDemo && "normal-case",
                )}
              >
                {project.title}
              </h3>
              <p className="mt-3 flex items-center gap-2 text-sm text-on-dark-muted">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                {project.location}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-on-dark-muted sm:text-base">
                {project.scope}
              </p>
              <Button asChild variant="accent" className="mt-6">
                <Link to="/projects">
                  Explore projects <ArrowRight />
                </Link>
              </Button>
            </div>
            <span className="absolute right-6 top-6 rounded-full bg-navy/70 px-4 py-2 font-display text-sm text-on-dark backdrop-blur-sm sm:right-10 sm:top-10">
              0{active + 1} / 0{featured.length}
            </span>
          </div>
        </Reveal>
        <div className="mt-6 flex items-center justify-between gap-5">
          <div className="flex gap-2">
            {featured.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  index === active ? "w-10 bg-accent" : "w-5 bg-input",
                )}
                aria-label={`Show featured project ${index + 1}`}
              />
            ))}
          </div>
          <div className="flex gap-2 sm:hidden">
            <Button
              variant="outline"
              size="icon"
              onClick={() => move(-1)}
              aria-label="Previous featured project"
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => move(1)}
              aria-label="Next featured project"
            >
              <ChevronRight />
            </Button>
          </div>
          <Link
            to="/projects"
            className="hidden items-center gap-2 text-sm font-semibold text-primary sm:inline-flex"
          >
            View all projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const process = [
  ["Consult", "Listen to the brief, site realities and success criteria."],
  ["Design", "Develop coordinated, efficient technical solutions."],
  ["Plan", "Resolve documentation, approvals and delivery steps."],
  ["Build supervision", "Support quality, compliance and decisions on site."],
  ["Handover", "Close out with clarity, records and confidence."],
];

export function ProcessTimeline() {
  return (
    <section className="section-space">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            title="A clear path from brief to handover."
            description="You always know what happens next, who is involved and which decisions matter."
            align="center"
          />
        </Reveal>
        <div className="relative mt-14 grid gap-4 md:grid-cols-5 md:gap-0">
          <div
            className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-input md:block"
            aria-hidden="true"
          />
          {process.map(([title, text], index) => (
            <Reveal key={title} delay={index * 80}>
              <div className="relative grid grid-cols-[3.5rem_1fr] gap-4 rounded-xl border bg-card p-4 text-left md:block md:border-0 md:bg-transparent md:p-3 md:text-center md:shadow-none">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border-4 border-background bg-primary font-display text-sm font-bold text-primary-foreground shadow-card md:mx-auto">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold md:mt-6">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonialPlaceholders = [
  "Add an approved client quote about communication, technical quality and delivery here.",
  "Add an approved client quote about Tweya’s contribution to a successful project here.",
  "Add an approved client quote about local expertise and problem-solving here.",
];

export function Testimonials() {
  const [active, setActive] = useState(0);
  const move = (direction: number) =>
    setActive(
      (current) =>
        (current + direction + testimonialPlaceholders.length) % testimonialPlaceholders.length,
    );

  if (!siteSettings.showTestimonials && !siteSettings.showClientPartnerLogos) return null;

  return (
    <section className="section-space bg-surface-cool">
      {siteSettings.showTestimonials && (
        <div className="container-wide grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Client voices"
              title="Trust is built in the doing."
              description="This demo reserves space for verified client feedback and partner branding."
            />
          </Reveal>
          <Reveal>
            <div className="rounded-2xl border bg-card p-7 shadow-card sm:p-10">
              <Quote className="h-10 w-10 text-accent" fill="currentColor" />
              <div className="min-h-40 py-7" aria-live="polite">
                <DemoBadge label="Testimonial placeholder" />
                <p className="mt-5 font-display text-xl font-medium leading-9 text-foreground sm:text-2xl">
                  “{testimonialPlaceholders[active]}”
                </p>
                <p className="mt-6 text-sm font-semibold text-primary">
                  Client name · Organisation
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Approved attribution to be added
                </p>
              </div>
              <div className="flex items-center justify-between border-t pt-5">
                <span className="text-xs font-semibold text-muted-foreground">
                  0{active + 1} / 0{testimonialPlaceholders.length}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => move(-1)}
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => move(1)}
                    aria-label="Next testimonial"
                  >
                    <ChevronRight />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      )}
      {siteSettings.showClientPartnerLogos && (
        <div className={cn("container-wide", siteSettings.showTestimonials && "mt-14")}>
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Client & partner logo placeholders
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="grid h-20 place-items-center rounded-lg border bg-background text-xs font-semibold text-muted-foreground"
              >
                Logo {String(index + 1).padStart(2, "0")}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
