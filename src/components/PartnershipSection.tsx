import { Fragment } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { partnership } from "@/data/site";
import { cn } from "@/lib/utils";

export function PartnershipSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-surface-cool",
        compact ? "py-16 sm:py-20" : "section-space",
      )}
      aria-label={partnership.title}
    >
      <div className="blueprint-grid-light absolute inset-0" aria-hidden="true" />
      <div className="container-wide relative">
        <Reveal>
          <SectionHeading
            eyebrow={partnership.eyebrow}
            title={partnership.title}
            description={partnership.description}
            align="center"
          />
        </Reveal>
        <div className="mt-10 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
          {partnership.partners.map((partner, index) => (
            <Fragment key={partner}>
              <Reveal className="flex-1" delay={index * 70}>
                <div className="flex h-full min-h-32 items-center justify-center rounded-xl border bg-card p-6 text-center shadow-card">
                  <p className="font-display text-lg font-bold leading-7 tracking-tight text-primary sm:text-xl">
                    {partner}
                  </p>
                </div>
              </Reveal>
              {index < partnership.partners.length - 1 && (
                <span
                  className="mx-auto grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-card"
                  aria-hidden="true"
                >
                  <Plus className="h-5 w-5" />
                </span>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
