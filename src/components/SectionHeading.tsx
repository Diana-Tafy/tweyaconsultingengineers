import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  onDark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  onDark?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <div
        className={cn(
          "mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-accent",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        {eyebrow}
      </div>
      <h2
        className={cn(
          "font-display text-3xl font-bold leading-[1.12] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl",
          onDark && "text-on-dark",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-8 text-muted-foreground sm:text-lg",
            onDark && "text-on-dark-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
