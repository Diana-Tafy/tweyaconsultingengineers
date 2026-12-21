import { Link } from "@tanstack/react-router";
import logo from "@/assets/tweya-logo-for-dark-backgrounds.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  imageClassName = "h-10 lg:h-[50px]",
  loading = "eager",
}: {
  className?: string;
  imageClassName?: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <Link
      to="/"
      aria-label="Tweya Consulting Engineers home"
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <img
        src={logo.url}
        alt="Tweya Consulting Engineers"
        width={1518}
        height={987}
        loading={loading}
        decoding="async"
        className={cn("block w-auto bg-transparent", imageClassName)}
      />
    </Link>
  );
}
