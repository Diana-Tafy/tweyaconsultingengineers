import { responsiveImageSources } from "@/lib/images";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageBanner({
  title,
  eyebrow,
  image,
  imageAlt,
}: {
  title: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="page-banner relative flex h-[calc(274.875px+56.2799vw)] items-end overflow-hidden bg-navy pb-16 pt-40 sm:h-[calc(311.828px+56.2799vw)] sm:pb-20 lg:h-[540px]">
      <img
        src={image.replace(/([?&])w=\d+/, "$1w=2560").replace(/([?&])q=\d+/, "$1q=95")}
        alt={imageAlt}
        fetchPriority="high"
        srcSet={responsiveImageSources(image)}
        sizes="100vw"
        width={2560}
        height={1440}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="banner-photo-overlay absolute inset-0" aria-hidden="true" />
      <div className="blueprint-grid banner-photo-grid absolute inset-0" aria-hidden="true" />
      <div className="container-wide relative">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-sm text-on-dark-muted"
        >
          <Link to="/" className="transition-colors hover:text-accent">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span className="text-on-dark">{title}</span>
        </nav>
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-accent">{eyebrow}</p>
        <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-on-dark sm:text-5xl lg:text-6xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
