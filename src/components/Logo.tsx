import { Link } from "@tanstack/react-router";
import logo from "@/assets/tweya-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" aria-label="Tweya Consulting Engineers home" className={cn("shrink-0", className)}>
      <span className="block rounded-lg bg-background px-3 py-2 shadow-sm">
        <img
          src={logo.url}
          alt="Tweya Consulting Engineers"
          className="h-12 w-28 object-contain sm:h-14 sm:w-32"
        />
      </span>
    </Link>
  );
}
