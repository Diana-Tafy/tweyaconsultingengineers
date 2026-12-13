import { useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { DemoBadge } from "@/components/DemoBadge";
import { Reveal } from "@/components/Reveal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { news } from "@/data/site";

type Article = (typeof news)[number];

export function NewsGrid() {
  const [selected, setSelected] = useState<Article | null>(null);

  return (
    <>
      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {news.map((article, index) => (
          <Reveal key={article.slug} delay={index * 80}>
            <article className="card-lift flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-card">
              <img
                src={article.image}
                alt={article.imageAlt}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                  <span className="font-bold uppercase tracking-[0.14em] text-primary">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-xl font-bold leading-snug">
                  {article.title}
                </h2>
                <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
                  {article.excerpt}
                </p>
                {index > 0 && (
                  <div className="mt-5">
                    <DemoBadge label="Demo insight" />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(article)}
                  className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-primary hover:text-accent-strong"
                >
                  Read article <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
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
          <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto rounded-xl p-0">
            <img
              src={selected.image}
              alt={selected.imageAlt}
              className="h-56 w-full object-cover sm:h-64"
            />
            <div className="p-6 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                {selected.category} · {selected.readTime}
              </p>
              <DialogHeader className="mt-4">
                <DialogTitle className="font-display text-3xl leading-tight">
                  {selected.title}
                </DialogTitle>
                <DialogDescription className="sr-only">{selected.excerpt}</DialogDescription>
              </DialogHeader>
              <div className="mt-6 space-y-5 leading-8 text-muted-foreground">
                {selected.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
