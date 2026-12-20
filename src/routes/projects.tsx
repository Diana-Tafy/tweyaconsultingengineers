import { createFileRoute } from "@tanstack/react-router";
import { CtaBanner } from "@/components/CtaBanner";
import { PageBanner } from "@/components/PageBanner";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/projects")({
  staticData: { sitemap: true },
  head: () =>
    seo({
      path: "/projects",
      title: "Projects | Tweya Consulting Engineers",
      description:
        "Explore a filterable demo gallery of civil, electrical, structural, transport and mechanical engineering case studies.",
    }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <PageBanner
        title="Projects"
        eyebrow="Our work"
        image={images.structural}
        imageAlt="Modern engineered building"
      />
      <section className="section-space">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Project gallery"
              title="Explore the disciplines in action."
              description="The DAT Joint Venture projects appear first. Remaining items are clearly marked demo case studies for replacement with approved content."
            />
          </Reveal>
          <div className="mt-10">
            <ProjectGallery />
          </div>
        </div>
      </section>
      <CtaBanner title="Your project could be our next collaboration." />
    </>
  );
}
