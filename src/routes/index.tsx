import { responsiveImageSources } from "@/lib/images";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/CtaBanner";
import { PartnershipSection } from "@/components/PartnershipSection";
import { images } from "@/data/site";
import { seo } from "@/lib/seo";
import {
  FeaturedProjects,
  ProcessTimeline,
  ServicesOverview,
  StatsBar,
  Testimonials,
  WhyTweya,
} from "@/components/home/HomeSections";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () =>
    seo({
      path: "/",
      title: "Tweya Consulting Engineers | Engineering Namibia’s Future",
      description:
        "Your trusted Windhoek partner for civil, electrical, structural, transport and mechanical engineering design and project support.",
    }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[780px] items-center overflow-hidden bg-navy pb-32 pt-40 sm:min-h-[820px] lg:min-h-[760px] lg:pb-36">
        <img
          src={images.hero.replace(/([?&])w=\d+/, "$1w=2560").replace(/([?&])q=\d+/, "$1q=95")}
          alt="Engineers wearing hard hats on a construction site"
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchPriority="high"
          srcSet={responsiveImageSources(images.hero)}
          sizes="100vw"
          width={2560}
          height={1440}
        />
        <div className="banner-photo-overlay absolute inset-0" aria-hidden="true" />
        <div className="blueprint-grid banner-photo-grid absolute inset-0" aria-hidden="true" />
        <div className="container-wide relative">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-on-dark/20 bg-navy/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-on-dark backdrop-blur-sm">
              <MapPin className="h-4 w-4 text-accent" /> Windhoek · Namibia
            </div>
            <h1 className="font-display text-[2.65rem] font-bold leading-[1.08] tracking-[-0.055em] text-on-dark sm:text-6xl lg:text-7xl">
              Engineering the Foundations of <span className="text-accent">Namibia’s Future.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-on-dark-muted sm:text-xl">
              Your trusted partner in innovative design and precision engineering.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="accent" size="lg">
                <Link to="/contact">
                  Get a free consultation <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline-dark" size="lg">
                <Link to="/projects">View our projects</Link>
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-on-dark/15 pt-6 text-xs font-semibold uppercase tracking-[0.12em] text-on-dark-muted">
              <span>Civil</span>
              <span>Electrical</span>
              <span>Structural</span>
              <span>Transport</span>
              <span>Mechanical</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-32 right-8 hidden border-l-2 border-accent pl-4 text-xs leading-6 text-on-dark-muted xl:block">
          <p className="font-semibold uppercase tracking-[0.18em] text-on-dark">
            Based in Windhoek
          </p>
          <p>22.5609° S · 17.0658° E</p>
        </div>
      </section>
      <StatsBar />
      <ServicesOverview />
      <PartnershipSection compact />
      <WhyTweya />
      <FeaturedProjects />
      <ProcessTimeline />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
