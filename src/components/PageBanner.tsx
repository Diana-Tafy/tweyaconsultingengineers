import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { contactBannerAlt, images } from "@/data/site";

export function PageBanner({
  title,
  eyebrow,
  image = images.contactBanner,
  imageAlt = contactBannerAlt,
}: {
  title: string;
  eyebrow: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="contact-banner relative overflow-hidden bg-navy lg:h-[540px]">
      <div className="container-wide relative z-10 pb-8 pt-32 sm:pb-10 sm:pt-36 lg:pt-40">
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
        <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-on-dark sm:text-5xl lg:text-6xl">
          {title}
        </h1>
      </div>
      <div className="relative aspect-[1672/941] w-full lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-24 lg:aspect-auto">
        <img
          src={image.replace(/([?&])w=\d+/, "$1w=2560").replace(/([?&])q=\d+/, "$1q=95")}
          alt={imageAlt}
          width={1672}
          height={941}
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
        <div className="contact-banner-shade absolute inset-0 hidden lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}
