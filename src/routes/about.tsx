import { createFileRoute } from "@tanstack/react-router";
import { Compass, Eye, Flag, HeartHandshake, ShieldCheck, Target, Users } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { DemoBadge } from "@/components/DemoBadge";
import { PageBanner } from "@/components/PageBanner";
import { PartnershipSection } from "@/components/PartnershipSection";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { images, leadershipProfile } from "@/data/site";
import { seo } from "@/lib/seo";
import aboutEngineers from "@/assets/tweya-about-engineers.png.asset.json";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () =>
    seo({
      path: "/about",
      title: "About Tweya | Consulting Engineers in Windhoek",
      description:
        "Meet Tweya Consulting Engineers: a proudly Namibian consultancy focused on practical design, precision, safety and local expertise.",
    }),
  component: AboutPage,
});

const values = [
  {
    icon: Target,
    title: "Precision",
    text: "We sweat the details because durable outcomes depend on them.",
  },
  {
    icon: HeartHandshake,
    title: "Partnership",
    text: "We listen carefully, communicate clearly and work as part of your team.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    text: "We make responsible recommendations and stand behind our work.",
  },
  {
    icon: Compass,
    title: "Ingenuity",
    text: "We find practical answers that respect budget, context and purpose.",
  },
];

function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Tweya"
        eyebrow="Who we are"
        image={aboutEngineers.url}
        imageAlt="Four engineers wearing hard hats and reflective vests reviewing blueprints on a construction site"
        teamPhoto
      />
      <section className="section-space">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <img
                src={images.civil}
                loading="lazy"
                decoding="async"
                alt="Construction professionals collaborating on site"
                className="aspect-[4/5] w-full rounded-2xl object-cover shadow-lift"
              />
              <div className="absolute -bottom-6 -right-2 max-w-56 rounded-xl bg-primary p-6 text-primary-foreground shadow-lift sm:-right-6">
                <Flag className="h-7 w-7 text-accent" />
                <p className="mt-4 font-display text-xl font-bold">Proudly Namibian.</p>
                <p className="mt-2 text-sm leading-6 text-primary-foreground/75">
                  Local understanding with an international outlook.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Our story"
              title="Technical excellence, with a human approach."
            />
            <div className="mt-6 space-y-5 leading-8 text-muted-foreground">
              <p>
                Tweya Consulting Engineers is a Windhoek-based consultancy providing civil,
                electrical and structural engineering expertise, with transport and mechanical
                capabilities presented in this expanded website demo.
              </p>
              <p>
                Our purpose is simple: to help clients make confident decisions and deliver
                infrastructure that serves people well. We believe the strongest solutions come from
                rigorous thinking, open communication and a genuine understanding of place.
              </p>
              <p className="rounded-lg border-l-4 border-accent bg-surface-cool p-5 text-sm">
                Company history, founding date and milestones should be replaced with Tweya’s
                approved company profile before launch.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-surface-cool py-16 sm:py-20">
        <div className="container-wide grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-xl border bg-card p-8 shadow-card sm:p-10">
              <Target className="h-9 w-9 text-accent" />
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Our mission
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold">
                Make good engineering accessible, clear and dependable.
              </h2>
              <p className="mt-4 leading-8 text-muted-foreground">
                To deliver innovative, precise and practical engineering solutions that respond to
                our clients’ needs and contribute to Namibia’s built future.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="h-full rounded-xl border bg-navy p-8 shadow-card sm:p-10">
              <Eye className="h-9 w-9 text-accent" />
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Our vision
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-on-dark">
                Help shape a more resilient, connected Namibia.
              </h2>
              <p className="mt-4 leading-8 text-on-dark-muted">
                To be a trusted Namibian engineering partner known for technical quality, responsive
                service and solutions that create lasting value.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <PartnershipSection />
      <section className="section-space">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="What guides us"
              title="Values you can see in the work."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 70}>
                  <div className="card-lift h-full rounded-xl border bg-card p-7 text-center shadow-card">
                    <Icon className="mx-auto h-8 w-8 text-primary" />
                    <h3 className="mt-5 font-display text-lg font-semibold">{value.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{value.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section-space bg-surface-cool">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Our people"
              title="The team behind the drawings."
              description="Junias Set’s biography and photo are pending client approval; the remaining cards reserve space for approved team profiles."
            />
          </Reveal>
          <Reveal className="mt-12">
            <article className="grid overflow-hidden rounded-xl border bg-card shadow-card sm:grid-cols-[0.8fr_1.2fr]">
              <div
                className="grid aspect-[4/3] place-items-center bg-secondary text-primary sm:aspect-auto sm:min-h-72"
                role="img"
                aria-label="Placeholder photo of Junias Set"
              >
                <Users className="h-16 w-16" strokeWidth={1} aria-hidden="true" />
              </div>
              <div className="p-7 sm:p-9">
                <DemoBadge label="Pending client approval" />
                <h3 className="mt-5 font-display text-2xl font-bold">{leadershipProfile.name}</h3>
                <p className="mt-2 text-sm font-semibold text-primary">{leadershipProfile.role}</p>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {leadershipProfile.bio}
                </p>
              </div>
            </article>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Director / Principal Engineer",
              "Civil Engineer",
              "Electrical Engineer",
              "Structural Engineer",
            ].map((role, index) => (
              <Reveal key={role} delay={index * 70}>
                <article className="overflow-hidden rounded-xl border bg-card shadow-card">
                  <div className="grid aspect-[4/4.4] place-items-center bg-secondary text-primary">
                    <Users className="h-16 w-16" strokeWidth={1} />
                  </div>
                  <div className="p-6">
                    <DemoBadge label="Team placeholder" />
                    <h3 className="mt-4 font-display text-lg font-semibold">Team member profile</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{role}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section-space relative overflow-hidden bg-navy">
        <img
          src={images.namibia}
          loading="lazy"
          decoding="async"
          alt="Namibian landscape"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="hero-overlay absolute inset-0" aria-hidden="true" />
        <div className="container-wide relative grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Proudly Namibian"
              title="Designed here. Designed for here."
              description="We understand that local conditions are not a footnote. Climate, resources, construction knowledge and maintenance realities shape our thinking from the start."
              onDark
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-xl border border-on-dark/15 bg-navy-soft/80 p-7 backdrop-blur-sm sm:p-9">
              <ShieldCheck className="h-9 w-9 text-accent" />
              <h3 className="mt-5 font-display text-xl font-semibold text-on-dark">
                Certifications & registrations
              </h3>
              <p className="mt-4 text-sm leading-7 text-on-dark-muted">
                Add Tweya’s verified Engineering Council of Namibia (ECN) details and any other
                applicable professional registrations here.
              </p>
              <div className="mt-6">
                <DemoBadge label="Verification required" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBanner title="Meet the partner behind your next project." />
    </>
  );
}
