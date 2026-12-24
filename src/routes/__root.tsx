import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AnnouncementBar, Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { contact, siteSettings } from "@/data/site";
import { supabase } from "@/integrations/supabase/client";
import { professionalService } from "@/lib/seo";

function NotFoundComponent() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-navy pb-20 pt-40 text-on-dark">
      <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
      <div className="container-wide relative text-center">
        <p className="font-display text-8xl font-bold tracking-[-0.08em] text-accent sm:text-9xl">
          404
        </p>
        <h1 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          This page is off the drawing board.
        </h1>
        <p className="mx-auto mt-5 max-w-lg leading-7 text-on-dark-muted">
          The page you are looking for may have moved or no longer exists. Let’s get you back to
          solid ground.
        </p>
        <Button asChild variant="accent" size="lg" className="mt-8">
          <Link to="/">
            <ArrowLeft /> Return home
          </Link>
        </Button>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-surface-cool px-4 pb-20 pt-40">
      <div className="max-w-lg text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">
          Something went wrong
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold">This page didn’t load</h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Try refreshing the page or return to the home page.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Try again
          </Button>
          <Button asChild variant="outline">
            <a href="/">Go home</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Tweya Consulting Engineers" },
      { property: "og:site_name", content: siteSettings.company.name },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(matches.length === 1
        ? [
            { title: "Page not found | Tweya Consulting Engineers" },
            {
              name: "description",
              content:
                "This page could not be found. Return to Tweya Consulting Engineers’ homepage.",
            },
            { name: "robots", content: "noindex, follow" },
          ]
        : []),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(professionalService()).replace(/</g, "\\u003c"),
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function ScrollManager() {
  const { pathname, hash } = useRouterState({
    select: (state) => ({ pathname: state.location.pathname, hash: state.location.hash }),
  });

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => document.getElementById(hash)?.scrollIntoView(), 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const router = useRouter();
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      router.invalidate();
      if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
    });
    return () => data.subscription.unsubscribe();
  }, [router, queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      <ScrollManager />
      <AnnouncementBar />
      <Header />
      <main key={pathname} className="page-enter min-h-screen">
        <Outlet />
      </main>
      <Footer />
      <a
        href={`${contact.whatsapp}?text=${encodeURIComponent("Hello Tweya Consulting Engineers, I would like to discuss a project.")}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-navy shadow-lift transition-transform hover:-translate-y-1 sm:bottom-7 sm:right-7"
        aria-label="Chat with Tweya on WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden text-sm sm:inline">WhatsApp</span>
      </a>
    </QueryClientProvider>
  );
}
