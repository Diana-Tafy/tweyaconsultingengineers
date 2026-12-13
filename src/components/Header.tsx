import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { announcement } from "@/data/site";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "News", to: "/news" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
] as const;

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <aside className="relative z-50 bg-primary px-12 py-2.5 text-center text-xs leading-5 text-primary-foreground sm:px-16 sm:text-sm">
      {/* Remove this component from __root.tsx to retire the office notice. */}
      {announcement}
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full transition-colors hover:bg-primary-foreground/10"
        aria-label="Dismiss office closure announcement"
      >
        <X className="h-4 w-4" />
      </button>
    </aside>
  );
}

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const solid = scrolled || pathname !== "/" || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "theme-dark sticky top-0 z-40 -mb-24 h-24 transition-all duration-300",
        solid ? "bg-navy shadow-card" : "bg-transparent",
      )}
    >
      <div className="container-wide flex h-full items-center justify-between gap-5">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{
                className: "text-accent underline decoration-accent underline-offset-8",
              }}
              inactiveProps={{ className: "text-on-dark-muted hover:text-on-dark" }}
              className="text-[13px] font-semibold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button asChild variant="accent" size="lg">
            <Link to="/contact">
              Request a quote <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <button
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-on-dark/25 text-on-dark lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-on-dark/10 bg-navy px-4 pb-7 pt-3 shadow-lift lg:hidden"
        >
          <div className="container-wide flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{
                  className: "text-accent underline decoration-accent underline-offset-8",
                }}
                inactiveProps={{ className: "text-on-dark" }}
                className="border-b border-on-dark/10 py-3.5 text-sm font-semibold"
              >
                {item.label}
              </Link>
            ))}
            <Button asChild variant="accent" size="lg" className="mt-5 w-full">
              <Link to="/contact">Request a quote</Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
