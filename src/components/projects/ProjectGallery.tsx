import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { DemoBadge } from "@/components/DemoBadge";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { services, type Project } from "@/data/site";
import { filterProjects, type ProjectFilter } from "@/lib/projects";
import { cn } from "@/lib/utils";

const filters: ProjectFilter[] = ["All", ...services.map((service) => service.id)];

export function ProjectGallery() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const visibleProjects = filterProjects(filter);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by discipline">
        {filters.map((item) => (
          <Button
            key={item}
            type="button"
            variant={filter === item ? "default" : "outline"}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
          >
            {item === "All" ? "All" : services.find((service) => service.id === item)?.shortTitle}
          </Button>
        ))}
      </div>
      <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">
        Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <Reveal key={project.id} delay={(index % 3) * 70}>
            <button
              type="button"
              onClick={() => setSelected(project)}
              className="card-lift group block h-full w-full overflow-hidden rounded-xl border bg-card text-left shadow-card"
              aria-label={`View details for ${project.title}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-navy/20 transition-colors group-hover:bg-navy/45" />
                {project.imageIsIllustrative && (
                  <span className="absolute left-4 top-4 rounded-full bg-navy/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-on-dark backdrop-blur-sm">
                    Illustrative image
                  </span>
                )}
                <span className="absolute right-4 top-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-accent text-accent-foreground opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight />
                </span>
                <span className="absolute bottom-4 left-4">
                  {project.isDemo ? (
                    <DemoBadge />
                  ) : (
                    <span className="inline-flex rounded-full border border-on-dark/20 bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                      Delivered through DAT JV
                    </span>
                  )}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  {project.discipline}
                </p>
                <h2
                  className={cn(
                    "mt-3 font-display text-xl font-bold capitalize",
                    !project.isDemo && "normal-case",
                  )}
                >
                  {project.title}
                </h2>
                <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" />
                  {project.location}
                </p>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{project.scope}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        {selected && (
          <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-xl p-0">
            <div className="relative h-56 sm:h-72">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-navy/25" />
              {selected.imageIsIllustrative && (
                <span className="absolute left-4 top-4 rounded-full bg-navy/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-on-dark backdrop-blur-sm">
                  Illustrative image
                </span>
              )}
            </div>
            <div className="p-6 sm:p-9">
              {selected.isDemo ? (
                <DemoBadge label="Demo case study — replace before launch" />
              ) : (
                <span className="inline-flex rounded-full border border-primary/20 bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Delivered through DAT JV
                </span>
              )}
              <DialogHeader className="mt-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  {selected.discipline}
                </p>
                <DialogTitle
                  className={cn(
                    "mt-2 font-display text-3xl capitalize",
                    !selected.isDemo && "normal-case",
                  )}
                >
                  {selected.title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Project scope, location, client and outcome
                </DialogDescription>
              </DialogHeader>
              <dl className="mt-7 grid gap-5 sm:grid-cols-2">
                <div className="rounded-lg bg-surface-cool p-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Location
                  </dt>
                  <dd className="mt-2 text-sm font-semibold">{selected.location}</dd>
                </div>
                <div className="rounded-lg bg-surface-cool p-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Client
                  </dt>
                  <dd className="mt-2 text-sm font-semibold">{selected.client}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-bold uppercase tracking-wider text-primary">Scope</dt>
                  <dd className="mt-2 leading-7 text-muted-foreground">{selected.scope}</dd>
                </div>
                {selected.outcome && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-bold uppercase tracking-wider text-primary">
                      Outcome
                    </dt>
                    <dd className="mt-2 leading-7 text-muted-foreground">{selected.outcome}</dd>
                  </div>
                )}
              </dl>
              {selected.note && (
                <p className="mt-6 rounded-lg border-l-4 border-primary bg-surface-cool p-4 text-sm leading-6 text-muted-foreground">
                  {selected.note}
                </p>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
