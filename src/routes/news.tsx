import { createFileRoute } from "@tanstack/react-router";
import { CtaBanner } from "@/components/CtaBanner";
import { NewsGrid } from "@/components/NewsGrid";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { seo } from "@/lib/seo";
import newsBriefing from "@/assets/tweya-news-briefing.png.asset.json";

export const Route = createFileRoute("/news")({
  staticData: { sitemap: true },
  head: () =>
    seo({
      path: "/news",
      title: "News & Engineering Insights | Tweya Consulting Engineers",
      description:
        "Read Tweya company updates and practical engineering insights about design, coordination and building for Namibian conditions.",
    }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <>
      <PageBanner
        title="News & updates"
        eyebrow="Ideas and company news"
        image={newsBriefing.url}
        imageAlt="Engineering team presenting infrastructure plans in a briefing room"
        teamPhoto
      />
      <section className="section-space">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="From the drawing board"
              title="Updates, perspectives and practical insight."
              description="Company notices sit alongside general engineering guidance. Demo articles are labelled and ready to replace with Tweya’s own stories."
            />
          </Reveal>
          <div className="mt-12">
            <NewsGrid />
          </div>
        </div>
      </section>
      <CtaBanner
        title="Have a technical question about your project?"
        description="Start with a conversation. We’ll help you identify the questions that matter and the right next step."
      />
    </>
  );
}
